# Dockerfile pour Symfony UX Demo avec FrankenPHP
FROM dunglas/frankenphp:latest

# Installation de Node.js 20.x et extension intl
RUN apt-get update && apt-get install -y \
    curl \
    git \
    unzip \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Installer les extensions PHP nécessaires
RUN install-php-extensions intl pdo_mysql

# Installation de Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Définir le répertoire de travail
WORKDIR /app

# Layer cache : dépendances PHP (invalidé seulement si composer.* changent)
COPY composer.json symfony.lock ./
RUN composer install --no-scripts --prefer-dist --optimize-autoloader

# Layer cache : dépendances NPM (invalidé seulement si package.* changent)
# npm install a besoin de vendor/ pour les deps file:vendor/symfony/...
# On copie uniquement les assets UX nécessaires depuis le layer composer
COPY package.json ./
RUN npm install --force

# Copier le reste du code source
COPY . .

# Créer les dossiers nécessaires et configurer les permissions
RUN mkdir -p /app/var/cache /app/var/log /app/public/build \
    && chown -R www-data:www-data /app/var /app/public/build \
    && chmod -R 775 /app/var /app/public/build

# Copier le Caddyfile personnalisé
COPY Caddyfile /etc/caddy/Caddyfile

# Copier et rendre exécutable le script entrypoint
COPY entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

# Exposer le port
EXPOSE 80

# Variables d'environnement
ENV SERVER_NAME=:80

# Utiliser le script entrypoint
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
