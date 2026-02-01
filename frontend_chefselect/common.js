
// Common JavaScript Functions for Chef Select Website

/* ======== MENU (mobile) HANDLING ======== */
const menuToggle = document.getElementById('menuToggle');
const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenu = document.getElementById('closeMenu');

function openMobileMenu() {
  sideMenu.classList.add('active');
  menuOverlay.classList.add('active');
  sideMenu.setAttribute('aria-hidden','false');
  menuOverlay.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  sideMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
  sideMenu.setAttribute('aria-hidden','true');
  menuOverlay.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

menuToggle?.addEventListener('click', openMobileMenu);
closeMenu?.addEventListener('click', closeMobileMenu);
menuOverlay?.addEventListener('click', (e) => {
  // Only close if clicking the overlay itself, not its children
  if (e.target === menuOverlay) {
    closeMobileMenu();
    closeAccountDrawer();
    closeWishlistPanel();
    
    // Extra safety: close delete modal if open
    const deleteOverlay = document.getElementById('deleteOverlay');
    if (deleteOverlay && deleteOverlay.classList.contains('active')) {
      deleteOverlay.classList.remove('active');
      deleteOverlay.setAttribute('aria-hidden', 'true');
    }
  }
});
function adaptMenuVisibility() {
  if (window.innerWidth >= 1025) {
    closeMobileMenu();
    if (menuToggle) menuToggle.style.display = 'none';
  } else {
    if (menuToggle) menuToggle.style.display = '';
  }
}
window.addEventListener('resize', adaptMenuVisibility);
adaptMenuVisibility();

(function ensureNavVisibilityOnLoad(){
  if (window.innerWidth >= 1025) {
    if (menuToggle) menuToggle.style.display = 'none';
  }
})();

/* ======== ACCOUNT DRAWER HANDLING ======== */
const accountOpenBtns = [
  document.getElementById('accountBtn'),
  document.getElementById('accountToggle')
].filter(Boolean);

const accountDrawer = document.getElementById('accountDrawer');
const closeAccount = document.getElementById('closeAccount');

function openAccountDrawer() {
  if (!accountDrawer) return;
  
  accountDrawer.classList.add('open');
  accountDrawer.setAttribute('aria-hidden', 'false');
  
  // CRITICAL: Always show overlay
  if (menuOverlay) {
    menuOverlay.classList.add('active');
    menuOverlay.setAttribute('aria-hidden', 'false');
  }
  
  document.body.style.overflow = 'hidden';
  
  console.log('Account drawer opened'); // Debug log
}

function closeAccountDrawer() {
  if (!accountDrawer) return;
  
  accountDrawer.classList.remove('open');
  accountDrawer.setAttribute('aria-hidden', 'true');
  
  // Check if anything else is open
  const wishlistPanel = document.getElementById('wishlistPanel');
  const othersOpen = (sideMenu && sideMenu.classList.contains('active')) || 
                     (wishlistPanel && wishlistPanel.classList.contains('open'));
  
  // Only hide overlay if nothing else is using it
  if (!othersOpen && menuOverlay) {
    menuOverlay.classList.remove('active');
    menuOverlay.setAttribute('aria-hidden', 'true');
  }
  
  // Always restore scroll if nothing is open
  if (!othersOpen) {
    document.body.style.overflow = '';
  }
  
  console.log('Account drawer closed'); // Debug log
}
accountOpenBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openAccountDrawer();
  });
});

closeAccount?.addEventListener('click', closeAccountDrawer);

/* ======== WISHLIST PANEL HANDLING ======== */
const wishlistToggle = document.getElementById('wishlistToggle');
const wishlistPanel = document.getElementById('wishlistPanel');
const closeWishlist = document.getElementById('closeWishlist');

