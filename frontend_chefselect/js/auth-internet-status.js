/**
 * AUTH BUTTONS INTERNET STATUS INDICATOR
 * - Shows internet status on login/signup buttons
 * - Prevents clicks when offline
 * - Updates in real-time with internet detector
 */

(function() {
  'use strict';

  function initAuthButtonsInternetStatus() {
    // Wait for auth links to be available
    const checkAndInit = () => {
      const loginBtn = document.querySelector('.auth-link.login');
      const signupBtn = document.querySelector('.auth-link.signup');
      const tabSign = document.getElementById('tabSign');
      const tabLog = document.getElementById('tabLog');

      if (!loginBtn && !signupBtn && !tabSign && !tabLog) {
        // Not ready yet, try again soon
        setTimeout(checkAndInit, 100);
        return;
      }

      // Add badges to buttons
      const authButtons = [loginBtn, signupBtn, tabSign, tabLog].filter(Boolean);
      authButtons.forEach(btn => {
        if (!btn.querySelector('.internet-status-badge')) {
          const badge = document.createElement('div');
          badge.className = 'internet-status-badge';
          btn.style.position = btn.style.position === 'absolute' ? 'absolute' : 'relative';
          btn.appendChild(badge);
          btn.dataset.internetBadge = 'true';
        }
      });

      // Update badge status
      updateAuthButtonStatus();

      // Listen for internet changes
      if (window.internetDetector) {
        window.internetDetector.onChange((isOnline) => {
          updateAuthButtonStatus();
        });
      }

      // Fallback: periodically update
      setInterval(updateAuthButtonStatus, 2000);
    };

    function updateAuthButtonStatus() {
      const isOnline = window.internetDetector 
        ? window.internetDetector.isConnected() 
        : navigator.onLine;

      const authButtons = document.querySelectorAll('.auth-link[data-internet-badge], #tabSign, #tabLog');
      authButtons.forEach(btn => {
        const badge = btn.querySelector('.internet-status-badge');
        if (badge) {
          if (isOnline) {
            badge.classList.remove('offline');
            btn.title = '';
          } else {
            badge.classList.add('offline');
            btn.title = 'Login/Signup requires internet connection';
          }
        }
      });
    }

    // Attach click handlers to prevent offline access
    function attachAuthBlockers() {
      const authButtons = document.querySelectorAll('.auth-link, #tabSign, #tabLog');
      authButtons.forEach(btn => {
        if (!btn.dataset.offlineBlockerAttached) {
          btn.dataset.offlineBlockerAttached = 'true';
          btn.addEventListener('click', function(e) {
            const isOnline = window.internetDetector 
              ? window.internetDetector.isConnected() 
              : navigator.onLine;

            if (!isOnline) {
              e.preventDefault();
              e.stopPropagation();
              window.showOfflineError('Login and sign up require an internet connection');
              return false;
            }
          }, true);
        }
      });
    }

    checkAndInit();
    setTimeout(attachAuthBlockers, 200);

    // Reattach on DOM changes
    const observer = new MutationObserver(() => {
      checkAndInit();
      setTimeout(attachAuthBlockers, 100);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Start when ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthButtonsInternetStatus);
  } else {
    initAuthButtonsInternetStatus();
  }
})();
