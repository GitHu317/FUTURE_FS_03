/**
 * ==========================================================================
 * ADDIS SPORTS - CORE APPLICATION LOGIC (v2.0.0)
 * Modern Vanilla JS Architecture: State Management, DOM Manipulation,
 * LocalStorage sync, and responsive event handling.
 * ==========================================================================
 */

"use strict";

// --- 1. MOCK DATABASE (Localized to Ethiopia's Sports Culture) ---
const inventory = [
  {
    id: "p1",
    title: "Walyia Antelopes Official Pro Jersey",
    category: "football",
    price: 3200,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800",
    badge: "new",
    desc: "Authentic moisture-wicking material. Official replica of the Ethiopian national team jersey. Breathable and durable for intense matches."
  },
  {
    id: "p2",
    title: "Addis Elite Marathon Running Shoes",
    category: "running",
    price: 8500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
    badge: "",
    desc: "Engineered for high altitude and long distances. Carbon-plate technology designed for the Great Ethiopian Run."
  },
  {
    id: "p3",
    title: "Professional Leather Match Ball",
    category: "football",
    price: 4500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1614632537190-23e4146777db?q=80&w=800",
    badge: "sale",
    desc: "FIFA-approved seamless match ball. Perfect for natural grass and artificial turf pitches across Addis."
  },
  {
    id: "p4",
    title: "Commercial Adjustable Dumbbells (Pair)",
    category: "gym",
    price: 15000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800",
    badge: "",
    desc: "Space-saving design. Adjusts from 5kg to 40kg instantly. Built for heavy commercial gym usage."
  },
  {
    id: "p5",
    title: "High-Grip Goalkeeper Gloves",
    category: "football",
    price: 2800,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=800",
    badge: "",
    desc: "Latex foam palm provides superior grip and shock absorption during penalty shootouts."
  },
  {
    id: "p6",
    title: "Entoto Trail Running Jacket",
    category: "running",
    price: 5200,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800",
    badge: "new",
    desc: "Windproof and water-resistant. Perfect for early morning training sessions on Mount Entoto."
  },
  {
    id: "p7",
    title: "Olympic Barbell (20kg)",
    category: "gym",
    price: 12000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800",
    badge: "",
    desc: "High-tensile steel with smooth rotating sleeves. Rated for up to 700kg."
  },
  {
    id: "p8",
    title: "Agility Training Cones & Ladder",
    category: "football",
    price: 1800,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1526566762798-8fac9c07aa98?q=80&w=800",
    badge: "",
    desc: "Essential kit for improving footwork and coordination for clubs and academies."
  }
];

// --- 2. APPLICATION STATE ---
const state = {
  cart: [],
  theme: localStorage.getItem("addis_theme") || "dark",
  currentFilter: "all"
};