function openWishlistPanel() {
  if (wishlistPanel) {
    wishlistPanel.classList.add('open');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeWishlistPanel() {
  if (wishlistPanel) {
    wishlistPanel.classList.remove('open');
    if (!sideMenu.classList.contains('active') && !accountDrawer.classList.contains('open')) {
      menuOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
}
wishlistToggle?.addEventListener('click', (e) => {
  const isWishlistPage = window.location.pathname.toLowerCase().includes('wishlist');

  if (isWishlistPage) {
    // Let the wishlist page handle scrolling
    return;
  }

  e.preventDefault();
  openWishlistPanel();
});



closeWishlist?.addEventListener('click', closeWishlistPanel);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (sideMenu && sideMenu.classList.contains('active')) {
      closeMobileMenu();
    }
    if (accountDrawer && accountDrawer.classList.contains('open')) {
      closeAccountDrawer();
    }
    if (wishlistPanel && wishlistPanel.classList.contains('open')) {
      closeWishlistPanel();
    }
    const deleteOverlay = document.getElementById('deleteOverlay');
    if (deleteOverlay && deleteOverlay.classList.contains('active')) {
      deleteOverlay.classList.remove('active');
      deleteOverlay.setAttribute('aria-hidden','true');
    }
  }
});

/* ======== DELETE ACCOUNT HANDLING ======== */
const deleteAccountBtn = document.getElementById('deleteAccountBtn');
const deleteOverlay = document.getElementById('deleteOverlay');
const cancelDeleteBtn = document.getElementById('cancelDelete');
const confirmDeleteBtn = document.getElementById('confirmDelete');

deleteAccountBtn?.addEventListener('click', () => {
  deleteOverlay.classList.add('active');
  deleteOverlay.setAttribute('aria-hidden','false');
});

cancelDeleteBtn?.addEventListener('click', () => {
  deleteOverlay.classList.remove('active');
  deleteOverlay.setAttribute('aria-hidden','true');
});

confirmDeleteBtn?.addEventListener('click', () => {
  confirmDeleteBtn.disabled = true;
  confirmDeleteBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Deleting...';
  confirmDeleteBtn.style.opacity = '0.7';
  confirmDeleteBtn.style.cursor = 'not-allowed';

  setTimeout(() => {
    deleteOverlay.classList.remove('active');
    deleteOverlay.setAttribute('aria-hidden','true');
    closeAccountDrawer();
    if (menuOverlay) menuOverlay.classList.remove('active');
    confirmDeleteBtn.disabled = false;
    confirmDeleteBtn.innerHTML = '<i class="fas fa-trash"></i> Yes, Delete My Account';
    confirmDeleteBtn.style.opacity = '1';
    confirmDeleteBtn.style.cursor = 'pointer';
    alert('Account deleted (demo). Redirect as needed.');
  }, 1600);
});

deleteOverlay?.addEventListener('click', (e) => {
  if (e.target === deleteOverlay) {
    deleteOverlay.classList.remove('active');
    deleteOverlay.setAttribute('aria-hidden','true');
  }
});

/* ======== UTILITY FUNCTION: escapeHtml ======== */
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, function(m){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]
  });
}
// Simulate loading account data with shimmer effect
function fillAccountData(data) {
  document.querySelectorAll('.field-skeleton').forEach(skeleton => {
    const field = skeleton.dataset.field;
    const value = data[field] || 'N/A';
    
    const fieldValue = document.createElement('div');
    fieldValue.className = 'field-value';
    fieldValue.textContent = value;
    
    skeleton.replaceWith(fieldValue);
  });
}

// Simulate account data fetch (replace with real API call)
// Simulate account data fetch with blinking shimmer
setTimeout(() => {
  fillAccountData({
    username: 'Loading...',
    email: 'Loading...',
    phone: 'Loading...',
    location: 'Loading...'
  });
}, 100);
/* ======== DEFENSIVE: Account visibility adaptation ======== */
function adaptAccountVisibility() {
  if (window.innerWidth >= 1025) {
  }
}

/* ======== ANIMATED PLACEHOLDER WITH AUTO-CYCLE - FIXED ======== */
const searchScope = document.getElementById('searchScope');
const searchBar = document.getElementById('searchBar');

const placeholders = {
  all: 'Search for premium spices, herbs, and blends...',
  dates: 'Search for dates...',
  'dried-fruits': 'Search for dried fruits...',
  gonds: 'Search for gonds (edible gum)...',
  khamiras: 'Search for khamiras...',
  leaves: 'Search for leaves...',
  liquids: 'Search for liquids...',
  majuns: 'Search for majuns...',
  powders: 'Search for powders...',
  'raw-herbs': 'Search for raw herbs...',
  rice: 'Search for rice...',
  salts: 'Search for salts...',
  seeds: 'Search for seeds...'
};

let placeholderInterval = null;
let isUserInteracting = false;
let currentPlaceholderIndex = 0;
const placeholderKeys = Object.keys(placeholders);
let currentTypingInterval = null; // ✅ Track active typing animation

