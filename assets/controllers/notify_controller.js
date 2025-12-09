import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['container'];
    static values = {
        duration: { type: Number, default: 5000 }
    };

    icons = {
        success: '✓',
        info: 'ℹ',
        warning: '⚠',
        error: '✕'
    };

    show(event) {
        const { type, title, message, duration } = event.params;
        this.showToast(type, title, message, duration || this.durationValue);
    }

    showToast(type, title, message, duration = 5000) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        toast.innerHTML = `
            <div class="toast-icon">${this.icons[type]}</div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" data-action="click->notify#closeToast">×</button>
            <div class="toast-progress" style="animation-duration: ${duration}ms;"></div>
        `;

        this.containerTarget.appendChild(toast);

        setTimeout(() => {
            this.removeToast(toast);
        }, duration);
    }

    closeToast(event) {
        const toast = event.currentTarget.closest('.toast');
        this.removeToast(toast);
    }

    removeToast(toast) {
        if (!toast || toast.classList.contains('removing')) return;

        toast.classList.add('removing');
        setTimeout(() => {
            if (toast.parentElement) {
                toast.parentElement.removeChild(toast);
            }
        }, 300);
    }

    // Actions de base
    success(event) {
        const { title, message, duration } = event.params;
        this.showToast('success', title || 'Succès', message || 'Opération réussie !', duration || this.durationValue);
    }

    info(event) {
        const { title, message, duration } = event.params;
        this.showToast('info', title || 'Information', message || 'Information importante.', duration || this.durationValue);
    }

    warning(event) {
        const { title, message, duration } = event.params;
        this.showToast('warning', title || 'Attention', message || 'Attention requise.', duration || this.durationValue);
    }

    error(event) {
        const { title, message, duration } = event.params;
        this.showToast('error', title || 'Erreur', message || 'Une erreur est survenue.', duration || this.durationValue);
    }

    // Notifications multiples
    showMultiple() {
        this.showToast('info', 'Tâche 1', 'Préparation des données...', 6000);
        setTimeout(() => {
            this.showToast('info', 'Tâche 2', 'Traitement en cours...', 6000);
        }, 500);
        setTimeout(() => {
            this.showToast('success', 'Tâche 3', 'Traitement terminé avec succès !', 6000);
        }, 1000);
    }

    // Simulations
    simulateUpload() {
        this.showToast('info', 'Upload en cours', 'Envoi du fichier "document.pdf"...', 3000);
        setTimeout(() => {
            this.showToast('success', 'Upload terminé', 'Le fichier a été envoyé avec succès.', 4000);
        }, 3000);
    }

    simulateSync() {
        this.showToast('info', 'Synchronisation', 'Synchronisation des données en cours...', 4000);
        setTimeout(() => {
            this.showToast('success', 'Synchronisé', 'Toutes vos données sont à jour.', 4000);
        }, 4000);
    }

    simulateWarning() {
        this.showToast('warning', 'Batterie faible', 'Il reste moins de 20% de batterie. Pensez à brancher votre appareil.', 6000);
    }

    simulateError() {
        this.showToast('error', 'Connexion perdue', 'Impossible de se connecter au serveur. Vérifiez votre connexion internet.', 6000);
    }

    simulateSave() {
        this.showToast('info', 'Enregistrement', 'Sauvegarde en cours...', 2000);
        setTimeout(() => {
            this.showToast('success', 'Document enregistré', 'Vos modifications ont été sauvegardées.', 4000);
        }, 2000);
    }

    simulateMessage() {
        this.showToast('info', 'Nouveau message', 'Vous avez reçu un message de Jean Dupont : "Bonjour, as-tu vu mon dernier email ?"', 7000);
    }
}
