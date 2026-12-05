/* ==========================================================================
   OM SAI SRINGAR — Storefront, Cart (localStorage) & WhatsApp Draft Order Logic
   ========================================================================== */

(function () {
  "use strict";

  const CART_STORAGE_KEY = "omSaiSringarCart_v1";

  /* ------------------------------------------------------------------------
     APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    activeCategory: "All Products",
    activeBrand: "All Brands",
    searchQuery: "",
    cart: loadCartFromStorage(),
    modalProductId: null,
    modalQty: 1,
    draftReference: ""
  };

  /* ------------------------------------------------------------------------
     DOM REFERENCES
     ------------------------------------------------------------------------ */
  const els = {
    // Header & Navigation
    menuToggleBtn: document.getElementById("menuToggleBtn"),
    mobileNavDrawer: document.getElementById("mobileNavDrawer"),
    mobileSearchToggleBtn: document.getElementById("mobileSearchToggleBtn"),
    mobileSearchBar: document.getElementById("mobileSearchBar"),
    closeMobileSearchBtn: document.getElementById("closeMobileSearchBtn"),
    headerSearchInput: document.getElementById("headerSearchInput"),
    mobileSearchInput: document.getElementById("mobileSearchInput"),
    headerCartCount: document.getElementById("headerCartCount"),
    openCartBtn: document.getElementById("openCartBtn"),

    // Category Ribbon & Catalogue
    categoryRibbon: document.getElementById("categoryRibbon"),
    catalogueHeading: document.getElementById("catalogueHeading"),
    catalogueSearchInput: document.getElementById("catalogueSearchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    brandFilterWrap: document.getElementById("brandFilterWrap"),
    brandFilterTrack: document.getElementById("brandFilterTrack"),
    resultsSummary: document.getElementById("resultsSummary"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    productGrid: document.getElementById("productGrid"),
    emptyCatalogueState: document.getElementById("emptyCatalogueState"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    emptyWhatsAppBtn: document.getElementById("emptyWhatsAppBtn"),

    // Direct WhatsApp Inquiry Buttons
    headerWhatsAppBtn: document.getElementById("headerWhatsAppBtn"),
    mobileMenuWhatsAppBtn: document.getElementById("mobileMenuWhatsAppBtn"),
    bridalWhatsAppBtn: document.getElementById("bridalWhatsAppBtn"),
    locationWhatsAppBtn: document.getElementById("locationWhatsAppBtn"),
    footerWhatsAppBtn: document.getElementById("footerWhatsAppBtn"),
    customInquiryForm: document.getElementById("customInquiryForm"),
    customInquiryInput: document.getElementById("customInquiryInput"),
    customInquiryError: document.getElementById("customInquiryError"),

    // Product Detail Modal
    productModalBackdrop: document.getElementById("productModalBackdrop"),
    closeProductModalBtn: document.getElementById("closeProductModalBtn"),
    modalProductCrumb: document.getElementById("modalProductCrumb"),
    modalProductImage: document.getElementById("modalProductImage"),
    modalProductBrand: document.getElementById("modalProductBrand"),
    modalProductName: document.getElementById("modalProductName"),
    modalProductPrice: document.getElementById("modalProductPrice"),
    modalProductDesc: document.getElementById("modalProductDesc"),
    modalAvailabilityNote: document.getElementById("modalAvailabilityNote"),
    modalQtyDecrease: document.getElementById("modalQtyDecrease"),
    modalQtyIncrease: document.getElementById("modalQtyIncrease"),
    modalQtyValue: document.getElementById("modalQtyValue"),
    modalAddToCartBtn: document.getElementById("modalAddToCartBtn"),
    modalWhatsAppBtn: document.getElementById("modalWhatsAppBtn"),

    // Cart & Draft Order Panel
    cartBackdrop: document.getElementById("cartBackdrop"),
    cartReviewView: document.getElementById("cartReviewView"),
    draftOrderView: document.getElementById("draftOrderView"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    closeDraftBtn: document.getElementById("closeDraftBtn"),
    backToCartBtn: document.getElementById("backToCartBtn"),
    cartItemCountLabel: document.getElementById("cartItemCountLabel"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartFooter: document.getElementById("cartFooter"),
    cartTotalEstimate: document.getElementById("cartTotalEstimate"),
    cartFooterNote: document.getElementById("cartFooterNote"),
    proceedToDraftBtn: document.getElementById("proceedToDraftBtn"),
    continueShoppingBtn: document.getElementById("continueShoppingBtn"),

    // Draft Order Form & Preview
    draftReferenceLabel: document.getElementById("draftReferenceLabel"),
    draftItemsList: document.getElementById("draftItemsList"),
    draftRecapTotal: document.getElementById("draftRecapTotal"),
    draftOrderForm: document.getElementById("draftOrderForm"),
    customerName: document.getElementById("customerName"),
    customerMobile: document.getElementById("customerMobile"),
    customerNote: document.getElementById("customerNote"),
    customerNameError: document.getElementById("customerNameError"),
    customerMobileError: document.getElementById("customerMobileError"),
    draftMessagePreview: document.getElementById("draftMessagePreview"),
    draftSentNotice: document.getElementById("draftSentNotice"),
    whatsappConfigWarning: document.getElementById("whatsappConfigWarning"),

    // Misc
    toastNotification: document.getElementById("toastNotification"),
    copyrightYear: document.getElementById("copyrightYear")
  };

  /* ------------------------------------------------------------------------
     UTILITY HELPERS
     ------------------------------------------------------------------------ */

  // Clean inline SVG fallback so no broken image icon ever appears
  window.handleImageError = function (imgElement, label) {
    if (imgElement.dataset.fallbackApplied === "true") return;
    imgElement.dataset.fallbackApplied = "true";
    const safeLabel = (label || BUSINESS_INFO.name).replace(/[<>&'"]/g, "");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
        <rect width="600" height="450" fill="#EFE7DC"/>
        <rect x="24" y="24" width="552" height="402" rx="12" fill="none" stroke="#9E1B24" stroke-opacity="0.28" stroke-width="2"/>
        <text x="50%" y="46%" text-anchor="middle" fill="#9E1B24" font-family="Georgia,serif" font-size="24" font-weight="bold">OM SAI SRINGAR</text>
        <text x="50%" y="56%" text-anchor="middle" fill="#6E6562" font-family="sans-serif" font-size="16">${safeLabel}</text>
      </svg>
    `;
    imgElement.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  function hasValidPrice(price) {
    return typeof price === "number" && !Number.isNaN(price) && price > 0;
  }

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function getProductById(productId) {
    return PRODUCTS.find((item) => item.id === productId) || null;
  }

  /**
   * Safety check: prevents opening a broken wa.me link while WHATSAPP_NUMBER
   * still holds the placeholder value or non-numeric characters.
   */
  function isWhatsAppConfigured() {
    if (typeof WHATSAPP_NUMBER !== "string") return false;
    const cleaned = WHATSAPP_NUMBER.trim();
    if (cleaned === "" || cleaned === "REPLACE_WITH_BUSINESS_NUMBER") {
      return false;
    }
    return /^\d{10,15}$/.test(cleaned);
  }

  /**
   * Opens WhatsApp Click-to-Chat ONLY if WHATSAPP_NUMBER is configured.
   * Returns true if WhatsApp opened, false if blocked by the safety check.
   */
  function openWhatsAppUrl(messageText) {
    if (!isWhatsAppConfigured()) {
      if (els.whatsappConfigWarning && !els.draftOrderView.hidden) {
        els.whatsappConfigWarning.hidden = false;
        els.whatsappConfigWarning.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      showToast(
        "WhatsApp not configured yet: replace WHATSAPP_NUMBER in js/products.js with the business number.",
        4500
      );
      return false;
    }

    const encoded = encodeURIComponent(messageText);
    const url = `https://wa.me/${WHATSAPP_NUMBER.trim()}?text=${encoded}`;
    window.open(url, "_blank", "noopener,noreferrer");
    return true;
  }

  let toastTimer = null;
  function showToast(message, durationMs = 2400) {
    els.toastNotification.textContent = message;
    els.toastNotification.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toastNotification.hidden = true;
    }, durationMs);
  }

  function generateDraftReference() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(100 + Math.random() * 900);
    return `OSS-${y}${m}${d}-${rand}`;
  }

  function formatDisplayDate() {
    return new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  /**
   * Validates Indian mobile numbers:
   * - Accepts a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9
   * - Accepts a valid 12-digit number starting with 91 followed by a valid 10-digit number
   * - Rejects invalid lengths such as 11 digits, invalid prefixes, or letters
   */
  function isValidIndianMobile(rawValue) {
    const trimmed = rawValue.trim();
    if (!/^[+\d\s\-()]+$/.test(trimmed)) {
      return false;
    }
    const digitsOnly = trimmed.replace(/\D/g, "");
    return /^(?:91)?[6-9]\d{9}$/.test(digitsOnly);
  }

  /* ------------------------------------------------------------------------
     LOCALSTORAGE CART PERSISTENCE
     ------------------------------------------------------------------------ */
  function loadCartFromStorage() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (entry) =>
          entry &&
          typeof entry.id === "string" &&
          Number.isInteger(entry.qty) &&
          entry.qty > 0 &&
          PRODUCTS.some((p) => p.id === entry.id)
      );
    } catch (error) {
      return [];
    }
  }

  function saveCartToStorage() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch (error) {
      // Storage unavailable (e.g., restricted private mode) — fail silently
    }
  }

  function getTotalCartQuantity() {
    return state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  }

  function getDetailedCartItems() {
    return state.cart
      .map((entry) => {
        const product = getProductById(entry.id);
        if (!product) return null;
        return { ...product, qty: entry.qty };
      })
      .filter(Boolean);
  }

  function calculateCartPricing(items) {
    let pricedCount = 0;
    let total = 0;

    items.forEach((item) => {
      if (hasValidPrice(item.price)) {
        pricedCount += 1;
        total += item.price * item.qty;
      }
    });

    return {
      allPriced: items.length > 0 && pricedCount === items.length,
      somePriced: pricedCount > 0 && pricedCount < items.length,
      nonePriced: pricedCount === 0,
      total
    };
  }

  /* ------------------------------------------------------------------------
     CATALOGUE FILTERING & RENDERING
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        state.activeCategory === "All Products" ||
        product.category === state.activeCategory;

      const brandFilterActive =
        state.activeCategory === "All Products" ||
        state.activeCategory === "Cosmetics & Makeup";

      const matchesBrand =
        !brandFilterActive ||
        state.activeBrand === "All Brands" ||
        product.brand === state.activeBrand;

      const matchesSearch =
        query === "" ||
        product.name.toLowerCase().includes(query) ||
        (product.brand && product.brand.toLowerCase().includes(query)) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesBrand && matchesSearch;
    });
  }

  function syncRibbonAndFiltersUI() {
    // Update Category Ribbon Active State
    const ribbonButtons = els.categoryRibbon.querySelectorAll(".ribbon-pill");
    ribbonButtons.forEach((btn) => {
      const isActive = btn.dataset.category === state.activeCategory;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      if (isActive) {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    // Show Cosmetics Brand Filter only when relevant
    const showBrands =
      state.activeCategory === "All Products" ||
      state.activeCategory === "Cosmetics & Makeup";
    els.brandFilterWrap.hidden = !showBrands;

    if (!showBrands && state.activeBrand !== "All Brands") {
      state.activeBrand = "All Brands";
    }

    const brandButtons = els.brandFilterTrack.querySelectorAll(".brand-pill");
    brandButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.brand === state.activeBrand);
    });

    // Sync all search boxes
    if (els.catalogueSearchInput.value !== state.searchQuery) {
      els.catalogueSearchInput.value = state.searchQuery;
    }
    if (els.headerSearchInput.value !== state.searchQuery) {
      els.headerSearchInput.value = state.searchQuery;
    }
    if (els.mobileSearchInput.value !== state.searchQuery) {
      els.mobileSearchInput.value = state.searchQuery;
    }

    els.clearSearchBtn.hidden = state.searchQuery.trim() === "";
    els.catalogueHeading.textContent = state.activeCategory;

    const hasActiveFilters =
      state.activeCategory !== "All Products" ||
      state.activeBrand !== "All Brands" ||
      state.searchQuery.trim() !== "";
    els.resetFiltersBtn.hidden = !hasActiveFilters;
  }

  function renderCatalogue() {
    syncRibbonAndFiltersUI();
    const filtered = getFilteredProducts();

    els.resultsSummary.textContent = `Showing ${filtered.length} ${
      filtered.length === 1 ? "sample product" : "sample products"
    }${state.activeBrand !== "All Brands" ? ` · Brand: ${state.activeBrand}` : ""}`;

    if (filtered.length === 0) {
      els.productGrid.innerHTML = "";
      els.emptyCatalogueState.hidden = false;
      return;
    }

    els.emptyCatalogueState.hidden = true;

    const cardsHtml = filtered
      .map((product) => {
        const priced = hasValidPrice(product.price);
        const priceLabel = priced ? formatINR(product.price) : "Price on inquiry";
        const demoSuffix = product.isDemo ? " · Sample" : "";
        const brandLabel = product.brand
          ? `${product.brand}${demoSuffix}`
          : product.isDemo
          ? "Sample Item"
          : "";

        return `
          <article class="product-card" data-product-id="${product.id}">
            <button
              type="button"
              class="product-card-img-btn"
              data-action="open-detail"
              data-id="${product.id}"
              aria-label="View details for ${escapeHtml(product.name)}"
            >
              <img
                src="${product.image}"
                alt="${escapeHtml(product.name)}"
                class="product-card-img"
                loading="lazy"
                onerror="handleImageError(this, '${escapeAttribute(product.name)}')"
              />
            </button>

            <div class="product-card-body">
              <p class="product-card-brand">${escapeHtml(brandLabel)}</p>
              <button
                type="button"
                class="product-card-title-btn"
                data-action="open-detail"
                data-id="${product.id}"
              >
                <h3 class="product-card-title">${escapeHtml(product.name)}</h3>
              </button>
              <p class="product-card-price ${priced ? "has-price" : ""}">${priceLabel}</p>

              <div class="product-card-actions">
                <button
                  type="button"
                  class="card-add-btn"
                  data-action="add-to-cart"
                  data-id="${product.id}"
                >
                  + Add to Cart
                </button>
                <button
                  type="button"
                  class="card-wa-btn"
                  data-action="enquire-whatsapp"
                  data-id="${product.id}"
                  aria-label="Enquire about ${escapeHtml(product.name)} on WhatsApp"
                  title="Enquire on WhatsApp"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                  <span class="card-wa-text">Enquire on WhatsApp</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.productGrid.innerHTML = cardsHtml;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttribute(str) {
    return String(str).replace(/'/g, "\\'").replace(/"/g, "&quot;");
  }

  function selectCategory(category, shouldScroll) {
    state.activeCategory = category;
    if (category !== "All Products" && category !== "Cosmetics & Makeup") {
      state.activeBrand = "All Brands";
    }
    renderCatalogue();

    if (shouldScroll) {
      const catalogueSection = document.getElementById("catalogue");
      if (catalogueSection) {
        catalogueSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  /* ------------------------------------------------------------------------
     PRODUCT DETAIL MODAL
     ------------------------------------------------------------------------ */
  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.modalProductId = product.id;
    state.modalQty = 1;

    const demoTag = product.isDemo ? " · Sample Catalogue Item" : "";
    els.modalProductCrumb.textContent = product.brand
      ? `${product.category} · ${product.brand}${demoTag}`
      : `${product.category}${demoTag}`;

    els.modalProductImage.dataset.fallbackApplied = "false";
    els.modalProductImage.src = product.image;
    els.modalProductImage.alt = product.name;
    els.modalProductImage.onerror = function () {
      handleImageError(els.modalProductImage, product.name);
    };

    els.modalProductBrand.textContent = product.brand || "";
    els.modalProductName.textContent = product.name;

    const priced = hasValidPrice(product.price);
    els.modalProductPrice.textContent = priced ? formatINR(product.price) : "Price on inquiry";
    els.modalProductPrice.classList.toggle("has-price", priced);

    els.modalProductDesc.textContent =
      product.description ||
      "Sample catalogue item. Exact product details, variants, availability, and final pricing will be confirmed by OM SAI SRINGAR on WhatsApp.";
    els.modalAvailabilityNote.textContent = product.isDemo
      ? "Sample catalogue data. Product availability and final pricing will be confirmed by OM SAI SRINGAR on WhatsApp."
      : "Product availability and final pricing will be confirmed by OM SAI SRINGAR on WhatsApp.";

    els.modalQtyValue.textContent = "1";

    els.productModalBackdrop.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeProductModal() {
    els.productModalBackdrop.hidden = true;
    state.modalProductId = null;
    if (els.cartBackdrop.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  /* ------------------------------------------------------------------------
     SHOPPING CART OPERATIONS
     ------------------------------------------------------------------------ */
  function addToCart(productId, quantityToAdd = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += quantityToAdd;
    } else {
      state.cart.push({ id: productId, qty: quantityToAdd });
    }

    saveCartToStorage();
    updateCartBadge();
    renderCart();
    showToast(`Added "${product.name}" to cart`);
  }

  function updateCartQuantity(productId, delta) {
    const existing = state.cart.find((item) => item.id === productId);
    if (!existing) return;

    existing.qty += delta;
    if (existing.qty <= 0) {
      state.cart = state.cart.filter((item) => item.id !== productId);
    }

    saveCartToStorage();
    updateCartBadge();
    renderCart();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((item) => item.id !== productId);
    saveCartToStorage();
    updateCartBadge();
    renderCart();
  }

  function updateCartBadge() {
    const count = getTotalCartQuantity();
    els.headerCartCount.textContent = String(count);
    els.cartItemCountLabel.textContent = `${count} ${count === 1 ? "item" : "items"}`;
  }

  function renderCart() {
    const items = getDetailedCartItems();
    updateCartBadge();

    if (items.length === 0) {
      els.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <h3>Your cart is empty</h3>
          <p>Add cosmetics, jewellery, bridal accessories, or personal care items to prepare a draft order.</p>
          <button type="button" class="btn btn-primary" id="emptyCartBrowseBtn">Browse Catalogue</button>
        </div>
      `;
      els.cartFooter.hidden = true;

      const browseBtn = document.getElementById("emptyCartBrowseBtn");
      if (browseBtn) {
        browseBtn.addEventListener("click", () => {
          closeCartPanel();
          document.getElementById("catalogue").scrollIntoView({ behavior: "smooth" });
        });
      }
      return;
    }

    els.cartFooter.hidden = false;

    els.cartItemsContainer.innerHTML = items
      .map((item) => {
        const priced = hasValidPrice(item.price);
        const unitLabel = priced ? `${formatINR(item.price)} each` : "Price on inquiry";
        const subtotalLabel = priced ? `Subtotal: ${formatINR(item.price * item.qty)}` : "";

        return `
          <div class="cart-item" data-cart-id="${item.id}">
            <img
              src="${item.image}"
              alt="${escapeHtml(item.name)}"
              class="cart-item-img"
              onerror="handleImageError(this, '${escapeAttribute(item.name)}')"
            />
            <div>
              <div class="cart-item-top">
                <div>
                  ${item.brand ? `<p class="cart-item-brand">${escapeHtml(item.brand)}</p>` : ""}
                  <p class="cart-item-name">${escapeHtml(item.name)}</p>
                </div>
                <button
                  type="button"
                  class="cart-remove-btn"
                  data-cart-action="remove"
                  data-id="${item.id}"
                >
                  Remove
                </button>
              </div>
              <p class="cart-item-price">${unitLabel}</p>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button
                    type="button"
                    class="qty-btn"
                    data-cart-action="decrease"
                    data-id="${item.id}"
                    aria-label="Decrease quantity of ${escapeHtml(item.name)}"
                  >&minus;</button>
                  <span class="qty-value">${item.qty}</span>
                  <button
                    type="button"
                    class="qty-btn"
                    data-cart-action="increase"
                    data-id="${item.id}"
                    aria-label="Increase quantity of ${escapeHtml(item.name)}"
                  >+</button>
                </div>
                ${subtotalLabel ? `<span class="cart-item-subtotal">${subtotalLabel}</span>` : ""}
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const pricing = calculateCartPricing(items);
    if (pricing.allPriced) {
      els.cartTotalEstimate.textContent = formatINR(pricing.total);
      els.cartFooterNote.textContent =
        "Estimated total shown. Final pricing and product availability will be confirmed by our shop on WhatsApp.";
    } else if (pricing.somePriced) {
      els.cartTotalEstimate.textContent = `${formatINR(pricing.total)} + inquiry items`;
      els.cartFooterNote.textContent =
        "Some items are marked 'Price on inquiry'. Our shop will confirm the final total on WhatsApp.";
    } else {
      els.cartTotalEstimate.textContent = "Price on inquiry";
      els.cartFooterNote.textContent =
        "Final pricing and product availability will be confirmed by our shop on WhatsApp.";
    }
  }

  function openCartPanel() {
    renderCart();
    els.cartReviewView.hidden = false;
    els.draftOrderView.hidden = true;
    els.cartBackdrop.hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeCartPanel() {
    els.cartBackdrop.hidden = true;
    if (els.productModalBackdrop.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  /* ------------------------------------------------------------------------
     DRAFT ORDER FORM, SUMMARY GENERATOR & WHATSAPP SUBMISSION
     ------------------------------------------------------------------------ */
  function openDraftOrderView() {
    const items = getDetailedCartItems();
    if (items.length === 0) return;

    state.draftReference = generateDraftReference();
    els.draftReferenceLabel.textContent = `Ref: ${state.draftReference}`;
    els.draftSentNotice.hidden = true;
    els.customerNameError.textContent = "";
    els.customerMobileError.textContent = "";

    // Display configuration reminder if WHATSAPP_NUMBER has not been configured yet
    els.whatsappConfigWarning.hidden = isWhatsAppConfigured();

    // Render selected items recap
    els.draftItemsList.innerHTML = items
      .map((item) => {
        const priceBit = hasValidPrice(item.price)
          ? ` — ${formatINR(item.price * item.qty)}`
          : "";
        return `<li>${escapeHtml(item.name)} × <strong>${item.qty}</strong>${priceBit}</li>`;
      })
      .join("");

    const pricing = calculateCartPricing(items);
    if (pricing.allPriced) {
      els.draftRecapTotal.textContent = `Estimated Total: ${formatINR(pricing.total)}`;
    } else if (pricing.somePriced) {
      els.draftRecapTotal.textContent = `Estimated Total: ${formatINR(pricing.total)} (plus inquiry items)`;
    } else {
      els.draftRecapTotal.textContent = "Pricing: To be confirmed on WhatsApp";
    }

    updateDraftMessagePreview();

    els.cartReviewView.hidden = true;
    els.draftOrderView.hidden = false;
  }

  /**
   * Builds a neutral draft order request without hardcoding any store address
   * or assuming an unconfirmed collection/delivery arrangement.
   */
  function buildDraftOrderMessage() {
    const items = getDetailedCartItems();
    const pricing = calculateCartPricing(items);

    const name = els.customerName.value.trim() || "[Your Name]";
    const mobile = els.customerMobile.value.trim() || "[Your Mobile Number]";
    const note = els.customerNote.value.trim();

    const lines = [
      `Hello ${BUSINESS_INFO.name},`,
      `I would like to place a draft order request.`,
      ``,
      `Draft Ref: ${state.draftReference}`,
      `Order Date: ${formatDisplayDate()}`,
      `Customer Name: ${name}`,
      `Mobile: ${mobile}`,
      ``,
      `Items:`
    ];

    items.forEach((item, index) => {
      if (hasValidPrice(item.price)) {
        const sub = item.price * item.qty;
        lines.push(
          `${index + 1}. ${item.name} - Quantity: ${item.qty} (${formatINR(item.price)} each, Subtotal: ${formatINR(sub)})`
        );
      } else {
        lines.push(`${index + 1}. ${item.name} - Quantity: ${item.qty}`);
      }
    });

    if (pricing.allPriced) {
      lines.push(``, `Total Estimate: ${formatINR(pricing.total)}`);
    } else if (pricing.somePriced) {
      lines.push(
        ``,
        `Partial Estimate (priced items): ${formatINR(pricing.total)} (remaining items price on inquiry)`
      );
    }

    lines.push(
      ``,
      `Additional Note: ${note || "Please confirm product availability and final pricing."}`,
      `Thank you.`
    );

    return lines.join("\n");
  }

  function updateDraftMessagePreview() {
    els.draftMessagePreview.textContent = buildDraftOrderMessage();
  }

  function validateDraftOrderForm() {
    let isValid = true;
    els.customerNameError.textContent = "";
    els.customerMobileError.textContent = "";

    const name = els.customerName.value.trim();
    const mobile = els.customerMobile.value.trim();

    if (name.length < 2) {
      els.customerNameError.textContent = "Please enter your full name.";
      isValid = false;
    }

    if (!isValidIndianMobile(mobile)) {
      els.customerMobileError.textContent =
        "Please enter a valid 10-digit Indian mobile number or a 12-digit number starting with 91.";
      isValid = false;
    }

    return isValid;
  }

  /* ------------------------------------------------------------------------
     INDIVIDUAL & CUSTOM WHATSAPP INQUIRIES (NO HARDCODED STORE ADDRESS)
     ------------------------------------------------------------------------ */
  function sendIndividualProductInquiry(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const message = `Hello ${BUSINESS_INFO.name}, is "${product.name}" available? Please share product details and final pricing.`;
    openWhatsAppUrl(message);
  }

  function sendGeneralInquiry(topicText) {
    const message = topicText
      ? `Hello ${BUSINESS_INFO.name}, I would like to enquire about ${topicText}.`
      : `Hello ${BUSINESS_INFO.name}, I would like to enquire about product availability and pricing.`;
    openWhatsAppUrl(message);
  }

  /* ------------------------------------------------------------------------
     EVENT LISTENERS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Mobile Hamburger Menu
    els.menuToggleBtn.addEventListener("click", () => {
      const isHidden = els.mobileNavDrawer.hidden;
      els.mobileNavDrawer.hidden = !isHidden;
      els.menuToggleBtn.setAttribute("aria-expanded", String(isHidden));
      if (!els.mobileSearchBar.hidden) {
        els.mobileSearchBar.hidden = true;
        els.mobileSearchToggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Close mobile menu when any link is clicked
    els.mobileNavDrawer.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (link) {
        els.mobileNavDrawer.hidden = true;
        els.menuToggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Mobile Search Toggle
    els.mobileSearchToggleBtn.addEventListener("click", () => {
      const isHidden = els.mobileSearchBar.hidden;
      els.mobileSearchBar.hidden = !isHidden;
      els.mobileSearchToggleBtn.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) {
        els.mobileNavDrawer.hidden = true;
        els.menuToggleBtn.setAttribute("aria-expanded", "false");
        els.mobileSearchInput.focus();
      }
    });

    els.closeMobileSearchBtn.addEventListener("click", () => {
      els.mobileSearchBar.hidden = true;
      els.mobileSearchToggleBtn.setAttribute("aria-expanded", "false");
    });

    // Sync Search Inputs (Header, Mobile Search Bar, Catalogue Search)
    function handleSearchUpdate(value, scrollIfTypingInHeader) {
      state.searchQuery = value;
      renderCatalogue();
      if (scrollIfTypingInHeader && value.trim().length > 1) {
        const rect = document.getElementById("catalogue").getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.65) {
          document.getElementById("catalogue").scrollIntoView({ behavior: "smooth" });
        }
      }
    }

    els.catalogueSearchInput.addEventListener("input", (e) =>
      handleSearchUpdate(e.target.value, false)
    );
    els.headerSearchInput.addEventListener("input", (e) =>
      handleSearchUpdate(e.target.value, true)
    );
    els.mobileSearchInput.addEventListener("input", (e) =>
      handleSearchUpdate(e.target.value, true)
    );

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      renderCatalogue();
      els.catalogueSearchInput.focus();
    });

    // Sticky Category Ribbon Clicks
    els.categoryRibbon.addEventListener("click", (e) => {
      const pill = e.target.closest(".ribbon-pill");
      if (!pill) return;
      selectCategory(pill.dataset.category, true);
    });

    // Nav & Footer Category Links + Category Showcase Explore Buttons
    document.querySelectorAll("[data-nav-category]").forEach((link) => {
      link.addEventListener("click", () => {
        selectCategory(link.dataset.navCategory, false);
      });
    });

    document.querySelectorAll("[data-explore-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectCategory(btn.dataset.exploreCategory, true);
      });
    });

    // Cosmetics Brand Filter Pills
    els.brandFilterTrack.addEventListener("click", (e) => {
      const pill = e.target.closest(".brand-pill");
      if (!pill) return;
      state.activeBrand = pill.dataset.brand;
      renderCatalogue();
    });

    // Reset Filters
    function resetAllFilters() {
      state.activeCategory = "All Products";
      state.activeBrand = "All Brands";
      state.searchQuery = "";
      renderCatalogue();
    }

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);

    // Product Grid Actions (Event Delegation)
    els.productGrid.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;

      const action = target.dataset.action;
      const productId = target.dataset.id;

      if (action === "open-detail") {
        openProductModal(productId);
      } else if (action === "add-to-cart") {
        addToCart(productId, 1);
      } else if (action === "enquire-whatsapp") {
        sendIndividualProductInquiry(productId);
      }
    });

    // Product Detail Modal Events
    els.closeProductModalBtn.addEventListener("click", closeProductModal);
    els.productModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.productModalBackdrop) closeProductModal();
    });

    els.modalQtyDecrease.addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        els.modalQtyValue.textContent = String(state.modalQty);
      }
    });

    els.modalQtyIncrease.addEventListener("click", () => {
      state.modalQty += 1;
      els.modalQtyValue.textContent = String(state.modalQty);
    });

    els.modalAddToCartBtn.addEventListener("click", () => {
      if (!state.modalProductId) return;
      addToCart(state.modalProductId, state.modalQty);
      closeProductModal();
    });

    els.modalWhatsAppBtn.addEventListener("click", () => {
      if (!state.modalProductId) return;
      sendIndividualProductInquiry(state.modalProductId);
    });

    // Cart & Draft Order Panel Events
    els.openCartBtn.addEventListener("click", openCartPanel);
    els.closeCartBtn.addEventListener("click", closeCartPanel);
    els.closeDraftBtn.addEventListener("click", closeCartPanel);
    els.continueShoppingBtn.addEventListener("click", closeCartPanel);

    els.cartBackdrop.addEventListener("click", (e) => {
      if (e.target === els.cartBackdrop) closeCartPanel();
    });

    els.cartItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cart-action]");
      if (!btn) return;

      const action = btn.dataset.cartAction;
      const id = btn.dataset.id;

      if (action === "increase") updateCartQuantity(id, 1);
      if (action === "decrease") updateCartQuantity(id, -1);
      if (action === "remove") removeFromCart(id);
    });

    els.proceedToDraftBtn.addEventListener("click", openDraftOrderView);
    els.backToCartBtn.addEventListener("click", () => {
      els.draftOrderView.hidden = true;
      els.cartReviewView.hidden = false;
    });

    // Live Draft Message Preview as user types
    [els.customerName, els.customerMobile, els.customerNote].forEach((input) => {
      input.addEventListener("input", updateDraftMessagePreview);
    });

    // Submit Draft Order on WhatsApp
    els.draftOrderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateDraftOrderForm()) return;

      const finalMessage = buildDraftOrderMessage();
      els.draftMessagePreview.textContent = finalMessage;

      const opened = openWhatsAppUrl(finalMessage);
      els.draftSentNotice.hidden = !opened;
    });

    // Direct WhatsApp Inquiry Buttons
    els.headerWhatsAppBtn.addEventListener("click", () => sendGeneralInquiry(""));
    els.mobileMenuWhatsAppBtn.addEventListener("click", () => {
      els.mobileNavDrawer.hidden = true;
      sendGeneralInquiry("");
    });
    els.bridalWhatsAppBtn.addEventListener("click", () =>
      sendGeneralInquiry("bridal jewellery, churas, maangtika, kamarband, and bridal makeup")
    );
    els.locationWhatsAppBtn.addEventListener("click", () => sendGeneralInquiry(""));
    els.footerWhatsAppBtn.addEventListener("click", () => sendGeneralInquiry(""));
    els.emptyWhatsAppBtn.addEventListener("click", () => {
      const query = state.searchQuery.trim();
      sendGeneralInquiry(query ? `"${query}"` : "product availability");
    });

    // Custom Product Inquiry Form
    els.customInquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = els.customInquiryInput.value.trim();
      if (text.length < 4) {
        els.customInquiryError.textContent = "Please type a short product availability question first.";
        els.customInquiryError.hidden = false;
        return;
      }
      els.customInquiryError.hidden = true;
      const message = `Hello ${BUSINESS_INFO.name},\nProduct Inquiry:\n${text}`;
      openWhatsAppUrl(message);
    });

    // Close modals/cart on Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.productModalBackdrop.hidden) closeProductModal();
        if (!els.cartBackdrop.hidden) closeCartPanel();
      }
    });
  }

  /* ------------------------------------------------------------------------
     INITIALISE APP
     ------------------------------------------------------------------------ */
  function init() {
    if (els.copyrightYear) {
      els.copyrightYear.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    renderCatalogue();
    renderCart();
  }

  document.addEventListener("DOMContentLoaded", init);
})();