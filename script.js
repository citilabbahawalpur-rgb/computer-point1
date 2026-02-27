// Product Data (Mix of custom products and laptops to match Czone pattern)
const products = [
    {
        id: 1,
        title: "Apple 11-inch iPad Pro (M4), Wi-Fi, 256GB - Space Black",
        price: 335000,
        image: "surface_mobility.png",
        badge: "New",
        category: "Tablets",
        brand: "Apple"
    },
    {
        id: 2,
        title: "HP Omen 16 Gaming Laptop, Intel Core i9, 16GB DDR5, 1TB SSD, RTX 4070",
        price: 495000,
        image: "premium_computing.png",
        badge: "Hot Deal",
        category: "Lap Tops",
        brand: "HP"
    },
    {
        id: 3,
        title: "Thermalright CPU Liquid Cooling System 360mm",
        price: 28500,
        image: "custom_cooling.png",
        badge: "Sale",
        category: "Components",
        brand: "Thermalright"
    },
    {
        id: 4,
        title: "Enterprise Dell PowerEdge Rack Server",
        price: 850000,
        image: "enterprise_servers.png",
        badge: "",
        category: "Surface Books",
        brand: "Dell"
    },
    {
        id: 5,
        title: "Display Screen Repair & Replacement Service",
        price: 15000,
        image: "display_repairs.png",
        badge: "Service",
        category: "Services",
        brand: "Service"
    },
    {
        id: 6,
        title: "Component Upgrade (RAM/SSD) Installation Service",
        price: 5000,
        image: "component_upgrades.png",
        badge: "Service",
        category: "Services",
        brand: "Service"
    },
    {
        id: 7,
        title: "Military-Grade Data Recovery Service",
        price: 45000,
        image: "data_recovery.png",
        badge: "Expert",
        category: "Services",
        brand: "Service"
    },
    {
        id: 8,
        title: "Lenovo Legion 5 Pro Series AMD Ryzen 7",
        price: 380000,
        image: "laptops-tabs.png",
        badge: "Discount",
    },
    {
        id: 9,
        title: "Custom Service / Others",
        price: 10000,
        image: "component_upgrades.png",
        badge: "Custom",
        category: "Others",
        brand: "Service"
    },
    {
        id: 10,
        title: "Apple MacBook Pro M3 Max 16-inch",
        price: 950000,
        image: "premium_computing.png",
        badge: "New",
        category: "Lap Tops",
        brand: "Apple"
    },
    {
        id: 11,
        title: "Microsoft Surface Pro 9 Signature",
        price: 320000,
        image: "laptops-tabs.png",
        badge: "Bestseller",
        category: "Surface Books",
        brand: "Microsoft"
    },
    {
        id: 12,
        title: "Apple iPad Pro 12.9-inch (M2)",
        price: 280000,
        image: "premium_computing.png",
        badge: "",
        category: "Tablets",
        brand: "Apple"
    },
    {
        id: 13,
        title: "Dell XPS 15 OLED Touch",
        price: 540000,
        image: "premium_computing.png",
        badge: "Discount",
        category: "Lap Tops",
        brand: "Dell"
    },
    {
        id: 14,
        title: "Samsung Galaxy Tab S9 Ultra",
        price: 310000,
        image: "laptops-tabs.png",
        badge: "Hot Deal",
        category: "Tablets",
        brand: "Samsung"
    },
    {
        id: 15,
        title: "Microsoft Surface Laptop Studio 2",
        price: 680000,
        image: "laptops-tabs.png",
        badge: "",
        category: "Surface Books",
        brand: "Microsoft"
    },
    {
        id: 16,
        title: "HP Spectre x360 2-in-1",
        price: 410000,
        image: "premium_computing.png",
        badge: "Sale",
        category: "Lap Tops",
        brand: "HP"
    },
    {
        id: 17,
        title: "Lenovo ThinkPad X1 Carbon Gen 11",
        price: 490000,
        image: "premium_computing.png",
        badge: "",
        category: "Lap Tops",
        brand: "Lenovo"
    },
    { id: 18, title: "Apple MacBook Air M3 13-inch", price: 350000, image: "laptops-tabs.png", badge: "Hot Deal", category: "Lap Tops", brand: "Apple" },
    { id: 19, title: "Dell Precision 5480 Workstation", price: 620000, image: "premium_computing.png", badge: "", category: "Lap Tops", brand: "Dell" },
    { id: 20, title: "HP Envy x360 15-inch Touch", price: 290000, image: "laptops-tabs.png", badge: "Sale", category: "Lap Tops", brand: "HP" },
    { id: 21, title: "Lenovo Yoga Pro 9i", price: 420000, image: "premium_computing.png", badge: "", category: "Lap Tops", brand: "Lenovo" },
    { id: 22, title: "Microsoft Surface Pro Signature Keyboard", price: 45000, image: "component_upgrades.png", badge: "Accessory", category: "Surface Books", brand: "Microsoft" },
    { id: 23, title: "Apple iPad Air (M1)", price: 180000, image: "laptops-tabs.png", badge: "", category: "Tablets", brand: "Apple" },
    { id: 24, title: "Samsung Galaxy Tab S9", price: 220000, image: "premium_computing.png", badge: "Discount", category: "Tablets", brand: "Samsung" },
    { id: 25, title: "Dell Vostro 15 3000", price: 150000, image: "laptops-tabs.png", badge: "Budget", category: "Lap Tops", brand: "Dell" },
    { id: 26, title: "Lenovo IdeaPad Slim 5i", price: 210000, image: "premium_computing.png", badge: "", category: "Lap Tops", brand: "Lenovo" },
    { id: 27, title: "Microsoft Surface Go 3", price: 120000, image: "laptops-tabs.png", badge: "", category: "Surface Books", brand: "Microsoft" },
    { id: 28, title: "HP Pavilion Plus 14", price: 240000, image: "premium_computing.png", badge: "New", category: "Lap Tops", brand: "HP" },
    { id: 29, title: "Apple iPad Mini", price: 160000, image: "laptops-tabs.png", badge: "", category: "Tablets", brand: "Apple" },
    { id: 30, title: "Dell Inspiron 16 Plus", price: 310000, image: "premium_computing.png", badge: "", category: "Lap Tops", brand: "Dell" },
    { id: 31, title: "Lenovo Legion Slim 7i", price: 460000, image: "laptops-tabs.png", badge: "Gaming", category: "Lap Tops", brand: "Lenovo" },
    { id: 32, title: "HP Omen 16 Gaming Laptop", price: 480000, image: "premium_computing.png", badge: "Gaming", category: "Lap Tops", brand: "HP" },
    { id: 33, title: "Apple MacBook Pro M3 14-inch", price: 580000, image: "laptops-tabs.png", badge: "", category: "Lap Tops", brand: "Apple" },
    { id: 34, title: "Samsung Galaxy Tab A9+", price: 85000, image: "premium_computing.png", badge: "Budget", category: "Tablets", brand: "Samsung" },
    { id: 35, title: "Microsoft Surface Laptop 5", price: 340000, image: "laptops-tabs.png", badge: "", category: "Surface Books", brand: "Microsoft" },
    { id: 36, title: "Motherboard Replacement Service", price: 25000, image: "display_repairs.png", badge: "Service", category: "Services", brand: "Service" },
    { id: 37, title: "Keyboard Repair & Replacement", price: 8000, image: "component_upgrades.png", badge: "Service", category: "Services", brand: "Service" },
    { id: 38, title: "Dell Latitude 7440", price: 400000, image: "premium_computing.png", badge: "Business", category: "Lap Tops", brand: "Dell" },
    { id: 39, title: "HP EliteBook 840 G10", price: 390000, image: "laptops-tabs.png", badge: "Business", category: "Lap Tops", brand: "HP" },
    { id: 40, title: "Lenovo ThinkPad T14 Gen 4", price: 380000, image: "premium_computing.png", badge: "Business", category: "Lap Tops", brand: "Lenovo" }
];

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('comppoint_cart')) || [];

