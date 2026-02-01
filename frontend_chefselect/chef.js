(function () {
  'use strict';
  let accessToken = null;
  let csrfToken = null;
  const API_BASE = "http://localhost:3000";
  let authBusy = false;
async function refreshCsrfIfNeeded() {
  try {
    const r = await fetch('http://localhost:3000/refresh-csrf', {
      credentials: 'include'
    });
    const data = await r.json();
    window.csrfToken = data.csrfToken;
    csrfToken = data.csrfToken;
    console.log('âœ… CSRF token refreshed');
    return true;
  } catch (e) {
    console.error('Failed to refresh CSRF:', e);
    return false;
  }
}
  // Device fingerprint (set by inline script)
function getDeviceId() {
  return window.DEVICE_ID || 'unknown';
}


 
  const tabSign = document.getElementById('tabSign');
  const tabLog  = document.getElementById('tabLog');

  const formSign = document.getElementById('formSign');
  const formLogin = document.getElementById('formLogin');

  const signId = document.getElementById('signId');
  const signPass = document.getElementById('signPass');
  const signConfirm = document.getElementById('signConfirm');

  const loginId = document.getElementById('loginId');
  const loginPass = document.getElementById('loginPass');

  const signMsg = document.getElementById('signMsg');
  const loginMsg = document.getElementById('loginMsg');
  const globalMsg = document.getElementById('globalMsg');

  const pwMeterBar = document.getElementById('pwMeterBar');
  const pwHint = document.getElementById('pwHint');

  const toLoginBtn = document.getElementById('toLoginBtn');
  const toSignBtn = document.getElementById('toSignBtn');

  const welcomePanel = document.getElementById('welcomePanel');
  const welcomeText = document.getElementById('welcomeText');
  const btnLogout = document.getElementById('btnLogout');
  const signEmail = document.getElementById('signEmail');
const signCountry = document.getElementById('signCountry'); // hidden, value "PK"
const signAddress = document.getElementById('signAddress'); // new
const signLat = document.getElementById('lat'); // new (hidden input)
const signLng = document.getElementById('lng'); // new (hidden input)
const signPhone = document.getElementById('phoneNumber');
const signPhoneOperator = document.getElementById('phoneOperator'); // hidden


  
function setAuthBusy(isBusy, source) {
  authBusy = isBusy;

  const signupBtn = formSign ? formSign.querySelector('button[type="submit"].btn-primary') : null;
  const loginBtn  = formLogin ? formLogin.querySelector('button[type="submit"].btn-primary') : null;

  const switchers = [
    tabSign,
    tabLog,
    toLoginBtn,
    toSignBtn
  ].filter(Boolean);

  const allInputs = Array.from(
    document.querySelectorAll('input, textarea, select')
  );

  if (isBusy) {
    // loading state
    if (source === 'signup' && signupBtn) {
      signupBtn.classList.add('loading');
      signupBtn.disabled = true;
    }
    if (source === 'login' && loginBtn) {
      loginBtn.classList.add('loading');
      loginBtn.disabled = true;
    }

    // ðŸ”’ HARD BLOCK SWITCHERS
    switchers.forEach(el => {
      el.setAttribute('aria-disabled', 'true');
      el.style.pointerEvents = 'none';
      el.classList.add('disabled');
    });

    allInputs.forEach(i => i.disabled = true);

  } else {
    if (signupBtn) {
      signupBtn.classList.remove('loading');
      signupBtn.disabled = false;
    }
    if (loginBtn) {
      loginBtn.classList.remove('loading');
      loginBtn.disabled = false;
    }

    switchers.forEach(el => {
      el.removeAttribute('aria-disabled');
      el.style.pointerEvents = '';
      el.classList.remove('disabled');
    });

    allInputs.forEach(i => i.disabled = false);
  }
}function initSignupLocation() {
  const btn = document.getElementById("btnGetLocation");
  const latInput = document.getElementById("lat");
  const lngInput = document.getElementById("lng");
  const addressInput = document.getElementById("signAddress");
  const skipCheckbox = document.getElementById("skipLocation");

  if (!btn || btn.dataset.bound === "1") return;
  btn.dataset.bound = "1";

  btn.addEventListener("click", async (e) => {
    e.preventDefault();
    e.stopPropagation();

    btn.disabled = true;
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Getting location...';

    if (!navigator.geolocation) {
      btn.disabled = false;
      btn.innerHTML = original;
      showFormMessage(signMsg, "Location services not supported by your browser", "error");
      return;
    }

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 300000
        });
      });

      const lat = position.coords.latitude.toFixed(6);
      const lng = position.coords.longitude.toFixed(6);

      // Store coordinates
      if (latInput) latInput.value = lat;
      if (lngInput) lngInput.value = lng;

      // Try to get human-readable address using reverse geocoding (optional enhancement)
      // For now, just show success
      if (addressInput) {
        addressInput.value = `${lat}, ${lng} (GPS location)`;
        addressInput.classList.add('is-valid');
      }

      // Uncheck skip box since they used location
      if (skipCheckbox) skipCheckbox.checked = false;

      showFormMessage(signMsg, "✓ Location captured successfully", "success");

    } catch (err) {
      console.error('Location error:', err);
      showFormMessage(
        signMsg,
        "Couldn't get location. Please enter your address manually.",
        "error"
      );
    } finally {
      btn.disabled = false;
      btn.innerHTML = original;
    }
  });
}






// Handle skip location checkbox
function initSkipLocationCheckbox() {
  const skipCheckbox = document.getElementById('skipLocation');
  const addressInput = document.getElementById('signAddress');
  const locationBtn = document.getElementById('btnGetLocation');

  if (!skipCheckbox) return;

  skipCheckbox.addEventListener('change', (e) => {
    if (e.target.checked) {
      // User wants to skip location - disable address field and button
      if (addressInput) {
        addressInput.disabled = true;
        addressInput.placeholder = "Location optional - provide details below instead";
        addressInput.classList.remove('is-invalid');
      }
      if (locationBtn) {
        locationBtn.disabled = true;
        locationBtn.style.opacity = '0.5';
      }
    } else {
      // User unchecked - re-enable
      if (addressInput) {
        addressInput.disabled = false;
        addressInput.placeholder = "Street address, area, city (e.g., 'Street 5, Gulberg III, Lahore')";
      }
      if (locationBtn) {
        locationBtn.disabled = false;
        locationBtn.style.opacity = '1';
      }
    }
  });
}










function markInvalid(el) {
  if (!el) return;
  el.classList.add("is-invalid");

  el.addEventListener(
    "input",
    () => el.classList.remove("is-invalid"),
    { once: true }
  );
}


function clearInvalid(input) {
  if (!input) return;
  input.classList.remove('is-invalid');
}

function cleanupOtpUIGlobal() {
  try {
    const otpBlock = document.getElementById('otpBlock');
    if (otpBlock) otpBlock.classList.add('hidden');

    const otpMsg = document.getElementById('otpMsg');
    if (otpMsg) {
      otpMsg.classList.add('hidden');
      otpMsg.textContent = '';
    }

    const otpInput = document.getElementById('otpInput');
    if (otpInput) {
      otpInput.classList.remove('is-invalid');
      otpInput.disabled = false;
      otpInput.value = '';
    }

    const verifyBtn = document.getElementById('verifyOtpBtn');
    if (verifyBtn) {
      verifyBtn.disabled = false;
      verifyBtn.classList.remove('loading');
    }

    const cooldownEls = Array.from(document.querySelectorAll('[data-cooldown-interval]'));
    cooldownEls.forEach(el => {
      try { clearInterval(parseInt(el.dataset.cooldownInterval)); } catch (e) {}
      try { delete el.dataset.cooldownInterval; } catch (e) {}
      try { el.disabled = false; } catch (e) {}
    });

    // Remove resend handlers by cloning nodes (for any btn that had one)
    const resendEls = Array.from(document.querySelectorAll('[data-has-resend-handler="true"]'));
    resendEls.forEach(el => {
      try {
        const clone = el.cloneNode(true);
        el.parentNode.replaceChild(clone, el);
      } catch (e) {}
    });

    const currentBtn = formSign ? formSign.querySelector('button[type="submit"].btn-primary') : null;
    if (currentBtn) {
      try { delete currentBtn.dataset.otpMode; } catch (e) {}
      try { delete currentBtn.dataset.hasResendHandler; } catch (e) {}

      const resetBtn = formSign.querySelector('button[type="submit"].btn-primary');
      if (resetBtn) {
        resetBtn.type = 'submit';
        try {
          const textEl = resetBtn.querySelector('.btn-text');
          if (textEl) textEl.textContent = 'Create Account';
        } catch (e) {}
        resetBtn.disabled = false;
        resetBtn.classList.remove('loading');
      }
    }

    // Reset address description counter only if textarea is empty
    const addrCount = document.getElementById('addrCount');
    const addrTa = document.getElementById('addrDesc');
    if (addrCount) {
      if (!addrTa || !addrTa.value || addrTa.value.trim().length === 0) {
        addrCount.textContent = '0 / 500';
      } else {
        const max = addrTa.maxLength || 500;
        addrCount.textContent = `${Math.min(addrTa.value.length, max)} / ${max}`;
      }
    }

    // Reset password meter only if password field is empty; otherwise recalc
    try {
      if (signPass && signPass.value) {
        updatePwMeter(signPass.value);
      } else {
        if (pwMeterBar) pwMeterBar.style.width = '0%';
        if (pwHint) pwHint.textContent = 'Password strength: (enter to check)';
      }
    } catch (e) {}

    // Extra defensive: fix any button that still says "Resend Code"
    try {
      const btnTextEls = formSign ? Array.from(formSign.querySelectorAll('.btn-text')) : [];
      btnTextEls.forEach(el => {
        const txt = (el.textContent || '').trim();
        if (/^Resend Code/i.test(txt) || txt.includes('Resend Code')) {
          const btn = el.closest('button');
          if (!btn) return;
          try { btn.disabled = false; } catch(e) {}
          try { btn.classList.remove('loading'); } catch(e) {}
          try { el.textContent = 'Create Account'; } catch(e) {}
          try { btn.type = 'submit'; } catch(e) {}
          try { delete btn.dataset.otpMode; } catch(e) {}
          try { delete btn.dataset.hasResendHandler; } catch(e) {}
        }
      });
    } catch (e) {}
  } catch (err) {
    console.error('cleanupOtpUIGlobal error:', err);
  }
}





  /* =========================
     Small DOM helpers (unchanged)
     ========================= */