function typeText(element, text, speed = 50) {
  // ✅ CRITICAL: Clear any existing typing animation first
  if (currentTypingInterval) {
    clearInterval(currentTypingInterval);
    currentTypingInterval = null;
  }
  
  return new Promise((resolve) => {
    let index = 0;
    element.placeholder = ''; // Clear placeholder
    
    currentTypingInterval = setInterval(() => {
      if (index < text.length && !isUserInteracting) {
        element.placeholder += text.charAt(index);
        index++;
      } else {
        clearInterval(currentTypingInterval);
        currentTypingInterval = null;
        resolve();
      }
    }, speed);
  });
}
// Then update the cyclePlaceholders() function in common.js:
async function cyclePlaceholders() {
  if (isUserInteracting) return;
  
  const key = placeholderKeys[currentPlaceholderIndex];
  const text = placeholders[key];
  
  // Update dropdown to match (only during auto-cycle)
  if (searchScope && !isUserInteracting) {
    searchScope.value = key;
    updateCustomDropdownDisplay(key);
  }
  
  // ✅ ALWAYS restore placeholder with typing effect
  await typeText(searchBar, text, 50);
  
  currentPlaceholderIndex = (currentPlaceholderIndex + 1) % placeholderKeys.length;
}
// Add this function in common.js after cyclePlaceholders()
function updateCustomDropdownDisplay(valueKey) {
  const customWrapper = document.querySelector('.custom-select-wrapper');
  if (!customWrapper) return;
  
  const label = customWrapper.querySelector('.custom-select-label');
  const listItems = customWrapper.querySelectorAll('.custom-select-list li');
  
  if (label) {
    // Find the option text for this value
    const options = searchScope?.options || [];
    for (let opt of options) {
      if (opt.value === valueKey) {
        label.textContent = opt.text;
        break;
      }
    }
  }
  
  // Update selected state in list
  listItems.forEach(li => {
    li.classList.toggle('selected', li.dataset.value === valueKey);
  });
}

// Then update the cyclePlaceholders() function in common.js:
async function cyclePlaceholders() {
  if (isUserInteracting) return;
  
  const key = placeholderKeys[currentPlaceholderIndex];
  const text = placeholders[key];
  
  // Update dropdown to match (only during auto-cycle)
  if (searchScope && !isUserInteracting) {
    searchScope.value = key;
    updateCustomDropdownDisplay(key); // ✅ ADD THIS LINE
  }
  
  await typeText(searchBar, text, 50);
  
  currentPlaceholderIndex = (currentPlaceholderIndex + 1) % placeholderKeys.length;
}

function startPlaceholderCycle() {
  if (placeholderInterval) return;
  
  placeholderInterval = setInterval(() => {
    if (!isUserInteracting) {
      cyclePlaceholders();
    }
  }, 3000);
}

function stopPlaceholderCycle() {
  // ✅ Stop both interval and typing animation
  if (placeholderInterval) {
    clearInterval(placeholderInterval);
    placeholderInterval = null;
  }
  if (currentTypingInterval) {
    clearInterval(currentTypingInterval);
    currentTypingInterval = null;
  }
}

// Detect user interaction
searchBar?.addEventListener('focus', () => {
  isUserInteracting = true;
  stopPlaceholderCycle();
});

searchBar?.addEventListener('input', () => {
  isUserInteracting = true;
  stopPlaceholderCycle();
});

searchBar?.addEventListener('blur', () => {
  // ✅ Only restart if input is completely empty
  if (searchBar.value.trim() === '') {
    // Small delay to ensure user is done
    setTimeout(() => {
      if (searchBar.value.trim() === '') {
        isUserInteracting = false;
        startPlaceholderCycle();
        cyclePlaceholders(); // Start immediately
      }
    }, 500);
  }
});

// Manual dropdown change - FIXED
searchScope?.addEventListener('change', function() {
  stopPlaceholderCycle(); // ✅ Stop everything first
  
  const selectedOption = this.value;
  const newPlaceholder = placeholders[selectedOption] || placeholders.all;
  
  // ✅ If user manually changes dropdown, show that placeholder
  searchBar.placeholder = '';
  setTimeout(() => {
    typeText(searchBar, newPlaceholder, 50);
  }, 100);
  
  // ✅ If search bar is empty, resume auto-cycle after showing this one
  if (searchBar.value.trim() === '') {
    setTimeout(() => {
      if (!isUserInteracting && searchBar.value.trim() === '') {
        startPlaceholderCycle();
      }
    }, 3000);
  }
});

