/**
 * Flip Text Animation Utility
 * Creates text flip animations with configurable duration and delay
 * Vanilla JS equivalent of Framer Motion FlipText React component
 */

class FlipText {
  constructor(selector, options = {}) {
    this.elements = document.querySelectorAll(selector);
    this.options = {
      duration: options.duration || 0.5,
      delay: options.delay || 0,
      staggerDelay: options.staggerDelay || 0.05,
      ...options
    };
    this.init();
  }

  init() {
    this.elements.forEach((element, index) => {
      this.setupFlipText(element, index);
    });
  }

  setupFlipText(element, elementIndex) {
    const text = element.textContent;
    element.innerHTML = '';
    element.style.display = 'inline';

    const delay = this.options.delay + (elementIndex * 0.1);
    
    // Create spans for each character
    Array.from(text).forEach((char, charIndex) => {
      const span = document.createElement('span');
      span.textContent = char || '\u00A0'; // Non-breaking space for empty chars
      span.className = 'flip-text-char';
      
      const charDelay = delay + (charIndex * this.options.staggerDelay);
      
      span.style.display = 'inline-block';
      span.style.animation = `flipIn ${this.options.duration}s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`;
      span.style.animationDelay = `${charDelay}s`;
      
      element.appendChild(span);
    });

    element.classList.add('flip-text-container');
  }
}

/**
 * Helper function to create a flip text element
 * @param {string} text - Text to animate with flip effect
 * @param {object} options - Configuration options
 * @returns {HTMLElement} - Flip text element
 */
function createFlipText(text, options = {}) {
  const container = document.createElement('span');
  
  const baseClasses = ['flip-text-container'];
  const customClasses = options.className ? options.className.split(' ') : [];
  
  container.className = [...baseClasses, ...customClasses].join(' ');
  
  const duration = options.duration || 0.5;
  const delay = options.delay || 0;
  const staggerDelay = options.staggerDelay || 0.05;
  
  // Create spans for each character
  Array.from(text).forEach((char, charIndex) => {
    const span = document.createElement('span');
    span.textContent = char || '\u00A0';
    span.className = 'flip-text-char';
    
    const charDelay = delay + (charIndex * staggerDelay);
    
    span.style.display = 'inline-block';
    span.style.animation = `flipIn ${duration}s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`;
    span.style.animationDelay = `${charDelay}s`;
    
    container.appendChild(span);
  });
  
  return container;
}

/**
 * Initialize flip text on page load
 * Usage: FlipText('[data-flip-text]') to initialize all elements with data-flip-text attribute
 */
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelectorAll('[data-flip-text]').length > 0) {
    new FlipText('[data-flip-text]');
  }
});

// Export for use in modules if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FlipText, createFlipText };
}