// Function to clear form data
function clearForm(form) {
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        // Skip hidden honeypot fields
        if (input.name === 'company' && input.style.position === 'absolute') {
            return;
        }
        
        // Reset input value based on type
        if (input.type === 'checkbox' || input.type === 'radio') {
            input.checked = false;
        } else if (input.type === 'file') {
            // Can't clear file inputs for security reasons
        } else {
            input.value = '';
        }
        
        // Clear validation states
        input.classList.remove('is-valid', 'is-invalid');
    });
    
    // Clear password meter if it exists and it's the signup form
    if (form.id === 'formSign' && pwMeterBar) {
        pwMeterBar.style.width = '0%';
    }
    if (form.id === 'formSign' && pwHint) {
        pwHint.textContent = 'Password strength: (Enter to Check)';
    }
    // Reset address counter if present and this is signup form
    if (form.id === 'formSign') {
      const addrCount = document.getElementById('addrCount');
      const addrTa = document.getElementById('addrDesc');
      if (addrCount) {
        const max = (addrTa && addrTa.maxLength) ? addrTa.maxLength : 500;
        addrCount.textContent = `0 / ${max}`;
      }
      // Also ensure password meter background is reset
      try {
        if (pwMeterBar) pwMeterBar.style.background = 'linear-gradient(90deg,#ff4141,#ffd76b)';
      } catch (e) {}
    }
}
// New helper: fetch CSRF token and store in memory



// Function to clear all messages
function clearMessages() {
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => {
        msg.classList.add('hidden');
        msg.textContent = '';
    });
    
    // Clear global message
    if (globalMsg) {
        globalMsg.classList.add('hidden');
        globalMsg.textContent = '';
    }
}
  function show(el) { if (!el) return; el.style.display = ''; el.classList.remove('hidden'); }
  function hide(el) { if (!el) return; el.style.display = 'none'; el.classList.add('hidden'); }

  function showFormMessage(el, text, type = 'error') {
    if (!el) return;
    el.className = 'message';
    if (type === 'success') el.classList.add('message--success');
    else el.classList.add('message--error');
    el.textContent = text;
    show(el);
    setTimeout(() => hide(el), 4000);
  }

  function showGlobalMessage(text, type = 'info', timeout = 3000) {
    if (!globalMsg) return;
    globalMsg.className = 'message';
    if (type === 'success') globalMsg.classList.add('message--success');
    else if (type === 'error') globalMsg.classList.add('message--error');
    globalMsg.textContent = text;
    show(globalMsg);
    if (timeout > 0) setTimeout(() => hide(globalMsg), timeout);
  }

  /* =========================
     Password meter (LEFT EXACTLY AS YOU HAD IT)
     ========================= */
  function scorePassword(pw) {
    if (!pw) return 0;
    let score = 0;
    score += Math.min(12, pw.length) * 3;
    if (/[a-z]/.test(pw)) score += 8;
    if (/[A-Z]/.test(pw)) score += 8;
    if (/[0-9]/.test(pw)) score += 10;
    if (/[^A-Za-z0-9]/.test(pw)) score += 16;
    if (/^(password|123456|qwerty|letmein)$/i.test(pw)) score = Math.max(0, score - 50);
    return Math.max(0, Math.min(100, score));
  }

  function updatePwMeter(pw) {
    const s = scorePassword(pw || '');
    if (pwMeterBar) {
      pwMeterBar.style.width = s + '%';
      if (s < 30) pwMeterBar.style.background = 'linear-gradient(90deg,#ff4b4b,#ff8a4b)';
      else if (s < 60) pwMeterBar.style.background = 'linear-gradient(90deg,#ffbf4b,#ffd76b)';
      else pwMeterBar.style.background = 'linear-gradient(90deg,#7be56c,#2fb42f)';
    }
    if (pwHint) {
      if (!pw) pwHint.textContent = 'Password strength: (enter to check)';
      else if (s < 30) pwHint.textContent = 'Password strength: weak Ã¢â‚¬â€ add length and variety';
      else if (s < 60) pwHint.textContent = 'Password strength: fair Ã¢â‚¬â€ consider more variety';
      else pwHint.textContent = 'Password strength: strong';
    }
  }
  
  // Generate a recommended strong password (simple, secure-enough for suggested use)
  function generateStrongPassword(len = 14) {
    const lowers = 'abcdefghijklmnopqrstuvwxyz';
    const uppers = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    const syms = '!@#$%&*()-_=+[]{}<>?';
    const all = lowers + uppers + nums + syms;
    // ensure at least one of each
    let pw = '';
    pw += lowers[Math.floor(Math.random() * lowers.length)];
    pw += uppers[Math.floor(Math.random() * uppers.length)];
    pw += nums[Math.floor(Math.random() * nums.length)];
    pw += syms[Math.floor(Math.random() * syms.length)];
    for (let i = pw.length; i < len; i++) {
      pw += all[Math.floor(Math.random() * all.length)];
    }
    // shuffle
    pw = pw.split('').sort(() => 0.5 - Math.random()).join('');
    return pw;
  }

function autoGrowTextarea(el) {
  // reset height then measure scrollHeight
  el.style.height = 'auto';
  const h = Math.min(el.scrollHeight, 320); // cap to max-height
  el.style.height = (h) + 'px';
}

function initAddressDescription() {
  const ta = document.getElementById('addrDesc');
  const counter = document.getElementById('addrCount');
  if (!ta || ta.dataset.bound === '1') return;
  ta.dataset.bound = '1';

  /// set initial size
  autoGrowTextarea(ta);
  const maxLen = ta.maxLength || 500;
  counter && (counter.textContent = `${ta.value.length} / ${maxLen} (min 20)`);
  
  // Update counter in input handler too
  ta.addEventListener('input', (e) => {
    autoGrowTextarea(ta);
    const currentLen = ta.value.length;
    if (counter) {
      counter.textContent = `${currentLen} / ${maxLen} (min 20)`;
      // Visual feedback when minimum is met
      if (currentLen >= 20) {
        counter.style.color = 'rgba(74, 222, 128, 0.9)'; // Green
      } else {
        counter.style.color = 'rgba(255,255,255,0.6)'; // Default
      }
    }

  // Remove any characters not in the allowed list immediately (prevents emojis)
  // note: the regex below matches any char NOT allowed and removes it
  const before = ta.value;
  const cleaned = before.replace(/[^\w \/_\*\(\)@"`;:\|\?<>.\+\-\^!']/g, '');
  if (cleaned !== before) {
    // replace content but keep within maxlength
    ta.value = cleaned.slice(0, ta.maxLength);
    autoGrowTextarea(ta);
    if (counter) counter.textContent = `${ta.value.length} / ${ta.maxLength}`;
    // show a friendly, transient message
    showFormMessage(signMsg,
     'Some characters were removed. Allowed: letters, digits, space and _ / * () @ " \' ` ; : | ? < > . + - ^ !',
      'error'
    );
  }
});

  // paste handler: force trim to maxlength
  ta.addEventListener('paste', (e) => {
    // allow paste but trim if over limit
    setTimeout(() => {
      if (ta.value.length > ta.maxLength) ta.value = ta.value.slice(0, ta.maxLength);
      autoGrowTextarea(ta);
      if (counter) counter.textContent = `${ta.value.length} / ${ta.maxLength}`;
    }, 10);
  });

  // optional: when address auto-filled from geolocation, focus description
  // (uncomment if you want)
  // const latInput = document.getElementById('lat');
  // if (latInput) latInput.addEventListener('change', () => ta.focus());
}
// (Removed duplicate initializer: consolidated to `initPhoneOperator` below)

  /* =========================
     API helper (credentialless JSON)
     - returns parsed json if ok
     - returns { error: 'text' } on server error / network
     ========================= */
  // NEW: Helper to get a new Access Token using the HttpOnly Cookie
  async function tryRefresh() {
    try {
      const r = await fetch("http://localhost:3000/refresh", { 
        method: "POST", 
        credentials: "include" 
      });
      const j = await r.json();
      if (j && j.accessToken) {
        accessToken = j.accessToken;
        return j.accessToken;
      }
      return null;
    } catch (e) { return null; }
  }



 async function apiFetch(path, method = 'POST', data = null) {
  let headers = { 'Content-Type': 'application/json' };
  if (accessToken) headers['Authorization'] = 'Bearer ' + accessToken;
  if (csrfToken) headers["X-CSRF-Token"] = csrfToken;
  let opts = {
    method,
    headers,
    credentials: "include", 
    body: data ? JSON.stringify(data) : null
  };

  if (method === 'GET') delete opts.body;

  try {
    let res = await fetch(path, opts);

    // If token expired (401), try to refresh automatically
    if (res.status === 401) {
      const refreshed = await tryRefresh();
      if (refreshed) {
        opts.headers['Authorization'] = 'Bearer ' + refreshed;
        res = await fetch(path, opts); 
      }
    }
    
    // âœ… FIX: Parse JSON and handle errors properly
    const json = await res.json();
    
    // If server returned an error object, return it as-is
    if (!res.ok && json.error) {
      return json;
    }
    
    return json;
  } catch (err) {
    console.error('apiFetch error:', err);
    // âœ… FIX: More specific error message
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      return { error: "Cannot reach server. Check your internet connection." };
    }
    return { error: "Server error. Please try again." };
  }
}

  /* =========================
     Server-backed auth functions (REPLACED localStorage)
     - createAccount(id, password)
     - attemptLogin(id, password)
     These throw (via returning rejected Promise) on error so your existing handlers keep working
     ========================= */
  // client side api helper already present: apiFetch
// Create account (includes address & coords)
async function createAccount(id, password, recaptchaToken, email, country, address, lat, lng, phone, phone_operator) {
 const addrDesc = document.getElementById('addrDesc')?.value.trim() || '';

return apiFetch(API_BASE + "/signup", "POST", {
  username: id,
  password,
  email,
  country,
  address,
  addrDesc, // âœ… ADD THIS
  lat,
  lng,
  phone,
  phone_operator,
  recaptchaToken
});

}





 async function attemptLogin(id, password) {
  const r = await fetch("http://localhost:3000/login", {
    method: "POST",
    credentials: "include",   // required to send cookie (refresh token)
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, password })

  });

  const j = await r.json();
  if (!r.ok) throw new Error(j.error || "Login failed");
  csrfToken=j.csrfToken;

  // Save access token (in memory + localStorage for persistence)
  const token = j.accessToken || j.token || j.access_token;
  if (!token) throw new Error("No access token returned by server");

  // in-memory (for immediate fetches)
  accessToken = token;

  // persist (so page refresh can re-check)
  localStorage.setItem("chefselect_token", token);

  return true;
}
// Forgot password
async function requestPasswordReset(email, username) {
  return apiFetch(API_BASE + "/forgot-password", "POST", { email, username });
}

