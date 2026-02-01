/**
 * IMPROVED INTERNET CONNECTIVITY DETECTION
 * - Checks actual internet connectivity, not just WiFi
 * - Uses multiple strategies for reliability
 * - Handles various edge cases
 */

(function() {
  'use strict';

  class InternetDetector {
    constructor() {
      // Keep references to native APIs to reduce impact of page script tampering
      this._NativeFetch = (window.fetch && window.fetch.bind(window)) || null;
      this._NativeImage = window.Image || null;
      this._NativeAbortController = window.AbortController || null;
      this.isOnline = navigator.onLine;
      this.checkInProgress = false;
      this.lastCheckTime = 0;
      this.checkInterval = 5000; // Re-check every 5 seconds minimum
      this.callbacks = [];
      this.init();
    }

    init() {
      // Listen to native online/offline events
      window.addEventListener('online', () => this.handleOnline());
      window.addEventListener('offline', () => this.handleOffline());
      
      // Periodic connectivity check
      setInterval(() => this.performCheck(), 10000);
      
      // Initial check
      this.performCheck();
    }

    handleOnline() {
      console.log('🌐 Online event triggered');
      this.performCheck();
    }

    handleOffline() {
      console.log('🔴 Offline event triggered');
      this.isOnline = false;
      this.notifyListeners(false);
    }

    /**
     * Perform actual connectivity check
     * Uses multiple strategies to verify real internet access
     */
    async performCheck() {
      const now = Date.now();
      
      // Throttle checks - don't check too frequently
      if (this.checkInProgress || (now - this.lastCheckTime < this.checkInterval)) {
        return;
      }

      this.checkInProgress = true;
      this.lastCheckTime = now;

      try {
        const hasInternet = await this.checkActualConnectivity();
        
        if (hasInternet !== this.isOnline) {
          this.isOnline = hasInternet;
          this.notifyListeners(hasInternet);
          console.log('🌐 Internet status changed:', hasInternet);
        }
      } catch (error) {
        console.error('❌ Connectivity check error:', error);
      } finally {
        this.checkInProgress = false;
      }
    }

    /**
     * Check actual internet connectivity using multiple methods
     */
    async checkActualConnectivity() {
      // If offline according to browser, strongly suspect offline, but still try active checks
      if (!navigator.onLine) {
        // short-circuit but still attempt a quick check
        try {
          const ok = await this.fetchWithTimeout(window.location.origin + '/favicon.ico', 1500).then(() => true).catch(() => false);
          if (ok) return true;
        } catch (e) {}
        return false;
      }

      // Run multiple independent checks in parallel and require a majority to succeed.
      const checks = [];

      // 1) HEAD request to our origin favicon (fast)
      // Run origin check first because reaching the origin is the strongest signal the site is reachable
      try {
        const originOk = await this.fetchWithTimeout(window.location.origin + '/favicon.ico?_=' + Date.now(), 2500).then(() => true).catch(() => false);
        if (originOk) {
          // origin reachable -> treat as online
          console.log('✅ Origin reachable, treating as online');
          return true;
        }
      } catch (e) {}

      // If origin not reachable, continue with other checks
      checks.push(this.fetchWithTimeout(window.location.origin + '/favicon.ico?_=' + Date.now(), 2500).then(() => true).catch(() => false));

      // 2) Image load to a well-known CDN (uses Image() to bypass fetch overrides)
      checks.push(new Promise((resolve) => {
        try {
          const ImgCtor = this._NativeImage || Image;
          const img = new ImgCtor();
          const t = setTimeout(() => { try { img.src = ''; } catch(e){}; resolve(false); }, 3000);
          img.onload = function() { clearTimeout(t); resolve(true); };
          img.onerror = function() { clearTimeout(t); resolve(false); };
          img.src = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/svgs/brands/github.svg?_=' + Date.now();
        } catch (e) { resolve(false); }
      }));

      // 3) Try local API health if available
      checks.push(this.fetchWithTimeout('http://localhost:3000/health?_=' + Date.now(), 2000).then(res => {
        // success if we get any response
        return true;
      }).catch(() => false));

      // Execute all checks and count successes
      const results = await Promise.all(checks);
      const successCount = results.filter(Boolean).length;

      // Require at least 2 of 3 checks to pass for stronger confidence
      const hasInternet = successCount >= 2;
      if (hasInternet) console.log('✅ Connectivity checks passed:', results);
      else console.log('❌ Connectivity checks failed:', results);
      return hasInternet;
    }

    /**
     * Fetch with timeout utility
     */
    fetchWithTimeout(url, timeout = 3000) {
      const NativeFetch = this._NativeFetch || fetch;
      const AbortCtor = this._NativeAbortController || AbortController;
      try {
        const controller = AbortCtor ? new AbortCtor() : null;
        const signal = controller ? controller.signal : undefined;
        const p = NativeFetch(url, {
          method: 'HEAD',
          cache: 'no-store',
          mode: 'no-cors',
          credentials: 'omit',
          signal
        });
        if (controller) setTimeout(() => controller.abort(), timeout);
        return p;
      } catch (e) {
        return new Promise((_, reject) => setTimeout(() => reject(new Error('Fetch failed')), 0));
      }
    }

    /**
     * Check if currently online
     */
    isConnected() {
      return this.isOnline;
    }

    /**
     * Force an immediate check
     */
    async forceCheck() {
      this.lastCheckTime = 0;
      await this.performCheck();
      return this.isOnline;
    }

    /**
     * Register callback for status changes
     */
    onChange(callback) {
      if (typeof callback === 'function') {
        this.callbacks.push(callback);
      }
    }

    /**
     * Notify all listeners of status change
     */
    notifyListeners(isOnline) {
      this.callbacks.forEach(callback => {
        try {
          callback(isOnline);
        } catch (error) {
          console.error('Error in connectivity callback:', error);
        }
      });
    }
  }

  // Create singleton instance and expose globally
  window.internetDetector = new InternetDetector();
  
  // Expose helper function
  window.isInternetConnected = async function() {
    return await window.internetDetector.forceCheck();
  };

  console.log('✅ Internet Detector initialized');
})();