// Currency State & Live Exchange Rates (Fallback rates if API fails)
let currentCurrency = localStorage.getItem('comppoint_currency') || 'PKR';
let exchangeRates = {
    PKR: 1,
    USD: 0.0036,
    EUR: 0.0033,
    GBP: 0.0028,
    AED: 0.013,
    JPY: 0.54,
    AUD: 0.0055,
    CAD: 0.0049,
    CHF: 0.0032,
    CNY: 0.026,
    INR: 0.30,
    OMR: 0.0014
};

// Fetch Live Exchange Rates
async function fetchExchangeRates() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/PKR');
        const data = await response.json();
        if (data && data.rates) {
            exchangeRates = data.rates;
        }
    } catch (error) {
        console.warn('Could not fetch live exchange rates, using local fallbacks.', error);
    }
}

// DOM Elements
const digitalClock = document.getElementById('digitalClock');
const productGrid = document.getElementById('productGrid');
const cartTrigger = document.getElementById('cartTrigger');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartBadge = document.getElementById('cartBadge');
const cartTotalValue = document.getElementById('cartTotalValue');
const btnCheckout = document.getElementById('btnCheckout');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutTotalValue = document.getElementById('checkoutTotalValue');
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const btnConfirmOrder = document.getElementById('btnConfirmOrder');
const successModal = document.getElementById('successModal');
const btnContinueShopping = document.getElementById('btnContinueShopping');

// Checkout Form Elements
const checkoutName = document.getElementById('checkoutName');
const checkoutPhone = document.getElementById('checkoutPhone');
const checkoutAddress = document.getElementById('checkoutAddress');

// Search Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const sortProducts = document.getElementById('sortProducts');

// Filter Elements
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const btnApplyFilter = document.getElementById('btnApplyFilter');
const brandCheckboxes = document.querySelectorAll('.brand-checkbox');
const categoryCheckboxes = document.querySelectorAll('.category-checkbox');