// Reset password
async function resetPassword(token, newPassword) {
  return apiFetch(API_BASE + "/reset-password", "POST", { token, newPassword });
}
// expose to pages that expect a global
try { window.resetPassword = resetPassword; } catch (e) {}
async function fetchPublicCsrf() {
  try {
    const r = await fetch(API_BASE + "/csrf-public", {
      method: "GET",
      credentials: "include"
    });
    if (!r.ok) {
      console.error("fetchPublicCsrf: server returned", r.status);
      return null;
    }
    const j = await r.json();
    csrfToken = j.csrfToken || null;
    console.log("fetchPublicCsrf -> csrfToken:", csrfToken);
    return csrfToken;
  } catch (e) {
    console.error("fetchPublicCsrf error:", e);
    return null;
  }
}



async function getMe() {
  try {
    // use apiFetch so refresh + retry logic is centralized
    const me = await apiFetch(API_BASE + "/me", "GET");
    return me;
  } catch {
    return { error: "failed" };
  }
}





  /* =========================
     UI: Tabs, welcome, handlers (kept behavior)
     ========================= */
  function setActiveTab(tabName) {
  if (authBusy) return;
  if (!tabSign || !tabLog) return;

  // âŒ DO NOT clear signup form automatically
  // clearForm(formSign);  â† REMOVE
  // clearForm(formLogin); â† REMOVE

  if (tabName === 'signup') {
    tabSign.classList.add('cs-active');
    tabLog.classList.remove('cs-active');
    if (formSign) show(formSign);
    if (formLogin) hide(formLogin);
    // remove any inline forgot-password block when switching to signup
    try { const fb = document.getElementById('forgotBlock'); if (fb) fb.remove(); } catch (e) {}
  } else {
    tabLog.classList.add('cs-active');
    tabSign.classList.remove('cs-active');
    if (formLogin) show(formLogin);
    if (formSign) hide(formSign);
  }

  if (signMsg) hide(signMsg);
  if (loginMsg) hide(loginMsg);
  if (globalMsg) hide(globalMsg);
}

   function showWelcome(id, isNew= false) {
  if (!welcomePanel || !welcomeText) return;
  welcomeText.textContent = isNew
  ? 'Welcome, ' + id + '!'
  : 'Welcome back, ' + id + '!';
  show(welcomePanel);
  
  // âœ… DEFENSIVE: Reset logout button state when showing welcome
  if (btnLogout) {
    btnLogout.disabled = false;
    btnLogout.textContent = 'Logout';
  }
  
  // reveal account circle when user is welcomed
  try { document.getElementById('accountCircle')?.classList.remove('hidden'); } catch(e) {}
  if (formSign) hide(formSign);
  if (formLogin) hide(formLogin);
  if (tabSign) hide(tabSign);
  if (tabLog) hide(tabLog);
  hide(globalMsg);
}

  /* =========================
     Event handlers (uses the new server-backed functions)
     - These are intentionally very close to your original handlers,
       only difference: no localStorage calls or setSession/getSession.
     ========================= */
  async function handleSignupSubmit(ev) {
  console.log("sign up has been triggered!");

  ev.preventDefault && ev.preventDefault();
  
  // ðŸ”¥ CRITICAL: Disable button IMMEDIATELY to prevent double-clicks
  const signupBtn = formSign ? formSign.querySelector('button[type="submit"].btn-primary') : null;
  if (signupBtn && !signupBtn.disabled) {
    signupBtn.disabled = true;
    signupBtn.classList.add('loading');
  }
   const enableButtonOnError = () => {
    if (signupBtn) {
      signupBtn.disabled = false;
      signupBtn.classList.remove('loading');
    }
  };
  
  if (signMsg) hide(signMsg);

  // validation (keep your checks)
  const idVal = signId && signId.value ? signId.value.trim() : '';
  const pwVal = signPass && signPass.value ? signPass.value : '';
  const confVal = signConfirm && signConfirm.value ? signConfirm.value : '';

  if (idVal.length < 2) {
     enableButtonOnError();
    showFormMessage(signMsg, 'ID must be at least 2 characters.', 'error');
    return;
  }
  if (pwVal.length < 8) {
     enableButtonOnError();
    showFormMessage(signMsg, 'Password must be at least 8 characters.', 'error');
    return;
  }
  if (pwVal !== confVal) {
     enableButtonOnError();
  markInvalid(signConfirm);
  showFormMessage(signMsg, 'Passwords do not match.', 'error');
  return;
} else {
  clearInvalid(signConfirm);
}

  if (!signPhone || !/^03\d{9}$/.test(signPhone.value.replace(/\D+/g, ''))) {
     enableButtonOnError();
  markInvalid(signPhone);
  showFormMessage(signMsg, 'Enter phone in local format: 03XXXXXXXXX', 'error');
  return;
} else {
  clearInvalid(signPhone);
}

  // honeypot check (keep)
  const honeypot = formSign.querySelector('input[name="company"]');
  if (honeypot && honeypot.value.trim() !== "") {
     enableButtonOnError();
    console.warn("Bot detected");
    return;
  }

const coordPattern = /^Lat\s-?\d{1,2}\.\d+,\sLng\s-?\d{1,3}\.\d+$/;

// inside handleSignupSubmit(), before calling createAccount(...)
// inside handleSignupSubmit(), before calling createAccount(...)
const addrDescVal = document.getElementById('addrDesc')?.value.trim() || '';

if (!signEmail || !/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(signEmail.value.trim())) {
   enableButtonOnError();
  markInvalid(signEmail);
  showFormMessage(signMsg, 'Please enter a valid Gmail address (e.g., user@gmail.com)', 'error');
  return;
} else {
  clearInvalid(signEmail);
}

// LOCATION VALIDATION - FLEXIBLE & SMART
const addressVal = signAddress ? signAddress.value.trim() : '';
const latVal = signLat ? signLat.value.trim() : '';
const lngVal = signLng ? signLng.value.trim() : '';
const skipLocationChecked = document.getElementById('skipLocation')?.checked;

// Check if user has GPS coordinates
const hasCoordinates = latVal && lngVal && 
  !isNaN(parseFloat(latVal)) && !isNaN(parseFloat(lngVal));

// Smart validation: Need EITHER address OR coordinates (unless skipped)
if (!skipLocationChecked) {
  if (!addressVal && !hasCoordinates) {
    enableButtonOnError();
    markInvalid(signAddress);
    showFormMessage(
      signMsg, 
      'Please enter your street address OR use the location button', 
      'error'
    );
    return;
  }

  // If they provided address, basic validation
  if (addressVal && addressVal.length < 10) {
    enableButtonOnError();
    markInvalid(signAddress);
    showFormMessage(
      signMsg, 
      'Please provide a complete address (street, area, city)', 
      'error'
    );
    return;
  }
} else {
  // If skipped, clear any errors on address field
  clearInvalid(signAddress);
}

// DELIVERY DETAILS - ALWAYS REQUIRED

if (addrDescVal.length < 20) { // Increased from 15 to 20 for better detail
  enableButtonOnError();
  markInvalid(document.getElementById('addrDesc'));
  showFormMessage(
    signMsg, 
    'Please provide detailed delivery instructions (min 20 characters)', 
    'error'
  );
  return;
}

// Character validation (keep existing regex)
const ADDR_DESC_ALLOWED_RE = /^[A-Za-z0-9 _\/\*\(\)@"`;:\|\?<>.\+\-\^!']+$/;
if (!ADDR_DESC_ALLOWED_RE.test(addrDescVal)) {
  enableButtonOnError();
  markInvalid(document.getElementById('addrDesc'));
  showFormMessage(
    signMsg,
    'Address details contain invalid characters',
    'error'
  );
  return;
}

// âœ… FIX: Start loading IMMEDIATELY after validation passes
setAuthBusy(true, 'signup');

    try {
    // ensure we have a fresh public csrf token (server requires X-CSRF-Token)
    await fetchPublicCsrf();
    console.log("client csrfToken:", csrfToken);

    // grecaptcha flow (unchanged shape) but with safe guards
   let signupRes = null;

await new Promise((resolve, reject) => {
 if (!window.grecaptcha || !grecaptcha.execute) {
  const offlineMsg = "No internet connection â€” please check your network and reload the page.";
  // Show persistent global message (timeout 0 keeps it until page reload or next message)
  try { showGlobalMessage(offlineMsg, 'error', 0); } catch(e) {}
  reject(new Error(offlineMsg));
  return;
}


  grecaptcha.ready(() => {
    grecaptcha.execute("6LeOmzgsAAAAAKfGasdX5TCBaXnnWRwMBNkUmq8c", { action: "signup" })
      .then(async (token) => {
        try {
          // STEP 1: Initialize signup (validation + send OTP)
          const initRes = await apiFetch(API_BASE + "/signup/init", "POST", {
            username: idVal,
            password: pwVal,
            email: signEmail.value.trim(),
            country: signCountry.value,
            address: signAddress.value.trim(),
            lat: signLat.value,
            lng: signLng.value,
            phone: signPhone.value.trim(),
            phone_operator: signPhoneOperator.value,
            addrDesc: document.getElementById('addrDesc')?.value.trim(),
            recaptchaToken: token,
            deviceId: getDeviceId()
          });

          if (initRes.error) throw new Error(initRes.error);

          // STEP 2: Prompt user for OTP
         // inside the place that currently shows "Verification code sent" and then prompt(...)
showFormMessage(signMsg, "Verification code sent to your email! Check your inbox.", "success");

// Show OTP UI instead of prompt:
const otpBlock = document.getElementById('otpBlock');
const otpInput = document.getElementById('otpInput');
const verifyBtn = document.getElementById('verifyOtpBtn');
const cancelBtn = document.getElementById('cancelOtpBtn');
const otpMsg = document.getElementById('otpMsg');
const signupBtn = formSign.querySelector('button[type="submit"].btn-primary');

otpBlock.classList.remove('hidden');
otpInput.value = '';

// Change button to "Resend Code" with 3-minute cooldown
// Change button to "Resend Code" with proper handler
// Change button to "Resend Code" with proper handler
if (signupBtn) {
  // ðŸ”¥ Clear any existing interval to prevent timer glitch
  const existingInterval = signupBtn.dataset.cooldownInterval;
  if (existingInterval) {
    clearInterval(parseInt(existingInterval));
    delete signupBtn.dataset.cooldownInterval;
  }
  
  // ðŸ”¥ CRITICAL: Remove ALL event listeners and form submission capability
  // ðŸ”¥ CRITICAL: Mark button as in OTP mode to prevent form submission
  signupBtn.dataset.otpMode = 'true'; // ðŸ”¥ NEW: Flag to block form submission
  signupBtn.type = 'button'; // Not a submit button anymore
  
  // ðŸ”¥ Clear existing interval if any
  const oldInterval = signupBtn.dataset.cooldownInterval;
  if (oldInterval) {
    clearInterval(parseInt(oldInterval));
    delete signupBtn.dataset.cooldownInterval;
  }
  
  signupBtn.querySelector('.btn-text').textContent = 'Resend Code';
  signupBtn.disabled = true; // STAYS DISABLED during countdown
  signupBtn.classList.remove('loading');
  
  // ðŸ”¥ Remove old onclick handler if exists
  signupBtn.onclick = null;
  
 let countdown = 180; // 3 minutes
  const cooldownInterval = setInterval(() => {
    countdown--;
    if (countdown > 0) {
      // ðŸ”¥ KEEP DISABLED during countdown
      signupBtn.disabled = true;
      signupBtn.querySelector('.btn-text').textContent = `Resend Code (${Math.floor(countdown/60)}:${String(countdown%60).padStart(2,'0')})`;
    } else {
      // ðŸ”¥ Only enable when countdown reaches 0
      signupBtn.disabled = false;
      signupBtn.querySelector('.btn-text').textContent = 'Resend Code';
      clearInterval(cooldownInterval);
      delete signupBtn.dataset.cooldownInterval;
    }
  }, 1000);
  
  signupBtn.dataset.cooldownInterval = String(cooldownInterval);
  
  // ðŸ”¥ Attach ONE-TIME resend handler using addEventListener (cleaner than onclick)
  const resendHandler = async function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const btn = e.currentTarget;
    
    // ðŸ”¥ HARD BLOCK if disabled
    if (btn.disabled) {
      console.log('Button is disabled, ignoring click');
      return;
    }
    
    btn.disabled = true;
    btn.classList.add('loading');
    
    try {
      // ðŸ”¥ CRITICAL: Refresh CSRF token
      await fetchPublicCsrf();
      
      // ðŸ”¥ Get fresh reCAPTCHA token
      const freshToken = await new Promise((resolve, reject) => {
        if (!window.grecaptcha) {
          reject(new Error("reCAPTCHA not available"));
          return;
        }
        grecaptcha.ready(() => {
          grecaptcha.execute("6LeOmzgsAAAAAKfGasdX5TCBaXnnWRwMBNkUmq8c", { action: "resend" })
            .then(resolve)
            .catch(reject);
        });
      });
      
      const resendRes = await apiFetch(API_BASE + "/signup/init", "POST", {
        username: idVal,
        password: pwVal,
        email: signEmail.value.trim(),
        country: signCountry.value,
        address: signAddress.value.trim(),
        lat: signLat.value,
        lng: signLng.value,
        phone: signPhone.value.trim(),
        phone_operator: signPhoneOperator.value,
        addrDesc: document.getElementById('addrDesc')?.value.trim(),
        recaptchaToken: freshToken,
        deviceId: getDeviceId()
      });
      
      if (resendRes.error) throw new Error(resendRes.error);
      
      showFormMessage(otpMsg, "New code sent! Check your email.", "success");
      
      // ðŸ”¥ Restart countdown
      btn.disabled = true;
      countdown = 180;
      
      const oldInterval = btn.dataset.cooldownInterval;
      if (oldInterval) clearInterval(parseInt(oldInterval));
      
      const newInterval = setInterval(() => {
        countdown--;
        if (countdown > 0) {
          btn.disabled = true;
          btn.querySelector('.btn-text').textContent = `Resend Code (${Math.floor(countdown/60)}:${String(countdown%60).padStart(2,'0')})`;
        } else {
          btn.disabled = false;
          btn.querySelector('.btn-text').textContent = 'Resend Code';
          clearInterval(newInterval);
          delete btn.dataset.cooldownInterval;
        }
      }, 1000);
      btn.dataset.cooldownInterval = String(newInterval);
      
    } catch (err) {
      showFormMessage(otpMsg, err.message || 'Failed to resend code', 'error');
      btn.disabled = false;
    } finally {
      btn.classList.remove('loading');
    }
  };
  
  // ðŸ”¥ Attach handler (will be removed by cleanupOtpUI)
  signupBtn.addEventListener('click', resendHandler);
  signupBtn.dataset.hasResendHandler = 'true';
}

// âœ… FIX: Re-enable OTP inputs (they were disabled by setAuthBusy)
otpInput.disabled = false;
verifyBtn.disabled = false;
cancelBtn.disabled = false;

otpInput.focus();

// Strict OTP input sanitization: allow digits only, max 6 characters
try {
  const sanitize = (val) => (String(val || '').replace(/\D+/g, '')).slice(0, 6);

  otpInput.addEventListener('input', (e) => {
    const before = otpInput.value;
    const cleaned = sanitize(before);
    if (cleaned !== before) {
      const pos = otpInput.selectionStart || cleaned.length;
      otpInput.value = cleaned;
      try { otpInput.setSelectionRange(pos - 1, pos - 1); } catch (e) {}
    }
  });

  otpInput.addEventListener('paste', (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text') || '';
    const digits = sanitize(text);
    // insert at cursor
    const start = otpInput.selectionStart || 0;
    const end = otpInput.selectionEnd || 0;
    const cur = otpInput.value || '';
    const next = (cur.slice(0, start) + digits + cur.slice(end)).replace(/\D+/g, '').slice(0, 6);
    otpInput.value = next;
    try { otpInput.setSelectionRange(start + digits.length, start + digits.length); } catch (e) {}
  });

  otpInput.addEventListener('keydown', (e) => {
    // allow control keys
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const allowed = ['Backspace','ArrowLeft','ArrowRight','Delete','Tab'];
    if (allowed.includes(e.key)) return;
    // block non-digit characters
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  });
} catch (e) {
  console.error('OTP sanitizers failed to attach', e);
}

// local cleanup removed; using global cleanupOtpUIGlobal instead

async function onVerifyClick() {
  const code = (otpInput.value || '').trim();
  if (!/^\d{6}$/.test(code)) {
    markInvalid(otpInput);
    showFormMessage(otpMsg, 'Please enter the 6-digit code you received by email.', 'error');
    return;
  }
  // show loading on verify
  verifyBtn.classList.add('loading');
  verifyBtn.disabled = true;
  
  // âœ… FIX: Also disable input while verifying
  otpInput.disabled = true;
  cancelBtn.disabled = true;
  
  try {
    const verifyRes = await apiFetch(API_BASE + "/signup/verify", "POST", {
      email: signEmail.value.trim(),
      otp: code
    });
    if (verifyRes.error) throw new Error(verifyRes.error || 'Verification failed');
    // success -> hide OTP UI and continue signup flow
    cleanupOtpUIGlobal();
    signupRes = verifyRes;   // reuse signupRes variable in outer flow
    resolve();               // if you kept the Promise pattern, call resolve()
  } catch (err) {
    showFormMessage(otpMsg, err.message || 'Verification failed', 'error');
    // âœ… FIX: Re-enable inputs on error
    otpInput.disabled = false;
    cancelBtn.disabled = false;
  } finally {
    verifyBtn.classList.remove('loading');
    verifyBtn.disabled = false;
  }
}

function onCancelClick() {
  cleanupOtpUIGlobal();
  setAuthBusy(false); // âœ… FIX: Restore UI when user cancels
  reject(new Error('User cancelled verification')); // if using Promise pattern
}

// attach handlers (remove listeners later if needed)
verifyBtn.addEventListener('click', onVerifyClick);
cancelBtn.addEventListener('click', onCancelClick);

// optional: let Enter key verify
otpInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') onVerifyClick();
});


        } catch (err) {
          reject(err);
        }
      })
      .catch(err => {
  const offlineMsg = "No internet connection â€” please check your network and reload the page.";
  try { showGlobalMessage(offlineMsg, 'error', 0); } catch(e) {}
  reject(new Error(offlineMsg));
});

  });
});

