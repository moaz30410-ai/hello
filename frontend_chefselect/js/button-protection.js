/**
 * BUTTON PROTECTION SYSTEM
 * - Prevents double-clicks on buttons during async operations
 * - Enforces minimum delay between clicks
 * - Disables button immediately on click
 * - Re-enables after operation completes or timeout
 */

(function() {
  'use strict';

  // Track buttons that are currently processing
  const processingButtons = new WeakSet();
  const buttonClickTimeout = new Map();

  /**
   * Protect a button from multiple clicks
   */
  function protectButton(button, minDelay = 1000) {
    if (!button || button.dataset.clickProtected === 'true') {
      return; // Already protected
    }

    button.dataset.clickProtected = 'true';

    const originalClick = button.onclick;
    const originalHandler = button.addEventListener ? button.__clickHandler : null;

    // Wrap the button click to enforce delays
    button.addEventListener('click', function(e) {
      // If button is already disabled or processing, block the click
      if (button.disabled || processingButtons.has(button)) {
        e.preventDefault();
        e.stopPropagation();
        console.warn('⚠️ Click blocked: button is processing');
        return false;
      }

      // Mark as processing
      processingButtons.add(button);
      
      // Store original state
      const wasDisabled = button.disabled;
      const originalText = button.innerHTML;
      const originalOpacity = button.style.opacity;
      const originalCursor = button.style.cursor;

      // Disable button immediately
      button.disabled = true;
      button.style.opacity = '0.6';
      button.style.cursor = 'not-allowed';

      // Set timeout to re-enable button
      if (buttonClickTimeout.has(button)) {
        clearTimeout(buttonClickTimeout.get(button));
      }

      const timeoutId = setTimeout(() => {
        processingButtons.delete(button);
        button.disabled = wasDisabled;
        button.style.opacity = originalOpacity;
        button.style.cursor = originalCursor;
        buttonClickTimeout.delete(button);
      }, minDelay);

      buttonClickTimeout.set(button, timeoutId);

    }, true); // Use capture phase to run before other handlers
  }

  /**
   * Auto-protect common action buttons
   */
  function autoProtectButtons() {
    const protectedSelectors = [
      '#addToCart',
      '.btn-buy',
      '#compareBtn',
      '#shareBtn',
      '#checkPincodeBtn',
      '#productWishlist',
      '.wishlist-btn',
      '.search-btn',
      '#deleteAccountBtn',
      '#checkout',
      '.checkout-btn',
      '.payment-btn',
      '.btn-primary',
      'button[type="submit"]'
    ];

    protectedSelectors.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(btn => {
          protectButton(btn, 1500); // 1.5 second minimum delay for most buttons
        });
      } catch (error) {
        console.warn(`Failed to protect selector ${selector}:`, error);
      }
    });

    // Watch for new buttons added to DOM
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === 1) { // Element node
              // Check if the node itself is a button
              if (node.tagName === 'BUTTON' || node.matches('button, [role="button"]')) {
                protectButton(node, 1500);
              }
              // Check for buttons within the node
              node.querySelectorAll?.('button, [role="button"]').forEach(btn => {
                protectButton(btn, 1500);
              });
            }
          });
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoProtectButtons);
  } else {
    autoProtectButtons();
  }

  // Expose function globally for manual use
  window.protectButton = protectButton;

  console.log('✅ Button Protection System initialized');
})();