// Login Elements
const loginTrigger = document.getElementById('loginTrigger');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const btnLoginSubmit = document.getElementById('btnLoginSubmit');
const loginText = document.getElementById('loginText');
const showSignUpLink = document.getElementById('showSignUpLink');

// Sign Up Elements
const signUpModal = document.getElementById('signUpModal');
const closeSignUp = document.getElementById('closeSignUp');
const signUpName = document.getElementById('signUpName');
const signUpPhone = document.getElementById('signUpPhone');
const signUpAddress = document.getElementById('signUpAddress');
const signUpEmail = document.getElementById('signUpEmail');
const signUpPassword = document.getElementById('signUpPassword');
const btnSignUpSubmit = document.getElementById('btnSignUpSubmit');
const showLoginLink = document.getElementById('showLoginLink');

// User Profile Elements
const profileModal = document.getElementById('profileModal');
const closeProfile = document.getElementById('closeProfile');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const btnLogout = document.getElementById('btnLogout');
// Navigation Guideline Elements
const navGuidelineTrigger = document.getElementById('navGuidelineTrigger');
const footerNavTrigger = document.getElementById('footerNavTrigger');
const navModal = document.getElementById('navModal');
const closeNavModal = document.getElementById('closeNavModal');
const navFrom = document.getElementById('navFrom');
const navTo = document.getElementById('navTo');
const navFromSuggestions = document.getElementById('navFromSuggestions');
const navToSuggestions = document.getElementById('navToSuggestions');
const btnGetDirections = document.getElementById('btnGetDirections');

// Currency Converter Elements
const currencyConverterTrigger = document.getElementById('currencyConverterTrigger');
const currencyModal = document.getElementById('currencyModal');
const closeCurrencyModal = document.getElementById('closeCurrencyModal');
const convAmount = document.getElementById('convAmount');
const convFrom = document.getElementById('convFrom');
const convTo = document.getElementById('convTo');
const convSwap = document.getElementById('convSwap');
const convResult = document.getElementById('convResult');
const btnSetGlobalCurrency = document.getElementById('btnSetGlobalCurrency');

// Track Order Elements
const trackOrderTrigger = document.getElementById('trackOrderTrigger');
const trackOrderModal = document.getElementById('trackOrderModal');
const closeTrackOrder = document.getElementById('closeTrackOrder');
const trackOrderId = document.getElementById('trackOrderId');
const trackEmail = document.getElementById('trackEmail');
const btnTrackSubmit = document.getElementById('btnTrackSubmit');
const trackResultContainer = document.getElementById('trackResultContainer');
const trackResultDetails = document.getElementById('trackResultDetails');

// User State (Load registered users from local storage)
let users = JSON.parse(localStorage.getItem('comppoint_users')) || [];
let currentUser = JSON.parse(localStorage.getItem('comppoint_currentUser')) || null;

// --- INJECT DEMO DATA ---
// If there are no users at all, create a rich demo account for demonstration purposes
if (users.length === 0) {
    const demoUser = {
        name: "Demo User",
        email: "demo@computerpoint.com",
        password: "password123",
        orders: [
            {
                id: "#CP88231",
                date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
                total: "Rs. 327,000",
                address: "Office 402, Tech Plaza, Karachi",
                items: [
                    { title: "HP Victus 15 (Core i5 12th Gen)", quantity: 1, price: 185000 },
                    { title: "Samsung 24\" IPS Monitor", quantity: 2, price: 71000 }
                ]
            },
            {
                id: "#CP41902",
                date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days ago
                total: "Rs. 18,500",
                address: "House 12, Street 5, DHA Phase 6, Lahore",
                items: [
                    { title: "Logitech G Pro X Superlight", quantity: 1, price: 18500 }
                ]
            }
        ]
    };
    users.push(demoUser);
    localStorage.setItem('comppoint_users', JSON.stringify(users));

    // Auto-login the demo user immediately to demonstrate login activation
    currentUser = demoUser;
    localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));
}
// --- END DEMO DATA ---

// Custom Cursor Elements
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

// Initialize Custom Cursor
document.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.style.left = `${posX}px`;
    cursorOutline.style.top = `${posY}px`;
});

// Cursor Hover Effects
const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .product-card, .action-item');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        document.body.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovering');
    });
});

// Format Currency (Applies Live Exchange Rate)
const formatPrice = (priceInPKR) => {
    const rate = exchangeRates[currentCurrency] || 1;
    const convertedPrice = priceInPKR * rate;

    // Choose the right locale for formatting based on currency
    const locales = {
        PKR: 'en-PK',
        USD: 'en-US',
        EUR: 'de-DE',
        GBP: 'en-GB',
        AED: 'ar-AE',
        JPY: 'ja-JP',
        AUD: 'en-AU',
        CAD: 'en-CA',
        CHF: 'de-CH',
        CNY: 'zh-CN',
        INR: 'en-IN',
        OMR: 'ar-OM'
    };

    return new Intl.NumberFormat(locales[currentCurrency] || 'en-PK', {
        style: 'currency',
        currency: currentCurrency,
        maximumFractionDigits: currentCurrency === 'PKR' ? 0 : 2
    }).format(convertedPrice);
};