// âœ… signup succeeded
if (!signupRes || !signupRes.username) {
  throw new Error("Signup failed");
}

// store auth
if (signupRes.accessToken) {
  accessToken = signupRes.accessToken;
  csrfToken = signupRes.csrfToken;
  window.csrfToken = signupRes.csrfToken;
  localStorage.setItem("chefselect_token", accessToken);
}

// show success message
showFormMessage(signMsg, "Account created successfully", "success");

// âœ… NEW USER â†’ not â€œwelcome backâ€
setTimeout(() => {
  showWelcome(signupRes.username, true);
}, 500);

} catch (err) {
    console.error("Signup flow error:", err);
    showFormMessage(signMsg, err && err.message ? err.message : 'Account creation failed.', 'error');
  } finally {
    // âœ… FIX: Only restore UI if OTP UI is NOT showing
    const otpBlock = document.getElementById('otpBlock');
    const isOtpVisible = otpBlock && !otpBlock.classList.contains('hidden');
    
    if (!isOtpVisible) {
      setAuthBusy(false);
    }
  }

}


  async function handleLoginSubmit(ev) {
  ev.preventDefault && ev.preventDefault();
  if (loginMsg) hide(loginMsg);

  const idVal = loginId && loginId.value ? loginId.value.trim() : '';
  const pwVal = loginPass && loginPass.value ? loginPass.value : '';

  if (!idVal) {
    showFormMessage(loginMsg, 'Enter your ID.', 'error');
    return;
  }
  if (!pwVal) {
    showFormMessage(loginMsg, 'Enter your password.', 'error');
    return;
  }
  // simple phone presence check (optional)

  // honeypot not needed for login but safe to keep
  const honeypot = formLogin.querySelector('input[name="company"]');
  if (honeypot && honeypot.value.trim() !== "") return;

  // show loading state for login
  setAuthBusy(true, 'login');

  try {
    await attemptLogin(idVal, pwVal);
    showFormMessage(loginMsg, 'Login successful.', 'success');

    // clear inputs
    const all = (formLogin || document).querySelectorAll('input');
    all.forEach(i => i.value = '');

    // show welcome after a short delay (keeps UX consistent with signup)
    setTimeout(() => showWelcome(idVal, false), 700);

  } catch (err) {
    showFormMessage(loginMsg, err && err.message ? err.message : 'Login failed.', 'error');
  } finally {
    // restore UI
    setAuthBusy(false);
  }
}
async function handleForgotPassword(ev) {
  ev && ev.preventDefault && ev.preventDefault();

  // If the inline block already exists, focus the email field
  let block = document.getElementById('forgotBlock');
  if (block) {
    const e = block.querySelector('input[name="forgotEmail"]');
    e && e.focus();
    return;
  }

  // Create inline forgot-password UI inside login form
  block = document.createElement('div');
  block.id = 'forgotBlock';
  block.style.marginTop = '12px';
  block.style.padding = '12px';
  block.style.borderRadius = '8px';
  block.style.background = 'rgba(255,255,255,0.04)';
  block.style.border = '1px solid rgba(255,255,255,0.06)';

  block.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:8px;">
      <div style="font-weight:700">Password reset â€” enter your Gmail and username</div>
      <input name="forgotEmail" placeholder="yourname@gmail.com" class="form-input" style="padding:12px" />
      <input name="forgotUsername" placeholder="Your username" class="form-input" style="padding:12px" />
      <div style="display:flex;gap:8px;">
        <button id="forgotSendBtn" class="btn-primary"><span class="spinner"></span><span class="btn-text">Send reset</span></button>
        <button id="forgotCancelBtn" class="btn-ghost">Cancel</button>
      </div>
      <div id="forgotMsg" class="message hidden"></div>
    </div>
  `;

  // Insert block after login form (or inside it)
  if (formLogin) formLogin.appendChild(block);
  else document.body.appendChild(block);

  const emailInput = block.querySelector('input[name="forgotEmail"]');
  const userInput = block.querySelector('input[name="forgotUsername"]');
  const sendBtn = document.getElementById('forgotSendBtn');
  const cancelBtn = document.getElementById('forgotCancelBtn');
  const msg = document.getElementById('forgotMsg');

  // Pre-fill username if available in loginId
  if (loginId && loginId.value) userInput.value = loginId.value.trim();

  // Strict Gmail validator
  function isValidGmail(v) {
    return !!v && /^[A-Za-z0-9._%+-]+@gmail\.com$/i.test(String(v).trim());
  }

  sendBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    if (!isValidGmail(emailInput.value)) {
      showFormMessage(msg, 'Please enter a valid Gmail address (example: user@gmail.com)', 'error');
      return;
    }
    const username = (userInput.value || '').trim();
    if (!username) {
      showFormMessage(msg, 'Please enter your username.', 'error');
      return;
    }

    // immediate UI feedback
    sendBtn.disabled = true;
    sendBtn.classList.add('loading');
    const textEl = sendBtn.querySelector('.btn-text');
    if (textEl) textEl.textContent = 'Sending...';
    cancelBtn.disabled = true;

    try {
      const res = await requestPasswordReset(emailInput.value.trim().toLowerCase(), username);
      if (res.error) {
        showFormMessage(msg, res.error, 'error');
        // restore quickly on error
        sendBtn.disabled = false;
        sendBtn.classList.remove('loading');
        if (textEl) textEl.textContent = 'Send reset';
        cancelBtn.disabled = false;
        return;
      }

      // Success -> start 3 minute cooldown like resend code
      showFormMessage(msg, 'Reset instructions sent to that Gmail (check inbox)', 'success');

      let countdown = 180; // seconds
      const updateText = () => {
        const mm = Math.floor(countdown / 60);
        const ss = String(countdown % 60).padStart(2, '0');
        if (textEl) textEl.textContent = `Resend (${mm}:${ss})`;
      };

      updateText();

      // clear any old interval
      if (sendBtn.dataset.cooldownInterval) {
        try { clearInterval(parseInt(sendBtn.dataset.cooldownInterval)); } catch (e) {}
        delete sendBtn.dataset.cooldownInterval;
      }

      const interval = setInterval(() => {
        countdown--;
        if (countdown > 0) {
          sendBtn.disabled = true;
          updateText();
        } else {
          clearInterval(interval);
          delete sendBtn.dataset.cooldownInterval;
          sendBtn.disabled = false;
          cancelBtn.disabled = false;
          sendBtn.classList.remove('loading');
          if (textEl) textEl.textContent = 'Send reset';
        }
      }, 1000);

      sendBtn.dataset.cooldownInterval = String(interval);

      // Optionally remove the block after a short delay while keeping cooldown
      setTimeout(() => { try { /* keep block visible for UX; do not remove */ } catch (e) {} }, 1200);

    } catch (err) {
      showFormMessage(msg, err && err.message ? err.message : 'Failed to send reset email', 'error');
      sendBtn.disabled = false;
      sendBtn.classList.remove('loading');
      if (cancelBtn) cancelBtn.disabled = false;
      if (sendBtn.querySelector('.btn-text')) sendBtn.querySelector('.btn-text').textContent = 'Send reset';
    }
  });

  cancelBtn.addEventListener('click', (e) => {
    e.preventDefault();
    try { block.remove(); } catch (e) {}
  });

  emailInput.focus();
}
  // ðŸ”§ REPLACE logout() function with this version that prevents double-execution

let isLoggingOut = false; // Add this flag at top of chef.js

async function logout() {
  // âœ… CRITICAL: Prevent double execution
  if (isLoggingOut) {
    console.log('âš ï¸ Logout already in progress, ignoring duplicate request');
    return;
  }
  
  isLoggingOut = true; // Set flag immediately
  
  const API_BASE = "http://localhost:3000";
  
  // Show loading state
  if (btnLogout) {
    btnLogout.disabled = true;
    btnLogout.textContent = 'Logging out...';
  }
  
  try {
    // âœ… Check internet first
    const online = navigator.onLine;
    if (!online) {
      throw new Error('NO_INTERNET');
    }
    
    // âœ… Get auth tokens - use module-level accessToken variable
    const currentAccessToken = accessToken || localStorage.getItem('chefselect_token');  // âœ… FIXED
    const csrf = csrfToken || window.csrfToken;  // âœ… Use module variable first
    
    if (!accessToken) {
      throw new Error('NO_AUTH_TOKEN');
    }
    
    if (!csrf) {
      throw new Error('NO_CSRF_TOKEN');
    }
    
    console.log('ðŸ“„ Sending logout request...');
 console.log('ðŸ“¤ Access Token:', currentAccessToken.substring(0, 20) + '...');
    console.log('ðŸ“¤ CSRF Token:', csrf.substring(0, 20) + '...');
    // âœ… 10 second timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    const response = await fetch(`${API_BASE}/logout`, {
      method: 'POST',
      credentials: 'include',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${currentAccessToken}`,  
        'X-CSRF-Token': csrf
      }
    });
    
    clearTimeout(timeoutId);
    
    console.log('ðŸ“¥ Response status:', response.status);
    console.log('ðŸ“¥ Response headers:', Object.fromEntries(response.headers.entries()));
    
    // âœ… Try to parse response
    let data;
    try {
      const text = await response.text();
      console.log('ðŸ“¥ Raw response:', text);
      data = JSON.parse(text);
    } catch (parseErr) {
      console.error('âŒ Failed to parse response:', parseErr);
      throw new Error('Server returned invalid response');
    }
    
    console.log('ðŸ“¥ Parsed data:', data);
    
    // âœ… Check if server reported success
   // âœ… Check if server reported success
