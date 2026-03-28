// ========================
// UI Helper Functions
// ========================

const UI = {
    /**
     * Show a toast notification
     * @param {string} message
     * @param {string} type - 'success', 'error', 'info'
     * @param {number} duration - ms
     */
    toast(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            backdrop-filter: blur(10px);
            z-index: 1000;
            animation: slideInTop 0.4s ease-out;
            max-width: 400px;
        `;

        const backgrounds = {
            success: 'rgba(16, 185, 129, 0.2)',
            error: 'rgba(239, 68, 68, 0.2)',
            info: 'rgba(99, 102, 241, 0.2)'
        };

        const borders = {
            success: '#10b981',
            error: '#ef4444',
            info: '#6366f1'
        };

        toast.style.background = backgrounds[type] || backgrounds.info;
        toast.style.borderLeft = `3px solid ${borders[type] || borders.info}`;
        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 400);
        }, duration);
    },

    /**
     * Show loading spinner
     */
    showSpinner(text = 'Loading...') {
        const spinner = document.createElement('div');
        spinner.id = 'globalSpinner';
        spinner.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            z-index: 999;
        `;
        spinner.innerHTML = `
            <div class="spinner spinner-lg" style="margin-bottom: 1rem;"></div>
            <p>${text}</p>
        `;
        document.body.appendChild(spinner);
    },

    /**
     * Hide loading spinner
     */
    hideSpinner() {
        const spinner = document.getElementById('globalSpinner');
        if (spinner) spinner.remove();
    },

    /**
     * Copy text to clipboard
     * @param {string} text
     */
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.toast('Copied to clipboard!', 'success', 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
            this.toast('Failed to copy', 'error');
        }
    },

    /**
     * Format date
     * @param {Date|string|Firebase.Timestamp} date
     * @returns {string}
     */
    formatDate(date) {
        if (!date) return 'Unknown';
        
        let actualDate = date;
        if (date.toDate) {
            // Firebase Timestamp
            actualDate = date.toDate();
        } else if (typeof date === 'string') {
            actualDate = new Date(date);
        }

        return new Date(actualDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    /**
     * Format time
     * @param {Date|string} date
     * @returns {string}
     */
    formatTime(date) {
        if (!date) return 'Unknown';
        
        let actualDate = date;
        if (date.toDate) {
            actualDate = date.toDate();
        } else if (typeof date === 'string') {
            actualDate = new Date(date);
        }

        return new Date(actualDate).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    /**
     * Escape HTML to prevent XSS
     * @param {string} text
     * @returns {string}
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Add click-to-copy functionality to elements
     * @param {string} selector
     */
    makeClickToCopy(selector) {
        document.querySelectorAll(selector).forEach(el => {
            el.style.cursor = 'pointer';
            el.title = 'Click to copy';
            el.addEventListener('click', () => {
                this.copyToClipboard(el.textContent);
            });
        });
    },

    /**
     * Determine if a hex color is light
     * @param {string} hex
     * @returns {boolean}
     */
    isLightColor(hex) {
        if (!hex) return false;
        const r = parseInt(hex.substr(1, 2), 16);
        const g = parseInt(hex.substr(3, 2), 16);
        const b = parseInt(hex.substr(5, 2), 16);
        return (r * 299 + g * 587 + b * 114) / 1000 > 155;
    },

    /**
     * Get contrasting text color for background
     * @param {string} hex
     * @returns {string}
     */
    getContrastColor(hex) {
        return this.isLightColor(hex) ? '#000000' : '#ffffff';
    },

    /**
     * Smooth scroll to element
     * @param {string} selector
     */
    scrollTo(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UI;
}