// Update entire UI to reflect new currency
function updateAllPrices() {
    const min = minPriceInput && minPriceInput.value ? parseFloat(minPriceInput.value) : null;
    const max = maxPriceInput && maxPriceInput.value ? parseFloat(maxPriceInput.value) : null;
    const selectedBrands = Array.from(brandCheckboxes || []).filter(cb => cb.checked).map(cb => cb.value);
    const selectedCategories = Array.from(categoryCheckboxes || []).filter(cb => cb.checked).map(cb => cb.value);
    renderProducts(searchInput ? searchInput.value : '', sortProducts ? sortProducts.value : 'default', min, max, selectedBrands, selectedCategories);
    updateCartUI();
    renderOrderHistory();
}

// (Old Currency Select Handlers Removed)

// Digital Clock Logic
function updateClock() {
    if (!digitalClock) return;
    const now = new Date();

    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };

    const pkTime = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Asia/Karachi' });
    const omTime = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Asia/Muscat' });
    const ukTime = now.toLocaleTimeString('en-US', { ...timeOptions, timeZone: 'Europe/London' });

    digitalClock.textContent = `PK: ${pkTime} | OM: ${omTime} | UK: ${ukTime}`;
}
setInterval(updateClock, 1000); // Update every second
updateClock(); // Initial call

// Pagination State
let currentPage = 1;
const itemsPerPage = 8;

// Render Products Grid
function renderProducts(searchQuery = '', sortOrder = 'default', minPrice = null, maxPrice = null, selectedBrands = [], selectedCategories = [], animatePage = false) {
    // Add transition exit class if animating
    if (animatePage) {
        productGrid.classList.add('page-transition-exit');
        setTimeout(() => {
            productGrid.classList.remove('page-transition-exit');
            executeRender(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, animatePage);
        }, 300); // Wait for exit animation
    } else {
        executeRender(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, animatePage);
    }
}

function executeRender(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, animatePage) {
    productGrid.innerHTML = '';

    // Add transition enter class if animating
    if (animatePage) {
        productGrid.classList.add('page-transition-enter');
        setTimeout(() => {
            productGrid.classList.remove('page-transition-enter');
        }, 400); // Remove after enter animation
    }

    // Filter by search query, price range, and selected brands
    let filteredProducts = products.filter(product => {
        let matchesSearch = true;
        let matchesPrice = true;
        let matchesBrand = true;

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const searchableText = `${product.title} ${product.category || ''} ${product.brand || ''} ${product.price}`.toLowerCase();
            matchesSearch = searchableText.includes(query);
        }

        if (minPrice !== null && product.price < minPrice) {
            matchesPrice = false;
        }

        if (maxPrice !== null && product.price > maxPrice) {
            matchesPrice = false;
        }

        if (selectedBrands.length > 0) {
            matchesBrand = selectedBrands.includes(product.brand);
        }

        let matchesCategory = true;
        if (selectedCategories.length > 0) {
            matchesCategory = selectedCategories.includes(product.category);
        }

        return matchesSearch && matchesPrice && matchesBrand && matchesCategory;
    });

    // Sort products
    if (sortOrder === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else {
        // Default: Sort by ID (original order)
        filteredProducts.sort((a, b) => a.id - b.id);
    }

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px 0; color: #888;">
                <h3>No products found matching "${searchQuery}"</h3>
            </div>
        `;
        document.getElementById('paginationContainer').style.display = 'none';
        return;
    }

    // Pagination Logic
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    paginatedProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.title}" class="product-img">
            </div>
            <div class="product-title" title="${product.title}">${product.title}</div>
            <div class="product-price">${formatPrice(product.price)}</div>
            <button class="btn-add-cart" onclick="addToCart(${product.id})">Add To Cart</button>
        `;
        productGrid.appendChild(card);
    });

    renderPaginationControls(totalPages, searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories);
}

// Render Pagination UI
function renderPaginationControls(totalPages, searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories) {
    const paginationContainer = document.getElementById('paginationContainer');
    const pageNumbersContainer = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');

    if (totalPages <= 1) {
        paginationContainer.style.display = 'none';
        return;
    }

    paginationContainer.style.display = 'flex';
    pageNumbersContainer.innerHTML = '';

    // Handle Prev Button
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, true);
        }
    };

    // Handle Next Button
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, true);
        }
    };

    // Render Page Numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageNum = document.createElement('div');
        pageNum.className = `page-num ${i === currentPage ? 'active' : ''}`;
        pageNum.textContent = i;
        pageNum.onclick = () => {
            if (currentPage !== i) {
                currentPage = i;
                renderProducts(searchQuery, sortOrder, minPrice, maxPrice, selectedBrands, selectedCategories, true);
            }
        };
        pageNumbersContainer.appendChild(pageNum);
    }
}