if (data.success || data.code === 'LOGOUT_SUCCESS' || data.code === 'ALREADY_LOGGED_OUT') {
  console.log('âœ… Server confirmed logout');
  
  // Clear local data
  accessToken = null;
  window.csrfToken = null;
  localStorage.removeItem('chefselect_token');
  
  // Clear UI
  try { cleanupOtpUIGlobal(); } catch (e) {}
  try { clearForm(formSign); } catch (e) {}
  try { clearForm(formLogin); } catch (e) {}
  clearMessages();
  setAuthBusy(false);
  
  show(tabSign);
  show(tabLog);
  setActiveTab('signup');
  hide(welcomePanel);
  
  try { 
    document.getElementById('accountCircle')?.classList.add('hidden'); 
  } catch(e) {}
  
  console.log('âœ… Logout completed locally');
  
  showGlobalMessage('Logged out successfully', 'success', 2000);
  
  return; 
}

// If we get here, server didn't confirm success
throw new Error(data.error || 'Logout not confirmed by server');
    
  } catch (err) {
    console.error('âŒ Logout error:', err);
    
    // âœ… STRICT ERROR MESSAGES
    let errorMessage = '';
    
    if (err.name === 'AbortError') {
      errorMessage = 'âš ï¸ Logout timeout: Connection too slow. Check your internet.';
    } else if (err.message === 'NO_INTERNET') {
      errorMessage = 'âš ï¸ No internet connection. You must be online to logout.';
    } else if (err.message === 'NO_AUTH_TOKEN') {
      errorMessage = 'âš ï¸ Session expired. Refreshing...';
      // Force logout locally anyway
      localStorage.removeItem('chefselect_token');
      window.csrfToken = null;
      setTimeout(() => location.reload(), 1000);
      return;
    } else if (err.message === 'NO_CSRF_TOKEN') {
      errorMessage = 'âš ï¸ Security token missing. Force logging out...';
      // Force logout locally
      localStorage.removeItem('chefselect_token');
      window.csrfToken = null;
      setTimeout(() => location.reload(), 1000);
      return;
    } else if (err.message.includes('CSRF validation failed')) {
      // âœ… SPECIAL CASE: Server already logged out, just clean client
      console.log('âš ï¸ CSRF failed but checking if already logged out...');
      errorMessage = 'âš ï¸ Session ended. Refreshing...';
      localStorage.removeItem('chefselect_token');
      window.csrfToken = null;
      setTimeout(() => location.reload(), 1000);
      return;
    } else if (err.message.includes('fetch')) {
      errorMessage = 'âš ï¸ Cannot reach server. Check your connection.';
    } else {
      errorMessage = `âš ï¸ Logout failed: ${err.message || 'Unknown error'}`;
    }
    
    showGlobalMessage(errorMessage, 'error', 0);
    
    // Re-enable button
    if (btnLogout) {
      btnLogout.disabled = false;
      btnLogout.textContent = 'Logout';
    }
    
  } finally {
  // âœ… CRITICAL: Always reset button state and flag
  if (btnLogout) {
    btnLogout.disabled = false;
    btnLogout.textContent = 'Logout';
  }
  isLoggingOut = false;
}
}


  /* =========================
     Binder
     ========================= */
  function bindEvents() {
    if (tabSign) tabSign.addEventListener('click', () => {
        if (authBusy) return;
        clearForm(formLogin);   // Clear login form when clicking signup tab
        clearMessages();        // Clear messages
        setActiveTab('signup');
    });
    
    if (tabLog) tabLog.addEventListener('click', () => {
        if (authBusy) return;
        clearForm(formSign);    // Clear signup form when clicking login tab
        clearMessages();        // Clear messages
        setActiveTab('login');
    });

    if (toLoginBtn) toLoginBtn.addEventListener('click', () => {
        if (authBusy) return;
        clearForm(formSign);    // Clear signup form
        clearMessages();        // Clear messages
        setActiveTab('login');
    });
    
    if (toSignBtn) toSignBtn.addEventListener('click', () => {
        if (authBusy) return;
        clearForm(formLogin);   // Clear login form
        clearMessages();        // Clear messages
        setActiveTab('signup');
    });

    if (formSign) {
  formSign.addEventListener('submit', (e) => {
    const btn = formSign.querySelector('button[type="submit"].btn-primary');
    
    // ðŸ”¥ HARD BLOCK: Check data attribute first
    if (btn && btn.dataset.otpMode === 'true') {
      e.preventDefault();
      console.log('Form submission blocked: OTP verification in progress');
      return;
    }
    
    // ðŸ”¥ Block if disabled
    if (btn && btn.disabled) {
      e.preventDefault();
      console.log('Form submission blocked: button disabled');
      return;
    }
    
    handleSignupSubmit(e);
  });
}
    if (formLogin) formLogin.addEventListener('submit', handleLoginSubmit);
const forgotLink = document.getElementById('forgotPasswordLink');
if (forgotLink) forgotLink.addEventListener('click', handleForgotPassword);

    if (signPass && signPass.dataset.bound !== '1') {
      signPass.dataset.bound = '1';
      
      let pwBubbleHideTimeout = null;
      let pwBubbleHiddenTimeout = null;
      let isInteractingWithBubble = false; // NEW: Track bubble interaction

      const pwBubble = document.getElementById('pwHelpBubble');
      const pwHelpText = document.getElementById('pwHelpText');
      const pwHelpStrength = document.getElementById('pwHelpStrength');
      const pwHelpBar = document.getElementById('pwHelpBar');
      const pwSuggestWrap = document.getElementById('pwHelpSuggest');
      const pwSuggestBtn = document.getElementById('pwSuggestBtn');

      function refreshPwHelp(val) {
        const v = String(val || '');
        const s = scorePassword(v);
        updatePwMeter(v);
        if (pwHelpStrength) pwHelpStrength.textContent = Math.round(s) + '%';
        if (pwHelpBar) {
          pwHelpBar.style.width = s + '%';
          if (s < 30) pwHelpBar.style.background = 'linear-gradient(90deg,#ff4b4b,#ff8a4b)';
          else if (s < 60) pwHelpBar.style.background = 'linear-gradient(90deg,#ffbf4b,#ffd76b)';
          else pwHelpBar.style.background = 'linear-gradient(90deg,#7be56c,#2fb42f)';
        }
        if (pwHelpText) {
          if (!v) pwHelpText.textContent = 'Start typing a password';
          else if (s < 30) pwHelpText.textContent = 'Your password is weak';
          else if (s < 60) pwHelpText.textContent = 'Your password is fair';
          else if (s < 80) pwHelpText.textContent = 'Your password is good';
          else pwHelpText.textContent = 'Your password is strong';
        }
      // caching suggestion to avoid visible flipping when switching fields
if (typeof window._cachedPwSuggestion === 'undefined') {
  window._cachedPwSuggestion = '';
  window._cachedPwSuggestionAt = 0;
}
function _getCachedSuggestion() {
  const now = Date.now();
  if (window._cachedPwSuggestion && (now - window._cachedPwSuggestionAt) < 3000) return window._cachedPwSuggestion;
  const s = (typeof generateStrongPassword === 'function') ? generateStrongPassword(14) : Math.random().toString(36).slice(2,16);
  window._cachedPwSuggestion = s;
  window._cachedPwSuggestionAt = now;
  return s;
}

if (pwSuggestWrap && pwSuggestBtn) {
  // hide suggestion when the confirm field is focused (we don't want it to drive UI)
  if (signConfirm && signConfirm === document.activeElement) {
    pwSuggestWrap.classList.remove('visible');
  } else if (v && v.length > 0) {
    pwSuggestBtn.textContent = _getCachedSuggestion();
    pwSuggestWrap.classList.add('visible');
  } else {
    pwSuggestWrap.classList.remove('visible');
  }
}


      }

      // NEW: Track mouse interaction with bubble
      if (pwBubble) {
        pwBubble.addEventListener('mouseenter', () => {
          isInteractingWithBubble = true;
        });
        pwBubble.addEventListener('mouseleave', () => {
          isInteractingWithBubble = false;
        });
      }

      // Input handler
      signPass.addEventListener('input', function () {
        if (pwBubbleHideTimeout) {
          clearTimeout(pwBubbleHideTimeout);
          pwBubbleHideTimeout = null;
        }
        if (pwBubbleHiddenTimeout) {
          clearTimeout(pwBubbleHiddenTimeout);
          pwBubbleHiddenTimeout = null;
        }
        refreshPwHelp(this.value);
        if (pwBubble) {
          pwBubble.classList.remove('hidden');
          pwBubble.classList.add('pw-visible');
        }
      });

      // Focus handler
      signPass.addEventListener('focus', function () {
        if (pwBubbleHideTimeout) {
          clearTimeout(pwBubbleHideTimeout);
          pwBubbleHideTimeout = null;
        }
        if (pwBubbleHiddenTimeout) {
          clearTimeout(pwBubbleHiddenTimeout);
          pwBubbleHiddenTimeout = null;
        }
        refreshPwHelp(this.value);
        if (pwBubble) {
          pwBubble.classList.remove('hidden');
          pwBubble.classList.add('pw-visible');
        }
      });

      // Blur handler - FIXED to check bubble interaction
     // Replace existing blur logic with immediate hide behavior (no perceptible delay)
signPass.addEventListener('blur', function () {
  // small microtask delay to allow a click on the bubble or eye to register
  setTimeout(() => {
    // if user moved into bubble or password still focused, keep it
    if (isInteractingWithBubble || signPass === document.activeElement) return;
    if (pwBubble) {
      pwBubble.classList.remove('pw-visible');
      pwBubble.classList.add('hidden');
    }
  }, 1);
});

// also hide bubble immediately when clicking anywhere outside password rows
document.addEventListener('click', (ev) => {
  try {
    const t = ev.target;
    if (!t) return;
    // if click is inside help bubble or any password input or its toggle, do nothing
    if (pwBubble && (pwBubble.contains(t))) return;
    if (signPass && signPass.contains && signPass.contains(t)) return;
    if (signConfirm && signConfirm.contains && signConfirm.contains(t)) return;
    if (loginPass && loginPass.contains && loginPass.contains(t)) return;
    if (t.closest && (t.closest('#pwHelpBubble') || t.closest('.btn-pass-toggle') || t.closest('#pwHelpSuggest'))) return;
    // otherwise hide immediately
    if (pwBubble) {
      pwBubble.classList.remove('pw-visible');
      pwBubble.classList.add('hidden');
    }
  } catch (e) { /* ignore */ }
}, true); // use capture to run before other handlers

// Make confirm & login password fields keep the help bubble in sync
try {
  // when user focuses confirm field, show bubble for the main password value
  if (signConfirm && !signConfirm.dataset.pwSync) {
    signConfirm.dataset.pwSync = '1';
    signConfirm.addEventListener('focus', () => {
  // DO NOT update or show the main password suggestion/meter from confirm.
  // Only ensure confirm's own toggle (eye) is visible (handled elsewhere).
  // This prevents confirm from triggering generation or quick flips.
});

    signConfirm.addEventListener('input', () => {
      // keep meter synced to main password value (useful if you allow paste)
      refreshPwHelp(signPass ? signPass.value : '');
    });
  }

  // For login form password field: show the bubble (suggestion) when user focuses
  if (loginPass && !loginPass.dataset.pwSync) {
    loginPass.dataset.pwSync = '1';
    loginPass.addEventListener('focus', () => {
      // note: help bubble uses signPass rules; show suggestion if loginPass not empty
      refreshPwHelp(loginPass.value || '');
      if (pwBubble) { pwBubble.classList.remove('hidden'); pwBubble.classList.add('pw-visible'); }
    });
    loginPass.addEventListener('input', () => {
      refreshPwHelp(loginPass.value || '');
    });
  }
} catch (e) {
  // defensive - do not break if elements missing
  console.warn('pw sync handlers error', e);
}
// ================= LEFT DRAWER MENU BUTTON =================
const menuToggle = document.getElementById('menuToggle');
const leftDrawer = document.getElementById('leftDrawer');
const drawerOverlay = document.getElementById('leftDrawerOverlay');
const closeDrawerBtn = document.getElementById('closeLeftDrawer');

if (menuToggle && leftDrawer && drawerOverlay) {

  const openDrawer = () => {
    leftDrawer.classList.add('open');
    leftDrawer.setAttribute('aria-hidden', 'false');//x

    drawerOverlay.classList.add('visible');
    drawerOverlay.classList.remove('hidden');
    drawerOverlay.setAttribute('aria-hidden', 'false');

    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    leftDrawer.classList.remove('open');
    leftDrawer.setAttribute('aria-hidden', 'true');

    drawerOverlay.classList.remove('visible');
    drawerOverlay.classList.add('hidden');
    drawerOverlay.setAttribute('aria-hidden', 'true');

    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  // Menu button click
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    leftDrawer.classList.contains('open') ? closeDrawer() : openDrawer();
  });

  // Close button
  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener('click', closeDrawer);
  }

  // Click outside drawer
  drawerOverlay.addEventListener('click', closeDrawer);

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && leftDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

// --- PASS TOGGLE / STABLE VISIBILITY FIX ---
// Call this once after DOM ready (if your chef.js already runs on DOMContentLoaded, this is safe)
setTimeout(function attachPassToggles() {  try {
    const pairs = [
      { inputId: 'signPass', btnId: 'signPassToggle', bubbleControlled: true },
      { inputId: 'signConfirm', btnId: 'signConfirmToggle', bubbleControlled: false },
      { inputId: 'loginPass', btnId: 'loginPassToggle', bubbleControlled: true }
    ];
// ===== LEFT DRAWER MENU - UNIFIED FOR ALL SCREEN SIZES =====
// Replace the existing leftDrawerBehaviour function with this:

(function leftDrawerBehaviour() {
  const toggle = document.getElementById('menuToggle');
  const leftDrawer = document.getElementById('leftDrawer');
  const overlay = document.getElementById('leftDrawerOverlay');
  const closeBtn = document.getElementById('closeLeftDrawer');

  if (!toggle || !leftDrawer || !overlay) return;

  function openDrawer() {
    leftDrawer.classList.add('open');
    leftDrawer.setAttribute('data-open','true');
    leftDrawer.setAttribute('aria-hidden','false');

    overlay.classList.add('visible');
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden','false');

    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded','true');

    // Lock background scroll on ALL devices
    document.body.style.overflow = 'hidden';
    
    // Prevent iOS Safari bounce scrolling
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
  }

  function closeDrawer() {
    leftDrawer.classList.remove('open');
    leftDrawer.removeAttribute('data-open');
    leftDrawer.setAttribute('aria-hidden','true');

    overlay.classList.remove('visible');
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden','true');

    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded','false');

    // Restore scroll on ALL devices
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width = '';
  }

  // Toggle via hamburger
  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (leftDrawer.classList.contains('open')) closeDrawer();
    else openDrawer();
  });

  // Close via explicit close button
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  // Close when clicking overlay
  overlay.addEventListener('click', closeDrawer);

  // Close when clicking anywhere outside the drawer
  document.addEventListener('click', (e) => {
    if (!leftDrawer.classList.contains('open')) return;

    const clickedInsideDrawer = leftDrawer.contains(e.target);
    const clickedToggle = toggle.contains(e.target);

    if (!clickedInsideDrawer && !clickedToggle) {
      closeDrawer();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && leftDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // Auto-close when a drawer link is clicked (good UX)
  leftDrawer.addEventListener('click', (e) => {
    const a = e.target.closest('a.nav-item');
    if (a) {
      // Small delay to show visual feedback
      setTimeout(() => closeDrawer(), 150);
    }
  });

  // Ensure drawer is closed on page load
  closeDrawer();
})();







    function setBtnVisible(btn, show) {
      if (!btn) return;
      if (show) btn.classList.add('visible');
      else btn.classList.remove('visible');
    }

    pairs.forEach(({ inputId, btnId, bubbleControlled }) => {
      const input = document.getElementById(inputId);
let btn = document.getElementById(btnId);
// if input missing -> skip
if (!input) return;

// If button isn't present in DOM, create it inside the same .form-row
if (!btn) {
  console.log('Button not found for', btnId, '- skipping dynamic creation');
  return; // Don't create duplicate, just skip this pair
 
}


      // initial visibility if there's value
      setBtnVisible(btn, input.value && input.value.length > 0);

      // on focus: always show the eye button (keeps it stable when user comes back)
    input.addEventListener('focus', () => {
  setBtnVisible(btn, true);
  
  // If this is the confirm input, DON'T open the password help bubble.
  // (Only main signPass/loginPass control bubble elsewhere.)
  if (inputId === 'signConfirm') return;
  // ensure help bubble updates for relevant fields (only signPass/loginPass)
  if (typeof refreshPwHelp === 'function') refreshPwHelp(input.value || '');
  // clear any bubble hide timeouts (if those exist in your code)
  try { if (pwBubbleHideTimeout) { clearTimeout(pwBubbleHideTimeout); pwBubbleHideTimeout = null; } } catch(e){}
  try { if (pwBubbleHiddenTimeout) { clearTimeout(pwBubbleHiddenTimeout); pwBubbleHiddenTimeout = null; } } catch(e){}
  // make bubble visible if relevant
  try { if (inputId !== 'signConfirm' && pwBubble) { pwBubble.classList.remove('hidden'); pwBubble.classList.add('pw-visible'); } } catch(e){}
});
      // on input: show/hide based on value
      input.addEventListener('input', () => {
        setBtnVisible(btn, input.value && input.value.length > 0);
        // Update meter for main fields
        if (inputId !== 'signConfirm' && typeof refreshPwHelp === 'function') refreshPwHelp(input.value || '');
      });

      // on blur: hide button only when input empty (so refocus will show it immediately)
      // on blur: keep button visible if field has content
// better blur behaviour: keep eye visible if input has value or user clicked the button
// ===== Improved blur + click handlers to avoid flicker & disappearing eye =====
// small helper to detect focused element safely
/*function _isActiveOrContained(el) {
  try {
    const a = document.activeElement;
    if (!a || !el) return false;
    if (a === el) return true;
    if (el.contains && el.contains(a)) return true;
    return false;
  } catch (e) { return false; }
}*/

// ===== STABLE PASSWORD EYE TOGGLE (NO GLITCH) =====

// prevent blur + toggle reliably
btn.addEventListener('mousedown', (e) => {
  e.preventDefault(); // ðŸ”¥ CRITICAL

  const reveal = input.type === 'password';
  input.type = reveal ? 'text' : 'password';

  const icon = btn.querySelector('i');
  if (icon) {
    icon.classList.toggle('fa-eye', !reveal);
    icon.classList.toggle('fa-eye-slash', reveal);
  }

  btn.setAttribute(
    'aria-label',
    reveal ? 'Hide password' : 'Show password'
  );

  // keep button visible
  setBtnVisible(btn, true);

  // keep focus on input
  requestAnimationFrame(() => {
    try { input.focus({ preventScroll: true }); } catch {}
  });
});

// simple blur: hide only if empty
input.addEventListener('blur', () => {
  setTimeout(() => {
    setBtnVisible(btn, !!input.value);
  }, 0);
});



    });
  } catch (err) {
    console.warn('attachPassToggles failed', err);
  }

  // --- SPEED UP HELP BUBBLE HIDING ---
  // If your blur handler uses pwBubbleHideTimeout (250ms) and pwBubbleHiddenTimeout, reduce the small delay
  // Search for: pwBubbleHideTimeout = setTimeout(() => { ... }, 250);
  // Change the 250 â†’ 50 to reduce "perceived slowness".
  // (If you already applied earlier edits, adjust that number to 50.)
  try {
    // This code doesn't change the existing timeout variable directly; edit the literal in chef.js to 50
  } catch(e) {}
}, 100);




      // Generate button handler
      if (pwSuggestBtn) {
        pwSuggestBtn.addEventListener('click', function () {
          const suggested = this.textContent || generateStrongPassword(14);
          signPass.value = suggested;
          if (signConfirm) signConfirm.value = suggested;
          refreshPwHelp(suggested);

          try {
            signPass.type = 'text';
            if (signConfirm) signConfirm.type = 'text';
            signPass.closest('.form-row')?.classList.add('revealed');
            signConfirm?.closest('.form-row')?.classList.add('revealed');
          } catch (e) {}

          if (pwBubble) {
            pwBubble.classList.remove('hidden');
            pwBubble.classList.add('pw-visible');
          }

          // IMPORTANT: Refocus to keep bubble visible
          signPass.focus();

          setTimeout(() => {
            try {
              signPass.type = 'password';
              if (signConfirm) signConfirm.type = 'password';
              signPass.closest('.form-row')?.classList.remove('revealed');
              signConfirm?.closest('.form-row')?.classList.remove('revealed');
            } catch (e) {}
          }, 7000);
        });
      }
    }




    if (signConfirm) signConfirm.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (formSign && typeof formSign.requestSubmit === 'function') {
            formSign.requestSubmit();
        } else {
            handleSignupSubmit({preventDefault: function(){}}); // fallback
        }
      }
    });

    if (btnLogout) btnLogout.addEventListener('click', logout);
    // ===============================