// Start cycling on page load
setTimeout(() => {
  startPlaceholderCycle();
  cyclePlaceholders();
}, 1000);
adaptAccountVisibility();
// Add this function to shorten placeholder on small screens
function adjustPlaceholderText() {
  const searchBar = document.getElementById('searchBar');
  if (!searchBar) return;
  
  const width = window.innerWidth;
  
  // Save original placeholder on first load
  if (!searchBar.dataset.originalPlaceholder) {
    searchBar.dataset.originalPlaceholder = searchBar.placeholder;
  }
  
  let newPlaceholder = searchBar.dataset.originalPlaceholder;
  
  // Shorten placeholder based on screen width
  if (width <= 330) {
    newPlaceholder = "Search...";
  } else if (width <= 400) {
    if (newPlaceholder.includes("premium spices")) {
      newPlaceholder = "Search spices...";
    }
  } else if (width <= 530) {
    if (newPlaceholder.includes("premium spices")) {
      newPlaceholder = "Search for spices...";
    }
  }
  
  searchBar.placeholder = newPlaceholder;
}

// Run on load and resize
window.addEventListener('load', adjustPlaceholderText);
window.addEventListener('resize', adjustPlaceholderText);


// Also call it when placeholder cycling happens
// Modify your typeText or cyclePlaceholders function to use the adjusted placeholder
/* ======== CUSTOM DROPDOWN ======== */
function initDropdown() {
  const searchScopeEl = document.getElementById('searchScope');
  const searchBar = document.getElementById('searchBar');
  if (!searchScopeEl || !searchBar) return;

  const container = searchScopeEl.parentElement;
  if (!container) return;

  // Hide native select
  searchScopeEl.style.position = 'absolute';
  searchScopeEl.style.left = '-9999px';
  searchScopeEl.style.opacity = '0';

  // Create wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'custom-select-wrapper';
  wrapper.style.flexShrink = '0';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'custom-select-display';
  btn.innerHTML = `<span class="custom-select-label">${searchScopeEl.options[0].text}</span><span class="custom-select-caret">▾</span>`;

  const list = document.createElement('ul');
  list.className = 'custom-select-list';
  list.style.display = 'none';

  // Populate list
  Array.from(searchScopeEl.options).forEach(opt => {
    const li = document.createElement('li');
    li.dataset.value = opt.value;
    li.textContent = opt.textContent;
    if (opt.selected) li.classList.add('selected');
    li.addEventListener('click', () => {
  searchScopeEl.value = li.dataset.value;
  btn.querySelector('.custom-select-label').textContent = li.textContent;
  Array.from(list.children).forEach(child => child.classList.remove('selected'));
  li.classList.add('selected');
  list.style.display = 'none';
  
  // ✅ FIXED: Properly handle placeholder restoration
  const valueKey = li.dataset.value;
  const newPlaceholder = placeholders[valueKey] || placeholders.all;
  const searchBarEl = document.getElementById('searchBar');
  
  if (searchBarEl) {
    // Stop any ongoing animations
    stopPlaceholderCycle();
    isUserInteracting = true;
    
    // Show the selected category's placeholder immediately with typing
    searchBarEl.placeholder = '';
    typeText(searchBarEl, newPlaceholder, 50);
    
    // Resume auto-cycle after 3 seconds if search bar is still empty
    setTimeout(() => {
      const searchBarCheck = document.getElementById('searchBar');
      if (searchBarCheck && searchBarCheck.value.trim() === '') {
        isUserInteracting = false;
        startPlaceholderCycle();
      }
    }, 3000);
  }
});
    list.appendChild(li);
  });

  // Toggle list
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    list.style.display = list.style.display === 'none' ? 'block' : 'none';
  });

  document.addEventListener('click', () => {
    list.style.display = 'none';
  });

  wrapper.appendChild(btn);
  wrapper.appendChild(list);
  
  // Insert BEFORE search bar
  container.insertBefore(wrapper, searchBar);

  // Clear button functionality
  const searchClear = document.getElementById('searchClear');
  if (searchClear) {
    searchBar.addEventListener('input', function() {
      if (this.value.length > 0) {
        searchClear.classList.add('visible');
      } else {
        searchClear.classList.remove('visible');
      }
    });

    searchClear.addEventListener('click', function() {
      searchBar.value = '';
      searchClear.classList.remove('visible');
      searchBar.focus();
    });
  }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initDropdown);