// Helper to get active filters
function getActiveFilters() {
    const min = minPriceInput.value ? parseFloat(minPriceInput.value) : null;
    const max = maxPriceInput.value ? parseFloat(maxPriceInput.value) : null;
    const selectedBrands = Array.from(brandCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    return { min, max, selectedBrands, selectedCategories };
}

// Sorting logic
sortProducts.addEventListener('change', (e) => {
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(searchInput.value, e.target.value, min, max, selectedBrands, selectedCategories);
});

// Automatic Horizontal Scrolling
let autoScrollInterval;

function startAutoScroll() {
    stopAutoScroll(); // Clear any existing interval
    autoScrollInterval = setInterval(() => {
        const nextBtn = document.getElementById('nextPage');
        if (nextBtn && nextBtn.offsetParent !== null) { // if next button is visible
            if (!nextBtn.disabled) {
                nextBtn.click();
            } else {
                // We reached the end, loop back to the first page
                const firstPageNum = document.querySelector('.page-num');
                if (firstPageNum) {
                    firstPageNum.click();
                }
            }
        }
    }, 3000); // 3 seconds
}

function stopAutoScroll() {
    if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
    }
}

// Pause scrolling removed to ensure the user always sees it functioning
const mainContentArea = document.querySelector('.main-content');

// Search Listeners
searchBtn.addEventListener('click', () => {
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
});

searchInput.addEventListener('keyup', (e) => {
    // Real-time filtering
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(e.target.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
});

// Price Filter Logic
btnApplyFilter.addEventListener('click', () => {
    const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
    renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
});

// Brand Filter Logic
brandCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
        const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
        renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
    });
});

// Category Filter Logic
if (typeof categoryCheckboxes !== 'undefined') {
    categoryCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            const { min, max, selectedBrands, selectedCategories } = getActiveFilters();
            renderProducts(searchInput.value, sortProducts.value, min, max, selectedBrands, selectedCategories);
        });
    });
}

// Authentication Handlers
loginTrigger.addEventListener('click', () => {
    if (currentUser) {
        // Open Profile Modal if logged in
        profileName.textContent = currentUser.name;
        profileEmail.textContent = currentUser.email;
        renderOrderHistory();
        profileModal.classList.add('active');
    } else {
        // Open Login Modal if logged out
        loginModal.classList.add('active');
    }
});

closeProfile.addEventListener('click', () => {
    profileModal.classList.remove('active');
});

btnLogout.addEventListener('click', () => {
    if (confirm(`Logged in as ${currentUser.name}\nDo you want to logout?`)) {
        currentUser = null;
        localStorage.removeItem('comppoint_currentUser');
        updateUserUI();
        profileModal.classList.remove('active');
        alert("You have been logged out.");
    }
});

btnContactSupport.addEventListener('click', () => {
    if (currentUser) {
        const adminEmail = "admin@computerpoint.com";
        const subject = encodeURIComponent(`Support Request from ${currentUser.name}`);
        const body = encodeURIComponent(`Hi Computer Point Management,\n\nI need some assistance.\n\nMy Account Email: ${currentUser.email}\nName: ${currentUser.name}\n\n[Please type your message here...]`);

        window.location.href = `mailto:${adminEmail}?subject=${subject}&body=${body}`;
    }
});

closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

showSignUpLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    signUpModal.classList.add('active');
});

closeSignUp.addEventListener('click', () => {
    signUpModal.classList.remove('active');
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    signUpModal.classList.remove('active');
    loginModal.classList.add('active');
});

// Sign Up Logic
btnSignUpSubmit.addEventListener('click', () => {
    const name = signUpName.value.trim();
    const phone = signUpPhone.value.trim();
    const address = signUpAddress.value.trim();
    const email = signUpEmail.value.trim();
    const password = signUpPassword.value.trim();

    if (!name || !phone || !address || !email || !password) {
        alert("Please fill in all fields to register.");
        return;
    }

    // Check if user already exists
    if (users.some(u => u.email === email)) {
        alert("An account with this email already exists! Please login instead.");
        return;
    }

    // Register user (with an empty order history array)
    const newUser = { name, phone, address, email, password, orders: [] };
    users.push(newUser);
    localStorage.setItem('comppoint_users', JSON.stringify(users));

    // Auto login
    currentUser = newUser;
    localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));

    signUpModal.classList.remove('active');
    updateUserUI();

    // Clear form
    signUpName.value = '';
    signUpPhone.value = '';
    signUpAddress.value = '';
    signUpEmail.value = '';
    signUpPassword.value = '';

    alert("Account created successfully! You are now logged in.");
});

// Sign In Logic
btnLoginSubmit.addEventListener('click', () => {
    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();

    if (!email || !password) {
        alert("Please enter both email and password.");
        return;
    }

    // Validate credentials
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));

        loginModal.classList.remove('active');
        updateUserUI();

        // Clear form
        loginEmail.value = '';
        loginPassword.value = '';

        alert(`Welcome back, ${user.name}!`);
    } else {
        alert("Invalid email or password. Please try again.");
    }
});