// ACCOUNT BUTTON TOGGLE (FIX)
// ===============================
const accountBtn = document.getElementById('accountCircle');
const accountOverlay = document.getElementById('accountOverlay');

if (accountBtn && accountOverlay) {
  accountBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const isHidden = accountOverlay.classList.contains('hidden');

    if (isHidden) {
      accountOverlay.classList.remove('hidden');
      accountOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    } else {
      accountOverlay.classList.add('hidden');
      accountOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });

  // Click outside to close
  accountOverlay.addEventListener('click', (e) => {
    if (e.target === accountOverlay) {
      accountOverlay.classList.add('hidden');
      accountOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
}
// LEFT DRAWER TOGGLE (paste into chef.js inside init/bindEvents)
(function attachLeftDrawerToggle() {
  const toggle = document.getElementById('menuToggle');
  const leftDrawer = document.getElementById('leftDrawer');
  const leftOverlay = document.getElementById('leftDrawerOverlay');
  const closeBtn = document.getElementById('closeLeftDrawer');

  if (!toggle || !leftDrawer || !leftOverlay) return;

  function openDrawer() {
    leftDrawer.classList.add('open');
    leftDrawer.setAttribute('data-open','true');
    leftDrawer.setAttribute('aria-hidden','false');
    leftOverlay.classList.add('visible');
    leftOverlay.classList.remove('hidden');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    leftDrawer.classList.remove('open');
    leftDrawer.removeAttribute('data-open');
    leftDrawer.setAttribute('aria-hidden','true');
    leftOverlay.classList.remove('visible');
    leftOverlay.classList.add('hidden');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    const isOpen = leftDrawer.classList.contains('open');
    if (isOpen) closeDrawer(); else openDrawer();
  });

  leftOverlay.addEventListener('click', closeDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  // close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && leftDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // auto-close when clicking a nav link (good for mobile)
  leftDrawer.addEventListener('click', (e) => {
    const a = e.target.closest('a.nav-item');
    if (a) closeDrawer();
  });
})();

}
async function ensureSession() {
  try {
    const r = await fetch(API_BASE + "/refresh", {
      method: "POST",
      credentials: "include"
    });

    // ðŸ”´ THIS IS THE IMPORTANT LINE
    if (r.status === 401) return; // user not logged in â€” OK

    if (!r.ok) return;

    const j = await r.json();
    accessToken = j.accessToken;
    csrfToken = j.csrfToken;
    localStorage.setItem("chefselect_token", accessToken);
  } catch {
    // do NOTHING
  }
}




  /* =========================
     Init
     ========================= */
 (function(){
  const runInit = async function init() {
    try {
      bindEvents();
      setActiveTab("signup");
      updatePwMeter(signPass ? signPass.value : "");

      // ðŸ“ Location FIRST â€” fully isolated
    initSignupLocation();
      
      // Help text when user focuses address field
      if (signAddress) {
        signAddress.addEventListener('focus', () => {
          const hint = document.querySelector('.addr-hint');
          if (hint) {
            hint.style.color = 'rgba(255,255,255,0.95)';
            hint.style.fontWeight = '600';
            setTimeout(() => {
              hint.style.color = 'rgba(255,255,255,0.8)';
              hint.style.fontWeight = '400';
            }, 2000);
          }
        });
      }
    initAddressDescription();
      initPhoneOperator();
      initSkipLocationCheckbox(); // ADD THIS LINE

      // ðŸ”‘ Auth runs AFTER, and must not reset signup UI
      const refreshPromise = ensureSession().catch(() => {});

      const token = localStorage.getItem("chefselect_token");
      if (token) {
        accessToken = token;

        let me = await getMe();
        if (!me || me.error) {
          await refreshPromise;
          me = await getMe();
        }

        if (me && me.username) {
          showWelcome(me.username, false);
        } else {
          accessToken = null;
          localStorage.removeItem("chefselect_token");
        }
      }

    } catch (err) {
      console.error("Init error", err);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runInit);
  } else {
    runInit();
  }
})();
// Fallback: ensure phone operator binds after full load if anything missed
window.addEventListener('load', () => {
  try {
    setTimeout(() => {
      if (typeof initPhoneOperator === 'function') initPhoneOperator();
    }, 200);
  } catch (e) { /* ignore */ }
});
/* =========================
   Phone operator selector
   ========================= */
function initPhoneOperator() {
  const root = document.getElementById('operatorSelect');
  if (!root || root.dataset.bound === '1') return;
  root.dataset.bound = '1';

  const btn = document.getElementById('operatorBtn');
  const list = document.getElementById('operatorList');
  const label = document.getElementById('operatorLabel');
  const hidden = document.getElementById('phoneOperator');
  const phoneGroup = document.querySelector('.phone-input-group');

  if (!btn || !list || !label || !hidden) {
    console.warn('operator init: missing elements');
    return;
  }

  // debug: confirm initialization
  try { console.debug('initPhoneOperator bound:', { btn: !!btn, list: !!list, label: !!label, hidden: !!hidden }); } catch(e){}

  // collect options lazily (keeps node references fresh)
  const getOptions = () => Array.from(list.querySelectorAll('li'));

  // initialize selection from hidden input so ticks reflect actual value
  (function initSelectionFromHidden(){
    try {
      const opts = getOptions();
      let matched = null;
      opts.forEach(o => {
        const val = o.getAttribute('data-value');
        if (String(val) === String(hidden.value)) {
          o.setAttribute('aria-selected','true');
          matched = o;
        } else {
          o.setAttribute('aria-selected','false');
        }
      });
      if (matched) {
        const text = matched.textContent.trim().replace(/\s+âœ“$/, '').trim();
        label.textContent = text;
      }
    } catch (e) { /* ignore */ }
  })();
// inside initPhoneOperator, replace openList() with this or adapt it
let portalAppended = false;
let portalPlaceholder = null;

function openList() {
  root.setAttribute('aria-expanded', 'true');
  btn.setAttribute('aria-expanded', 'true');
  // focus first option
  const opts = getOptions();
  (list.querySelector('[aria-selected="true"]') || opts[0])?.focus();
}

function closeList() {
  root.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-expanded', 'false');
}


  // toggle on button click
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (list.classList.contains('hidden')) openList();
    else closeList();
  });

  // delegate clicks inside list (robust if markup changes)
 // delegate clicks inside list - FIXED to show all options
