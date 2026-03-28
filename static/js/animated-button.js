/**
 * Animated Button Utility
 * Creates buttons with smooth hover and click animations
 * Vanilla JS equivalent of Framer Motion AnimatedButton React component
 */

class AnimatedButton {
  constructor(selector, options = {}) {
    this.buttons = document.querySelectorAll(selector);
    this.options = {
      hoverScale: options.hoverScale || 1.05,
      tapScale: options.tapScale || 0.95,
      duration: options.duration || 0.2,
      ...options
    };
    this.init();
  }

  init() {
    this.buttons.forEach(button => {
      button.classList.add('animated-button');
      
      // Store original transform
      button.dataset.originalTransform = button.style.transform || 'scale(1)';
      
      // Hover in
      button.addEventListener('mouseenter', () => this.handleHoverIn(button));
      
      // Hover out
      button.addEventListener('mouseleave', () => this.handleHoverOut(button));
      
      // Mouse down (tap)
      button.addEventListener('mousedown', () => this.handleMouseDown(button));
      
      // Mouse up (tap release)
      button.addEventListener('mouseup', () => this.handleMouseUp(button));
      
      // Touch events for mobile
      button.addEventListener('touchstart', () => this.handleMouseDown(button));
      button.addEventListener('touchend', () => this.handleMouseUp(button));
    });
  }

  handleHoverIn(button) {
    this.animate(button, `scale(${this.options.hoverScale})`);
  }

  handleHoverOut(button) {
    this.animate(button, 'scale(1)');
  }

  handleMouseDown(button) {
    this.animate(button, `scale(${this.options.tapScale})`, 0.1);
  }

  handleMouseUp(button) {
    this.animate(button, 'scale(1)', 0.1);
  }

  animate(button, transform, duration = null) {
    const dur = duration !== null ? duration : this.options.duration;
    button.style.transition = `transform ${dur}s cubic-bezier(0.34, 1.56, 0.64, 1)`;
    button.style.transform = transform;
  }
}

/**
 * Helper function to create an animated button element
 * @param {string} text - Button text/content
 * @param {object} options - Configuration options
 * @returns {HTMLElement} - Animated button element
 */
function createAnimatedButton(text, options = {}) {
  const button = document.createElement('button');
  
  const baseClasses = [
    'animated-button',
    'px-6',
    'py-2',
    'bg-blue-500',
    'text-white',
    'rounded-lg',
    'font-semibold',
    'transition-all',
    'cursor-pointer',
    'border-none',
    'outline-none'
  ];
  
  const customClasses = options.className ? options.className.split(' ') : [];
  button.className = [...baseClasses, ...customClasses].join(' ');
  
  button.textContent = text;
  
  // Apply custom attributes
  if (options.id) button.id = options.id;
  if (options.type) button.type = options.type;
  if (options.disabled) button.disabled = options.disabled;
  if (options.ariaLabel) button.setAttribute('aria-label', options.ariaLabel);
  
  // Add inline styles for custom colors if provided
  if (options.bgColor) button.style.backgroundColor = options.bgColor;
  if (options.textColor) button.style.color = options.textColor;
  
  return button;
}

/**
 * Initialize animated buttons on page load
 * Usage: AnimatedButton('.btn-primary') to initialize all buttons with class btn-primary
 */
document.addEventListener('DOMContentLoaded', () => {
  // Auto-initialize buttons with data-animated attribute
  if (document.querySelectorAll('[data-animated]').length > 0) {
    new AnimatedButton('[data-animated]');
  }
});

// Export for use in modules if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AnimatedButton, createAnimatedButton };
}