// --- 3. DOM ELEMENT CACHING ---
const DOM = {
  loader: document.getElementById("loader"),
  header: document.getElementById("mainHeader"),
  themeToggle: document.getElementById("themeToggle"),
  
  // Mobile Menu
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mobileSidebar: document.getElementById("mobileSidebar"),
  closeSidebarBtn: document.getElementById("closeSidebarBtn"),
  mobileOverlay: document.getElementById("mobileOverlay"),
  
  // Cart
  cartToggleBtn: document.getElementById("cartToggleBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartOverlay: document.getElementById("cartOverlay"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartTotalAmount: document.getElementById("cartTotalAmount"),
  cartBadge: document.getElementById("cartBadge"),
  
  // Shop & Modals
  productGrid: document.getElementById("productGrid"),
  filterControls: document.getElementById("filterControls"),
  quickViewModal: document.getElementById("quickViewModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalOverlay: document.getElementById("modalOverlay"),
  modalContent: document.getElementById("modalContent"),
  toastContainer: document.getElementById("toastContainer")
};

// --- 4. INITIALIZATION ---
window.addEventListener("load", () => {
  // Hide Loader after fake initialization delay
  setTimeout(() => {
    DOM.loader.style.opacity = "0";
    setTimeout(() => DOM.loader.style.display = "none", 500);
  }, 1200);

  // Initialize App
  initTheme();
  loadCartFromStorage();
  renderProducts(inventory);
  setupEventListeners();
  initScrollObserver();
  initCountdown();
});

// --- 5. THEME MANAGEMENT ---
function initTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  updateThemeIcon();
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem("addis_theme", state.theme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const iconUse = DOM.themeToggle.querySelector("use");
  iconUse.setAttribute("href", state.theme === "dark" ? "#icon-sun" : "#icon-moon");
}

// --- 6. EVENT LISTENERS ---
function setupEventListeners() {
  // Theme
  DOM.themeToggle.addEventListener("click", toggleTheme);
  
  // Scroll header effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) DOM.header.classList.add("scrolled");
    else DOM.header.classList.remove("scrolled");
  });

  // Mobile Menu
  DOM.mobileMenuBtn.addEventListener("click", () => openDrawer(DOM.mobileSidebar, DOM.mobileOverlay));
  DOM.closeSidebarBtn.addEventListener("click", () => closeDrawer(DOM.mobileSidebar, DOM.mobileOverlay));
  DOM.mobileOverlay.addEventListener("click", () => closeDrawer(DOM.mobileSidebar, DOM.mobileOverlay));

  // Cart Drawer
  DOM.cartToggleBtn.addEventListener("click", () => openDrawer(DOM.cartDrawer, DOM.cartOverlay));
  DOM.closeCartBtn.addEventListener("click", () => closeDrawer(DOM.cartDrawer, DOM.cartOverlay));
  DOM.cartOverlay.addEventListener("click", () => closeDrawer(DOM.cartDrawer, DOM.cartOverlay));

  // Modal Close
  DOM.closeModalBtn.addEventListener("click", closeModal);
  DOM.modalOverlay.addEventListener("click", closeModal);

  // Filters
  if (DOM.filterControls) {
    DOM.filterControls.addEventListener("click", (e) => {
      if (e.target.classList.contains("filter-btn")) {
        // Update active class
        DOM.filterControls.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        
        // Filter logic
        state.currentFilter = e.target.getAttribute("data-filter");
        const filtered = state.currentFilter === "all" 
          ? inventory 
          : inventory.filter(p => p.category === state.currentFilter);
        
        // Add skeleton delay effect
        DOM.productGrid.innerHTML = `
          <div class="skeleton-card"></div><div class="skeleton-card"></div>
          <div class="skeleton-card"></div><div class="skeleton-card"></div>
        `;
        setTimeout(() => renderProducts(filtered), 400);
      }
    });
  }

  // Event Delegation for dynamic product buttons
  DOM.productGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    
    const id = btn.getAttribute("data-id");
    if (btn.classList.contains("add-cart-btn")) {
      addToCart(id);
    } else if (btn.classList.contains("quick-view-btn")) {
      openQuickView(id);
    }
  });

  // Event Delegation for Cart items
  DOM.cartItemsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    
    const id = btn.getAttribute("data-id");
    if (btn.classList.contains("qty-plus")) updateCartQty(id, 1);
    else if (btn.classList.contains("qty-minus")) updateCartQty(id, -1);
    else if (btn.classList.contains("remove-item")) removeFromCart(id);
  });

  // Forms
  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Message sent successfully! We will contact you soon.");
    e.target.reset();
  });
  
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Thank you for subscribing to Addis Sports!");
    e.target.reset();
  });
}