list.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent bubbling to document click handler
  
  const li = e.target.closest('li');
  if (!li) return;

  const val = li.getAttribute('data-value');
  const text = li.textContent.trim().replace(/\s+✓$/, '').trim();

  // Update state first
  getOptions().forEach(o => o.setAttribute('aria-selected','false'));
  li.setAttribute('aria-selected','true');
  label.textContent = text;
  hidden.value = val;

  console.log('Selected operator:', val); // Debug log

  // Close after selection with longer delay for visual feedback
  setTimeout(() => {
    closeList();
  }, 150);
});


  // keyboard support for list + Escape close
  list.addEventListener('keydown', (e) => {
    const options = getOptions();
    const active = document.activeElement;
    const idx = options.indexOf(active);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      options[(idx + 1) % options.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      options[(idx - 1 + options.length) % options.length].focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      active && active.click();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeList();
      btn.focus();
    }
  });

  // Close on outside click but ignore clicks into the phone input area
  // Close on outside click - WITH DELAY to allow selection
document.addEventListener('click', (e) => {
  if (root.contains(e.target)) return;
  if (phoneGroup && phoneGroup.contains(e.target)) return;
  if (list.contains(e.target)) return; // ✅ CRITICAL: Don't close if clicking inside list
  
  // Small delay to allow click to register
  setTimeout(() => {
    if (!list.classList.contains('hidden')) {
      closeList();
    }
  }, 50);
});

  // Accessibility: close on blur if the new focus is outside root
  window.addEventListener('focusin', (e) => {
    if (!root.contains(e.target)) closeList();
  });
}







  /* =========================
     Small debug API (no localStorage)
     ========================= */
  if (!window.ChefSelect) {
    window.ChefSelect = {
      createAccount: async (id,pw) => await createAccount(id,pw),
      login: async (id,pw) => await attemptLogin(id,pw),
      logout: () => { setActiveTab('signup'); hide(welcomePanel); }
    };
  }