function updateUserUI() {
    if (currentUser) {
        // Just extract the first name
        const firstName = currentUser.name.split(' ')[0];
        loginText.textContent = `Hi, ${firstName}`;
    } else {
        loginText.textContent = "Login";
    }
}

function renderOrderHistory() {
    orderHistoryContainer.innerHTML = '';

    if (!currentUser || !currentUser.orders || currentUser.orders.length === 0) {
        orderHistoryContainer.innerHTML = '<p class="text-muted text-center" style="padding: 20px 0;">No past orders found.</p>';
        return;
    }

    // Sort orders by date descending (newest first)
    const sortedOrders = [...currentUser.orders].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedOrders.forEach(order => {
        const orderDiv = document.createElement('div');
        orderDiv.style.border = '1px solid var(--color-border)';
        orderDiv.style.borderRadius = 'var(--border-radius)';
        orderDiv.style.padding = '15px';
        orderDiv.style.marginBottom = '15px';
        orderDiv.style.backgroundColor = '#f9f9f9';

        const dateString = new Date(order.date).toLocaleDateString(undefined, {
            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        let itemsHtml = '<ul style="padding-left: 20px; font-size: 0.9rem; margin: 10px 0;">';
        order.items.forEach(item => {
            itemsHtml += `<li>${item.quantity}x ${item.title}</li>`;
        });
        itemsHtml += '</ul>';

        orderDiv.innerHTML = `
            <div style="display: flex; justify-content: space-between; font-weight: bold; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 5px;">
                <span>Order ${order.id}</span>
                <span style="color: #d90000;">${order.total}</span>
            </div>
            <div class="text-muted text-small">${dateString}</div>
            ${itemsHtml}
            <div class="text-small"><strong>Delivered to:</strong> ${order.address}</div>
        `;

        orderHistoryContainer.appendChild(orderDiv);
    });
}

// Add to Cart
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.product.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product: product, quantity: 1 });
    }

    saveCart();
    updateCartUI();

    // Auto open cart on add
    cartModal.classList.add('active');
};

// Change Quantity
window.changeQuantity = (index, delta) => {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
};

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('comppoint_cart', JSON.stringify(cart));
}

// Remove from Cart
window.removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
};

// Update Cart UI
function updateCartUI() {
    // Update Badge
    cartBadge.textContent = cart.length;

    // Update Items List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-muted" style="margin-top: 50px;">Your cart is empty.</p>';
        btnCheckout.disabled = true;
    } else {
        btnCheckout.disabled = false;
        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.product.title}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                    <div class="cart-item-price">${formatPrice(item.product.price * item.quantity)}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    cartTotalValue.textContent = formatPrice(total);
}

// Event Listeners for Modals
cartTrigger.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// Open Checkout from Cart
btnCheckout.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Pre-fill checkout form if user is logged in
    if (currentUser) {
        checkoutName.value = currentUser.name || '';
        checkoutPhone.value = currentUser.phone || '';
        checkoutAddress.value = currentUser.address || '';
    }

    cartModal.classList.remove('active');

    // Update Checkout Total
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    checkoutTotalValue.textContent = formatPrice(total);

    checkoutModal.classList.add('active');
});

closeCheckout.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

// Handle Payment Method Switching
paymentOptions.forEach(option => {
    option.addEventListener('change', (e) => {
        // Hide all details
        document.querySelectorAll('.payment-details').forEach(el => el.classList.remove('active'));
        // Show selected
        const targetId = 'details-' + e.target.value;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            targetEl.classList.add('active');
        }
    });
});

// Handle Order Confirmation
btnConfirmOrder.addEventListener('click', () => {
    // Form Validation
    const name = checkoutName.value.trim();
    const phone = checkoutPhone.value.trim();
    const address = checkoutAddress.value.trim();

    if (!name || !phone || !address) {
        alert("Please fill in your complete name, phone, and delivery address to proceed.");
        return;
    }

    checkoutModal.classList.remove('active');

    // Generate random order ID
    const orderId = '#CP' + Math.floor(10000 + Math.random() * 90000);
    document.getElementById('orderIdDisplay').textContent = orderId;

    successModal.classList.add('active');

    // --- Save Order History if Logged In ---
    if (currentUser) {
        if (!currentUser.orders) {
            currentUser.orders = [];
        }

        const orderRecord = {
            id: orderId,
            date: new Date().toISOString(),
            total: cartTotalValue.textContent,
            address: address,
            items: cart.map(item => ({
                title: item.product.title,
                quantity: item.quantity,
                price: item.product.price
            }))
        };

        currentUser.orders.push(orderRecord);

        // Update user in the global users array and save back to local storage
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            users[userIndex] = currentUser;
        }

        localStorage.setItem('comppoint_currentUser', JSON.stringify(currentUser));
        localStorage.setItem('comppoint_users', JSON.stringify(users));
    }

    // --- Build Notification Message ---
    const orderTotal = cartTotalValue.textContent;
    let itemsText = '';
    cart.forEach(item => {
        itemsText += `- ${item.quantity}x ${item.product.title}\n`;
    });

    const messageBody = `*New Order ${orderId}*\n\n` +
        `*Customer Details*\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Address: ${address}\n\n` +
        `*Order Summary*\n${itemsText}\n` +
        `*Total Amout*: ${orderTotal}\n\n` +
        `Thank you for shopping with Computer Point!`;

    // 1. Simulate Email Alert
    console.log("--- DISPATCHING EMAIL ALERT ---");
    console.log("To: admin@computerpoint.com");
    console.log("Subject: " + orderId + " Received");
    console.log(messageBody);
    alert(`An email confirmation for ${orderId} has been simulated and logged to the console.`);

    // 2. WhatsApp Alert Redirect
    // Delay slightly to let the UI update and user see success modal
    setTimeout(() => {
        if (confirm("Do you want to send your order details to us via WhatsApp now to speed up processing?")) {
            const encodedMessage = encodeURIComponent(messageBody);
            // Replace with the actual business WhatsApp number (international format without +)
            const waNumber = "96893879843";
            window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank');
        }
    }, 1500);

    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();

    // Clear form
    checkoutName.value = '';
    checkoutPhone.value = '';
    checkoutAddress.value = '';
});