// --- 7. UI UTILITIES (Drawers & Modals) ---
function openDrawer(drawer, overlay) {
  drawer.classList.add("active");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeDrawer(drawer, overlay) {
  drawer.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

function openQuickView(id) {
  const product = inventory.find(p => p.id === id);
  if (!product) return;

  DOM.modalContent.innerHTML = `
    <div class="qv-grid">
      <div class="qv-img">
        <img src="${product.image}" alt="${product.title}">
      </div>
      <div class="qv-info">
        <h2>${product.title}</h2>
        <div class="prod-rating">
          ${renderStars(product.rating)} <span>(${product.rating})</span>
        </div>
        <div class="qv-price">${product.price.toLocaleString()} ETB</div>
        <p class="qv-desc">${product.desc}</p>
        <button class="btn btn-primary btn-lg btn-full" onclick="addToCart('${product.id}')">
          Add to Cart
        </button>
      </div>
    </div>
  `;
  
  DOM.quickViewModal.classList.add("active");
  DOM.modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  DOM.quickViewModal.classList.remove("active");
  DOM.modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <svg style="width:20px;height:20px;color:var(--accent)"><use href="#icon-star"></use></svg>
    <span>${message}</span>
  `;
  DOM.toastContainer.appendChild(toast);
  
  // Trigger reflow for animation
  setTimeout(() => toast.classList.add("show"), 10);
  
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// --- 8. PRODUCT RENDERING ---
function renderProducts(products) {
  if (!DOM.productGrid) return;
  
  if (products.length === 0) {
    DOM.productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center;">No products found in this category.</p>`;
    return;
  }

  DOM.productGrid.innerHTML = products.map(p => `
    <article class="prod-card reveal-up active">
      <div class="prod-img-wrap">
        ${p.badge ? `<span class="prod-badge badge-${p.badge}">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="prod-actions">
          <button class="icon-btn quick-view-btn" data-id="${p.id}" title="Quick View">
            <svg><use href="#icon-search"></use></svg>
          </button>
          <button class="icon-btn add-cart-btn" data-id="${p.id}" title="Add to Cart">
            <svg><use href="#icon-cart"></use></svg>
          </button>
          <button class="icon-btn" title="Wishlist">
            <svg><use href="#icon-heart"></use></svg>
          </button>
        </div>
      </div>
      <div class="prod-info">
        <span class="prod-cat">${p.category}</span>
        <h3 class="prod-title">${p.title}</h3>
        <div class="prod-rating">${renderStars(p.rating)}</div>
        <div class="prod-price">${p.price.toLocaleString()} ETB</div>
      </div>
    </article>
  `).join('');
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  let starsHtml = '';
  for(let i=0; i<5; i++) {
    if(i < fullStars) {
      starsHtml += '<svg style="width:14px;height:14px;"><use href="#icon-star"></use></svg>';
    } else {
      starsHtml += '<svg style="width:14px;height:14px;opacity:0.3;"><use href="#icon-star"></use></svg>';
    }
  }
  return starsHtml;
}

// --- 9. CART LOGIC ---
function loadCartFromStorage() {
  const saved = localStorage.getItem("addis_cart");
  if (saved) {
    state.cart = JSON.parse(saved);
  }
  updateCartUI();
}

function saveCartToStorage() {
  localStorage.setItem("addis_cart", JSON.stringify(state.cart));
}

function addToCart(id) {
  const product = inventory.find(p => p.id === id);
  if (!product) return;

  const existingItem = state.cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`${product.title} added to cart!`);
  
  // Animate cart icon
  DOM.cartToggleBtn.style.transform = "scale(1.2)";
  setTimeout(() => DOM.cartToggleBtn.style.transform = "scale(1)", 200);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  saveCartToStorage();
  updateCartUI();
}

function updateCartQty(id, change) {
  const item = state.cart.find(item => item.id === id);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    saveCartToStorage();
    updateCartUI();
  }
}

function updateCartUI() {
  // Update Badge
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  DOM.cartBadge.textContent = totalItems;
  
  // Update Drawer Content
  if (state.cart.length === 0) {
    DOM.cartItemsContainer.innerHTML = `<div class="empty-cart-msg text-center mt-4">Your cart is currently empty.</div>`;
    DOM.cartTotalAmount.textContent = "0.00 ETB";
    return;
  }

  let totalCost = 0;
  DOM.cartItemsContainer.innerHTML = state.cart.map(item => {
    totalCost += (item.price * item.qty);
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-price">${item.price.toLocaleString()} ETB</div>
          <div class="cart-qty-ctrl">
            <button class="cart-qty-btn qty-minus" data-id="${item.id}">-</button>
            <span>${item.qty}</span>
            <button class="cart-qty-btn qty-plus" data-id="${item.id}">+</button>
            <button class="icon-btn remove-item" data-id="${item.id}" style="margin-left:auto; width:24px; height:24px; border:none;">
              <svg><use href="#icon-close"></use></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  DOM.cartTotalAmount.textContent = `${totalCost.toLocaleString()} ETB`;
}

// --- 10. SCROLL REVEAL (Intersection Observer) ---
function initScrollObserver() {
  const revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px" 
  });

  revealElements.forEach(el => observer.observe(el));
}

// --- 11. COUNTDOWN TIMER ---
function initCountdown() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minsEl = document.getElementById("minutes");
  const secsEl = document.getElementById("seconds");
  
  if(!daysEl) return;

  // Set fake target date to 3 days from now
  let targetDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000);

  setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) return; // Expired

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minsEl.textContent = minutes.toString().padStart(2, '0');
    secsEl.textContent = seconds.toString().padStart(2, '0');
  }, 1000);
}// Real-time Page Content Search
function initPageSearch() {
  const searchInput = document.getElementById('pageSearch');
  
  // These are the elements the user can search through
  const searchableElements = document.querySelectorAll('section, .product-card, .category-card, h2, p');

  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();

    searchableElements.forEach(el => {
      // We check if the element's text contains the searched letters
      const text = el.innerText.toLowerCase();
      
      if (text.includes(term)) {
        el.style.display = ""; // Show if match
        el.style.opacity = "1";
      } else {
        // Only hide larger blocks like sections/cards to keep layout clean
        if (el.tagName === 'SECTION' || el.classList.contains('product-card')) {
          el.style.display = "none"; 
        }
      }
    });

    // Reset view if search is empty
    if (term === "") {
      searchableElements.forEach(el => el.style.display = "");
    }
  });
}

// Don't forget to call it when the page loads
document.addEventListener("DOMContentLoaded", initPageSearch);