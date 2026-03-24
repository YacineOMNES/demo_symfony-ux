Tu travailles sur un projet de démo Symfony 6.4 existant.
Contexte technique :
- Stack : Symfony 6.4, Twig, Stimulus, Turbo, Webpack Encore
- Aucune nouvelle dépendance ne doit être installée
- Les contrôleurs Stimulus sont dans assets/controllers/ et auto-enregistrés
- Les templates Twig étendent templates/base.html.twig
- Le CRUD Étudiant existe déjà
Contexte métier :
- Entité App\Entity\Etudiant avec : id, nom, prenom, email, position
- Formulaires HTML simples (pas de Symfony Forms)
- Templates concernés :
  - templates/ux_demo/etudiant/new.html.twig
  - templates/ux_demo/etudiant/edit.html.twig
- Champs existants : nom, prenom, email
Objectif :
Implémenter une "Carte Étudiant Live" qui se met à jour en temps réel pendant la saisie.
La carte doit afficher :
1. Un avatar rond avec les initiales (première lettre prénom + nom)
2. Le nom complet
3. L'email
4. Un petit badge avec le domaine de l'email (ex: gmail.com)
Placeholders si champs vides :
- Initiales : "?"
- Nom complet : "Prénom Nom"
- Email : "email@exemple.com"
- Badge domaine : "domaine"
Sur la page d'édition, la carte doit être initialisée avec les valeurs existantes.
Rendu visuel :
- Carte avec fond dégradé violet/bleu (cohérent avec le thème existant #667eea / #764ba2)
- Avatar rond coloré
- Micro-animation fade/pulse à chaque mise à jour
- Responsive : formulaire + aperçu côte à côte sur desktop, empilés sur mobile
Implémentation :
1. Créer assets/controllers/student_preview_controller.js
   - Écouter les événements input sur les champs
   - Calculer initiales, nom complet, domaine email
   - Mettre à jour les targets de la carte
   - Initialiser au connect()
   - Ajouter une classe CSS temporaire pour l'animation à chaque changement
2. Modifier templates/ux_demo/etudiant/new.html.twig et edit.html.twig
   - Ajouter data-controller="student-preview" sur le conteneur
   - Ajouter la carte d'aperçu à côté du formulaire
   - Ajouter le CSS dans le block stylesheets
Contraintes :
- Ne pas installer de package
- Ne pas modifier la base de données ni le backend PHP
- Ne pas casser les formulaires existants
- Code directement exploitable, pas d'explication théorique