// Navigation Guideline Modal Logic
if (navGuidelineTrigger) {
    navGuidelineTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        navModal.classList.add('active');
    });
}

if (footerNavTrigger) {
    footerNavTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        navModal.classList.add('active');
    });
}

if (closeNavModal) {
    closeNavModal.addEventListener('click', () => {
        navModal.classList.remove('active');
    });
}

// Track Order Modal Logic
if (trackOrderTrigger) {
    trackOrderTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        trackResultContainer.style.display = 'none'; // hide previous results
        trackOrderModal.classList.add('active');
    });
}

if (closeTrackOrder) {
    closeTrackOrder.addEventListener('click', () => {
        trackOrderModal.classList.remove('active');
    });
}

if (btnTrackSubmit) {
    btnTrackSubmit.addEventListener('click', () => {
        const orderId = trackOrderId.value.trim();
        const email = trackEmail.value.trim();

        if (!orderId || !email) {
            alert('Please enter both Order ID and Email to track your order.');
            return;
        }

        // Simulate fetching order status
        btnTrackSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Tracking...';
        btnTrackSubmit.disabled = true;

        setTimeout(() => {
            btnTrackSubmit.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Track Status';
            btnTrackSubmit.disabled = false;

            trackResultContainer.style.display = 'block';

            // Generate a realistic but randomized status for demonstration
            const statuses = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

            let color = 'var(--color-primary)';
            if (randomStatus === 'Delivered') color = '#28a745';
            else if (randomStatus === 'Shipped' || randomStatus === 'Out for Delivery') color = '#17a2b8';
            else color = '#ffc107'; // Processing

            trackResultDetails.innerHTML = `
                <p><strong>Order ID:</strong> ${orderId}</p>
                <div style="margin-top: 15px; padding: 15px; background-color: white; border-left: 4px solid ${color}; border-radius: 4px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                    <p style="margin: 0; font-size: 1.1rem;"><strong>Current Status:</strong> <span style="color: ${color};">${randomStatus}</span></p>
                    <p class="text-small text-muted" style="margin-top: 5px;"><i class="fa-regular fa-clock"></i> Last updated: ${new Date().toLocaleString()}</p>
                    ${randomStatus === 'Shipped' ? '<p class="text-small" style="margin-top: 10px;">Your order is on the way. Expected delivery: Tomorrow.</p>' : ''}
                </div>
            `;
        }, 1200); // 1.2s delay to simulate network request
    });
}

