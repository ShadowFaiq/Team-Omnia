// ========================
// Main Application Logic
// ========================

document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 OMNIA - AI Branding Engine Initialized');
    
    // Check server health
    try {
        const health = await API.health();
        console.log('✅ Server Status:', health);
        
        if (!health.firebase_connected) {
            console.warn('⚠️ Firebase may not be connected');
        }
    } catch (error) {
        console.error('❌ Server Error:', error);
        UI.toast('⚠️ Server connection issue. Some features may not work.', 'error');
    }

    // Initialize any page-specific logic
    initPage();
});

/**
 * Initialize page-specific logic based on current URL
 */
function initPage() {
    const path = window.location.pathname;

    if (path === '/' || path === '/index.html') {
        initHomePage();
    } else if (path === '/generator') {
        initGeneratorPage();
    } else if (path === '/projects') {
        initProjectsPage();
    }
}

/**
 * Initialize home page
 */
function initHomePage() {
    console.log('📍 Home Page Initialized');
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
        });
    });

    // Add fade-in animations to elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('.glass-card').forEach(card => {
        observer.observe(card);
    });
}

/**
 * Initialize generator page
 */
function initGeneratorPage() {
    console.log('📍 Generator Page Initialized');
    
    const form = document.getElementById('brandForm');
    const textarea = document.getElementById('brandIdea');

    if (!form) return;

    // Auto-resize textarea
    if (textarea) {
        textarea.addEventListener('input', () => {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        });

        // Focus textarea on load
        textarea.focus();
    }

    // Form submission handled in generator.html
}

/**
 * Initialize projects page
 */
function initProjectsPage() {
    console.log('📍 Projects Page Initialized');
    
    // Projects loading handled in projects.html
}

/**
 * Global error handler
 */
window.addEventListener('error', (event) => {
    console.error('❌ Global Error:', event.error);
    UI.toast('An unexpected error occurred', 'error');
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (event) => {
    console.error('❌ Unhandled Rejection:', event.reason);
    UI.toast('An unexpected error occurred', 'error');
});

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Add keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Cmd/Ctrl + K: Go to generator
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        window.location.href = '/generator';
    }

    // Cmd/Ctrl + N: Create new brand
    if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        window.location.href = '/generator';
    }

    // Cmd/Ctrl + P: Go to projects
    if ((e.metaKey || e.ctrlKey) && e.key === 'p') {
        e.preventDefault();
        window.location.href = '/projects';
    }
});

// Prevent form double submission
document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form.dataset.submitting === 'true') {
        e.preventDefault();
        return;
    }
    form.dataset.submitting = 'true';
    
    // Re-enable after 2 seconds
    setTimeout(() => {
        form.dataset.submitting = 'false';
    }, 2000);
});

// Log app version and environment
console.log('%cOMNIA - AI Branding Engine', 'font-size: 16px; font-weight: bold; color: #6366f1;');
console.log('%cEnvironment: ' + (process.env.NODE_ENV || 'development'), 'color: #a855f7;');
console.log('%cAPI Base: /api', 'color: #10b981;');

// Ready to use!
console.log('%c✨ App Ready!', 'font-size: 14px; font-weight: bold; color: #10b981;');