window.getMe = getMe;
})(); 

const header = document.getElementById('mainHeader');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      lastScroll = currentScroll;
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
      //  navMenu.classList.toggle('active');
        
        // Update aria-expanded for accessibility
        const isExpanded = menuToggle.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isExpanded ? 'hidden' : '';
      });

      // Close menu when clicking nav items
      const navItems = document.querySelectorAll('.nav-item');
      navItems.forEach(item => {
        item.addEventListener('click', (e) => {
          // if it's an internal anchor and mobile menu open, allow default navigation behavior
          // but we still close the mobile menu for UX
          navItems.forEach(nav => nav.classList.remove('active'));
          item.classList.add('active');
          
          menuToggle.classList.remove('active');
          navMenu.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!header.contains(e.target) && navMenu.classList.contains('active')) {
          menuToggle.classList.remove('active');
          navMenu.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });

      // Handle window resize
      window.addEventListener('resize', () => {
        if (window.innerWidth > 1400 && navMenu.classList.contains('active')) {
          menuToggle.classList.remove('active');
          navMenu.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    }
    // (Removed duplicate IIFE initializer: using `initPhoneOperator` above)
    function offsetForHeader() {
    const header = document.querySelector('.main-header');
    const main = document.querySelector('main');
    if (header && main) {
      main.style.paddingTop = header.offsetHeight + 20 + 'px';
    }
  }
// ===== HIDE FORGOT PASSWORD FORM WHEN LOGIN FIELDS ARE USED =====
function hideForgotFormIfExists() {
  const forgotForm = document.getElementById('forgotBlock');
  if (forgotForm) {
    forgotForm.remove();
  }
}

const loginIdInput = document.getElementById('loginId');
const loginPassInput = document.getElementById('loginPass');

if (loginIdInput) {
  loginIdInput.addEventListener('focus', hideForgotFormIfExists);
  loginIdInput.addEventListener('click', hideForgotFormIfExists);
}

if (loginPassInput) {
  loginPassInput.addEventListener('focus', hideForgotFormIfExists);
  loginPassInput.addEventListener('click', hideForgotFormIfExists);
}
document.addEventListener('DOMContentLoaded', () => {
  const drawer = document.getElementById('leftDrawer');
  const overlay = document.getElementById('leftDrawerOverlay');

  if (drawer) {
    drawer.classList.remove('open');
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  }

  if (overlay) {
    overlay.classList.remove('visible');
    overlay.classList.add('hidden');
  }

  document.body.style.overflow = '';
});
if (window.innerWidth <= 576) {
  const overlay = document.getElementById('leftDrawerOverlay');
  document.body.classList.remove('drawer-open');
  document.body.style.overflow = '';
  if (overlay) {
    overlay.classList.remove('visible');
    overlay.classList.add('hidden');
  }
}
// Add to the bottom of chef.js or in your init function:

// Ensure drawer starts closed on mobile
document.addEventListener('DOMContentLoaded', () => {
  const drawer = document.getElementById('leftDrawer');
  const overlay = document.getElementById('leftDrawerOverlay');
  const toggle = document.getElementById('menuToggle');

  if (drawer) {
    drawer.classList.remove('open');
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  }

  if (overlay) {
    overlay.classList.remove('visible');
    overlay.classList.add('hidden');
  }

  if (toggle) {
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
  }

  document.body.style.overflow = '';
  document.body.style.position = '';
  document.body.style.width = '';
});
  window.addEventListener('load', offsetForHeader);
  window.addEventListener('resize', offsetForHeader);