if (btnGetDirections) {
    btnGetDirections.addEventListener('click', () => {
        const fromAddress = navFrom.value.trim();
        const toAddress = navTo.value.trim();

        if (!fromAddress) {
            alert('Please enter your starting location.');
            return;
        }
        if (!toAddress) {
            alert('Please enter your destination.');
            return;
        }

        // Use Google Maps driving directions API
        const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(fromAddress)}&destination=${encodeURIComponent(toAddress)}`;
        window.open(url, '_blank');

        // Hide modal
        navModal.classList.remove('active');
    });
}

// Currency Converter Modal Logic
if (currencyConverterTrigger) {
    currencyConverterTrigger.addEventListener('click', (e) => {
        e.preventDefault();

        // Defaults
        convFrom.value = currentCurrency;
        convTo.value = 'USD';

        currencyModal.classList.add('active');
        calculateConversion();
    });
}

if (closeCurrencyModal) {
    closeCurrencyModal.addEventListener('click', () => {
        currencyModal.classList.remove('active');
    });
}

function calculateConversion() {
    if (!convAmount || !convFrom || !convTo || !convResult) return;

    const amount = parseFloat(convAmount.value) || 0;
    const fromCurr = convFrom.value;
    const toCurr = convTo.value;

    // Using our exchangeRates object relative to PKR
    const rateFrom = exchangeRates[fromCurr] || 1;
    const rateTo = exchangeRates[toCurr] || 1;

    // Formula: (Amount / RateFrom) * RateTo
    // Since rates are 1 PKR = Rate[Currency]
    // Value in PKR = Amount / RateFrom
    // Value in Target = (Amount / RateFrom) * RateTo
    const converted = (amount / rateFrom) * rateTo;

    // Format the result
    const locales = {
        PKR: 'en-PK', USD: 'en-US', EUR: 'de-DE', GBP: 'en-GB', AED: 'ar-AE',
        JPY: 'ja-JP', AUD: 'en-AU', CAD: 'en-CA', CHF: 'de-CH', CNY: 'zh-CN', INR: 'en-IN', OMR: 'ar-OM'
    };

    convResult.textContent = new Intl.NumberFormat(locales[toCurr] || 'en-PK', {
        style: 'currency',
        currency: toCurr,
        maximumFractionDigits: 2
    }).format(converted);
}

[convAmount, convFrom, convTo].forEach(el => {
    if (el) el.addEventListener('input', calculateConversion);
    if (el) el.addEventListener('change', calculateConversion);
});

if (convSwap) {
    convSwap.addEventListener('click', () => {
        const temp = convFrom.value;
        convFrom.value = convTo.value;
        convTo.value = temp;
        calculateConversion();
    });
}

// Ensure global currency update triggers when they click "Set as store currency"
if (btnSetGlobalCurrency) {
    btnSetGlobalCurrency.addEventListener('click', () => {
        currentCurrency = convTo.value;
        localStorage.setItem('comppoint_currency', currentCurrency);
        updateAllPrices();
        currencyModal.classList.remove('active');
        alert(`Store prices successfully converted to ${currentCurrency}!`);
    });
}

// Custom OpenStreetMap (Nominatim) Autocomplete Logic
function setupAutocomplete(inputElement, suggestionsElement) {
    if (!inputElement || !suggestionsElement) return;

    let timeoutId = null;

    inputElement.addEventListener('input', () => {
        clearTimeout(timeoutId);
        const query = inputElement.value.trim();

        if (query.length < 3) {
            suggestionsElement.classList.remove('active');
            return;
        }

        timeoutId = setTimeout(async () => {
            try {
                // Fetch from Nominatim (Free, no API key required)
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`);
                const data = await res.json();

                suggestionsElement.innerHTML = '';
                if (data && data.length > 0) {
                    data.forEach(place => {
                        const li = document.createElement('li');
                        li.className = 'autocomplete-item';
                        li.innerHTML = `<strong>${place.display_name.split(',')[0]}</strong> <br> <span class="text-small text-muted">${place.display_name}</span>`;

                        li.addEventListener('click', () => {
                            inputElement.value = place.display_name;
                            suggestionsElement.classList.remove('active');
                        });

                        suggestionsElement.appendChild(li);
                    });
                    suggestionsElement.classList.add('active');
                } else {
                    suggestionsElement.classList.remove('active');
                }
            } catch (err) {
                console.error('Autocomplete fetch error:', err);
            }
        }, 500); // 500ms debounce
    });

    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target !== inputElement && e.target !== suggestionsElement && !suggestionsElement.contains(e.target)) {
            suggestionsElement.classList.remove('active');
        }
    });

    // Show suggestions on focus if there's text
    inputElement.addEventListener('focus', () => {
        if (inputElement.value.length >= 3 && suggestionsElement.children.length > 0) {
            suggestionsElement.classList.add('active');
        }
    });
}

setupAutocomplete(navFrom, navFromSuggestions);
setupAutocomplete(navTo, navToSuggestions);

btnContinueShopping.addEventListener('click', () => {
    successModal.classList.remove('active');
});

// Dew Drops Effect
function createDewDrop() {
    const container = document.getElementById('dew-drops-container');
    if (!container) return;

    const drop = document.createElement('div');
    drop.classList.add('dew-drop');

    // Randomize properties
    const size = Math.random() * 20 + 5; // Size between 5px and 25px
    const left = Math.random() * 100; // Random horizontal position
    const duration = Math.random() * 2 + 1.5; // Random fall duration (1.5s - 3.5s)
    const delay = Math.random() * 2; // Random start delay

    drop.style.width = `${size}px`;
    drop.style.height = `${size}px`;
    drop.style.left = `${left}vw`;
    drop.style.animationDuration = `${duration}s`;
    drop.style.animationDelay = `${delay}s`;

    // Remove drop after animation to prevent DOM bloat
    setTimeout(() => {
        drop.remove();
    }, (duration + delay) * 1000);

    container.appendChild(drop);
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    // Fire up the currency fetch
    await fetchExchangeRates();

    // Pre-fill a demo cart item if cart is empty on initialization
    if (cart.length === 0 && products.length > 0) {
        cart.push({ product: products[0], quantity: 1 });
        saveCart();
    }

    renderProducts();
    updateCartUI();
    updateUserUI(); // Restore user login state if it exists

    // Start Dew Drops
    setInterval(createDewDrop, 150); // Create a new drop every 150ms

    // Start Auto Scroll
    startAutoScroll();
});
