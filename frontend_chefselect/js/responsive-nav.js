/**
 * RESPONSIVE PRODUCT NAVIGATION
 * - Scales font size smoothly as viewport changes
 * - Maintains readability at all breakpoints
 * - No fixed breakpoints - continuous responsiveness
 */

(function() {
  'use strict';

  function initResponsiveNav() {
    const productNav = document.querySelector('.product-nav');
    const productLinks = document.querySelector('.product-links');
    
    if (!productNav || !productLinks) return;

    // Function to calculate optimal font size
    function calculateOptimalFontSize() {
      const navWidth = productNav.offsetWidth;
      const contentWidth = productNav.scrollWidth;
      
      // Get number of links
      const linkCount = productLinks.children.length;
      if (linkCount === 0) return 26;

      // Start with desktop default
      let fontSize = 26;
      
      // Calculate based on available width
      // Account for padding, gaps, and minimum readable size
      const minFontSize = 12;
      const maxFontSize = 26;
      const paddingAndGaps = 100; // estimated padding + gaps
      const availableWidth = navWidth - paddingAndGaps;
      
      // Estimate: each character is roughly 0.6 * fontSize
      // Average product name is ~12 chars, with 10 products = 120 chars total
      const totalCharacters = linkCount * 12;
      const requiredWidthPerFontSize = (totalCharacters * 0.6);
      
      // Calculate font size based on available width
      if (availableWidth > 0) {
        fontSize = Math.min(
          maxFontSize,
          Math.max(
            minFontSize,
            (availableWidth / requiredWidthPerFontSize) * 16
          )
        );
      }
      
      // Fine-tune: if content still overflows, reduce more aggressively
      if (contentWidth > navWidth) {
        const overflowRatio = navWidth / contentWidth;
        fontSize = Math.max(minFontSize, fontSize * overflowRatio * 0.95);
      }
      
      return Math.round(fontSize * 100) / 100; // Round to 2 decimals
    }

    // Function to apply font size directly to the product-links element
    function applyFontSize() {
      const fontSize = calculateOptimalFontSize();
      // set the CSS variable on the container so element-level defaults don't override it
      productLinks.style.setProperty('--pl-font-size', fontSize + 'px');
    }

    // Initial application
    applyFontSize();

    // Apply on window resize - but throttle to avoid excessive recalculations
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(applyFontSize, 100);
    });

    // Also apply after images load (they might shift layout)
    window.addEventListener('load', applyFontSize);
    
    // Apply after DOM is ready
    document.addEventListener('DOMContentLoaded', applyFontSize);
    
    // Fallback: apply again after 500ms to catch any late changes
    setTimeout(applyFontSize, 500);
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initResponsiveNav);
  } else {
    initResponsiveNav();
  }
})();
