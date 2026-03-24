import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['nom', 'prenom', 'email', 'avatar', 'fullname', 'emailDisplay', 'domain'];

    connect() {
        this.update();
    }

    update() {
        const nom = this.nomTarget.value.trim();
        const prenom = this.prenomTarget.value.trim();
        const email = this.emailTarget.value.trim();

        // Initiales
        let initials = '?';
        if (prenom && nom) {
            initials = prenom[0].toUpperCase() + nom[0].toUpperCase();
        } else if (prenom) {
            initials = prenom[0].toUpperCase();
        } else if (nom) {
            initials = nom[0].toUpperCase();
        }
        this.avatarTarget.textContent = initials;

        // Nom complet
        const fullname = [prenom, nom].filter(Boolean).join(' ');
        this.fullnameTarget.textContent = fullname || 'Prénom Nom';

        // Email
        this.emailDisplayTarget.textContent = email || 'email@exemple.com';

        // Domaine
        let domain = 'domaine';
        if (email && email.includes('@')) {
            const parts = email.split('@');
            if (parts[1]) {
                domain = parts[1];
            }
        }
        this.domainTarget.textContent = domain;

        // Micro-animation pulse
        this.element.querySelector('.preview-card').classList.remove('preview-pulse');
        // Force reflow pour relancer l'animation
        void this.element.querySelector('.preview-card').offsetWidth;
        this.element.querySelector('.preview-card').classList.add('preview-pulse');
    }
}
