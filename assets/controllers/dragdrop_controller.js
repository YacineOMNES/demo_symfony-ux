import { Controller } from '@hotwired/stimulus';

const DRAGGING_CLASS = 'is-dragging';
const DRAG_OVER_CLASS = 'is-drag-over';

export default class extends Controller {
    static targets = ['item'];
    static values = { url: String };

    connect() {
        this.draggedItem = null;
    }

    dragstart(event) {
        this.draggedItem = event.currentTarget;
        this.draggedItem.classList.add(DRAGGING_CLASS);
        event.dataTransfer.effectAllowed = 'move';
        // Nécessaire pour Firefox
        event.dataTransfer.setData('text/plain', '');
    }

    dragover(event) {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';

        const targetRow = event.currentTarget;
        if (targetRow !== this.draggedItem) {
            this.clearDragOverClasses();
            targetRow.classList.add(DRAG_OVER_CLASS);
        }
    }

    dragleave(event) {
        // Ne retirer la classe que si on quitte vraiment le <tr>
        // (pas juste un enfant <td>)
        const targetRow = event.currentTarget;
        if (!targetRow.contains(event.relatedTarget)) {
            targetRow.classList.remove(DRAG_OVER_CLASS);
        }
    }

    dragend() {
        if (this.draggedItem) {
            this.draggedItem.classList.remove(DRAGGING_CLASS);
        }
        this.clearDragOverClasses();
        this.draggedItem = null;
    }

    drop(event) {
        event.preventDefault();
        event.stopPropagation();

        const targetRow = event.currentTarget;
        targetRow.classList.remove(DRAG_OVER_CLASS);

        if (!this.draggedItem || this.draggedItem === targetRow) {
            return;
        }

        // Déterminer si on insère avant ou après
        const rect = targetRow.getBoundingClientRect();
        const midpoint = rect.top + rect.height / 2;

        const tbody = targetRow.parentNode;
        if (event.clientY > midpoint) {
            // Insérer après la cible
            if (targetRow.nextSibling) {
                tbody.insertBefore(this.draggedItem, targetRow.nextSibling);
            } else {
                tbody.appendChild(this.draggedItem);
            }
        } else {
            // Insérer avant la cible
            tbody.insertBefore(this.draggedItem, targetRow);
        }

        this.sendPositions();
    }

    async sendPositions() {
        if (!this.hasUrlValue || !this.urlValue) {
            return;
        }

        const positions = this.itemTargets.map((item, index) => ({
            id: parseInt(item.dataset.id, 10),
            position: index
        }));

        try {
            await fetch(this.urlValue, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ positions })
            });
        } catch (error) {
            console.error('Erreur lors de la sauvegarde des positions:', error);
        }
    }

    clearDragOverClasses() {
        this.itemTargets.forEach(item => item.classList.remove(DRAG_OVER_CLASS));
    }
}
