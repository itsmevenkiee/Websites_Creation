/* ==========================================================================
   MUNAFF SEWING - Application Logic & Interactive State Engine
   ========================================================================== */

// --- 1. Technical Spares Inventory Database (Mock JSON Engine) ---
const SPARES_DATABASE = [
    {
        id: 1,
        partNo: "229-21605",
        name: "Standard Rotary Hook Assembly",
        category: "hooks",
        brand: "juki",
        machine: "lockstitch",
        grade: "Premium GCr15 Steel",
        price: 24.50,
        wearRating: 98,
        hardness: "62 HRC",
        icon: "fa-dharmachakra",
        compat: "DDL-8700, DDL-9000A/B",
        desc: "Precision balanced rotary hook designed for high-speed single needle lockstitch machines. Eliminates thread slippage and heat tension spikes."
    },
    {
        id: 2,
        partNo: "B1524-012-000",
        name: "Teflon Standard Presser Foot",
        category: "presser",
        brand: "juki",
        machine: "lockstitch",
        grade: "PTFE DuPont Coated",
        price: 8.75,
        wearRating: 94,
        hardness: "N/A (Coated)",
        icon: "fa-shield",
        compat: "DDL-8700, A4, S-7200",
        desc: "Designed for sewing heavy vinyl, leather, canvas, and laminated materials without stickiness. Smooth feed surface prevents friction scuffing."
    },
    {
        id: 3,
        partNo: "Organ-DPX5-14",
        name: "Organ Industrial Needle Set (Size 14/90)",
        category: "needles",
        brand: "singer",
        machine: "lockstitch",
        grade: "Titanium Coated Organ",
        price: 12.00,
        wearRating: 96,
        hardness: "65 HRC",
        icon: "fa-syringe",
        compat: "Universal Industrial Systems",
        desc: "Engineered with reinforced needles for high penetration speed. Ideal for standard shirts, suits, and medium textiles."
    },
    {
        id: 4,
        partNo: "110-38759",
        name: "Heavy Duty Feed Dog (3-Row)",
        category: "presser",
        brand: "juki",
        machine: "lockstitch",
        grade: "High Temper Steel",
        price: 14.20,
        wearRating: 92,
        hardness: "58 HRC",
        icon: "fa-ring",
        compat: "DDL-5550, DDL-8700H",
        desc: "Carbide hardened 3-row feed dog for heavy-duty denim and canvas work. Ensures straight feed alignment and avoids material gathering."
    },
    {
        id: 5,
        partNo: "277015",
        name: "Pegasus 4-Thread Overlock Looper Set",
        category: "hooks",
        brand: "pegasus",
        machine: "overlock",
        grade: "Tungsten Alloy",
        price: 38.00,
        wearRating: 97,
        hardness: "64 HRC",
        icon: "fa-dharmachakra",
        compat: "EX-5214, M700, Jack E4",
        desc: "Lower & upper looper set matching original Pegasus engineering. Ground tips guarantee smooth yarn looping at speeds up to 8,500 SPM."
    },
    {
        id: 6,
        partNo: "S02637-001",
        name: "Brother Thread Trimmer Blade Kit",
        category: "knives",
        brand: "brother",
        machine: "lockstitch",
        grade: "Strong-H Steel Mark",
        price: 19.50,
        wearRating: 99,
        hardness: "66 HRC",
        icon: "fa-scissors",
        compat: "S-7200A, S-7300A Nexio",
        desc: "Super high wear counter-blade and moving knife unit. Ensures clean tail thread trims with minimum fuzzing or pull-out."
    },
    {
        id: 7,
        partNo: "M982-A",
        name: "Right-Angle Double Folder Binder (26mm)",
        category: "attachments",
        brand: "jack",
        machine: "interlock",
        grade: "Stainless Steel 304",
        price: 45.00,
        wearRating: 95,
        hardness: "N/A",
        icon: "fa-folder-open",
        compat: "W500 flatlock, Jack W4",
        desc: "Folds strips of bias tape or knit fabric twice, hem-finishing standard collars, necklines, and pocket trims with industrial speed."
    },
    {
        id: 8,
        partNo: "135-22003",
        name: "Needle Bar Assembly with Needle Clamp",
        category: "needles",
        brand: "juki",
        machine: "lockstitch",
        grade: "Precision Ground Chrome",
        price: 22.00,
        wearRating: 96,
        hardness: "60 HRC",
        icon: "fa-screwdriver-wrench",
        compat: "DDL-8700, DDL-8700-7",
        desc: "Hardened steel needle bar featuring a built-in needle thread guide screw slot. Keeps needle orientation dead straight under load."
    },
    {
        id: 9,
        partNo: "229-45356",
        name: "Thread Tension Release Disc Set",
        category: "needles",
        brand: "juki",
        machine: "lockstitch",
        grade: "Brass & Spring Nickel",
        price: 9.80,
        wearRating: 90,
        hardness: "N/A",
        icon: "fa-compass-drafting",
        compat: "DDL-8700, A4, S-7200",
        desc: "Tension check spring, release disk, and knurled dial assembly. Provides exact thread pressure settings for heavy denim to fine silks."
    },
    {
        id: 10,
        partNo: "S2378-001",
        name: "Brother Moving Knife (Fixed / Shear)",
        category: "knives",
        brand: "brother",
        machine: "buttonhole",
        grade: "Industrial Diamond Edge",
        price: 29.90,
        wearRating: 99,
        hardness: "68 HRC",
        icon: "fa-scissors",
        compat: "HE-800A/B, Jack JK-T1790",
        desc: "High-grade alloy cutting blade replacement for automatic computerized buttonholers. Guarantees neat buttonhole slits."
    }
];

// --- 2. State Controller Variables ---
let appState = {
    cart: [],
    catalogFilters: {
        brand: "all",
        machine: "all",
        category: "all",
        searchQuery: ""
    },
    activeTab: "all",
    sortMode: "default"
};

// --- 3. DOM Element Caching ---
const DOM = {
    // Header
    mainHeader: document.querySelector(".main-header"),
    btnToggleSearch: document.getElementById("btnToggleSearch"),
    dropdownSearchBar: document.getElementById("dropdownSearchBar"),
    headerSearchInput: document.getElementById("headerSearchInput"),
    btnCloseSearch: document.getElementById("btnCloseSearch"),
    btnMobileMenu: document.getElementById("btnMobileMenu"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    btnCloseDrawer: document.getElementById("btnCloseDrawer"),
    drawerLinks: document.querySelectorAll(".drawer-link"),
    navLinks: document.querySelectorAll(".nav-link"),
    
    // Quick Finder Widget
    brandSelect: document.getElementById("brandSelect"),
    machineTypeSelect: document.getElementById("machineTypeSelect"),
    partCategorySelect: document.getElementById("partCategorySelect"),
    btnRunLocator: document.getElementById("btnRunLocator"),
    
    // Part Explorer SVG
    svgNodes: document.querySelectorAll(".interactive-node"),
    consoleWelcomeMsg: document.getElementById("consoleWelcomeMsg"),
    consoleDetailsContainer: document.getElementById("consoleDetailsContainer"),
    consolePartName: document.getElementById("consolePartName"),
    consolePartStatus: document.getElementById("consolePartStatus"),
    consolePartNo: document.getElementById("consolePartNo"),
    consolePartMaterial: document.getElementById("consolePartMaterial"),
    consolePartHardness: document.getElementById("consolePartHardness"),
    consolePartTolerance: document.getElementById("consolePartTolerance"),
    consolePartBrand: document.getElementById("consolePartBrand"),
    consolePartPrice: document.getElementById("consolePartPrice"),
    consolePartWear: document.getElementById("consolePartWear"),
    consolePartWearPercent: document.getElementById("consolePartWearPercent"),
    btnConsoleAddToCart: document.getElementById("btnConsoleAddToCart"),
    btnConsoleFilterCatalog: document.getElementById("btnConsoleFilterCatalog"),
    
    // Catalog
    catalogSearchInput: document.getElementById("catalogSearchInput"),
    catalogSortSelect: document.getElementById("catalogSortSelect"),
    tabBtns: document.querySelectorAll(".tab-btn"),
    productsGrid: document.getElementById("productsGrid"),
    catalogEmptyState: document.getElementById("catalogEmptyState"),
    btnClearFiltersBtn: document.getElementById("btnClearFiltersBtn"),
    
    // Cart Slide Out
    btnOpenCart: document.getElementById("btnOpenCart"),
    cartSidebar: document.getElementById("cartSidebar"),
    btnCloseCart: document.getElementById("btnCloseCart"),
    cartItemsList: document.getElementById("cartItemsList"),
    cartEmptyMsg: document.getElementById("cartEmptyMsg"),
    cartFooter: document.getElementById("cartFooter"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartCountBadge: document.getElementById("cartCountBadge"),
    btnShopNow: document.getElementById("btnShopNow"),
    btnSubmitCartInquiry: document.getElementById("btnSubmitCartInquiry"),
    
    // Modals
    modalBackdrop: document.getElementById("modalBackdrop"),
    btnModalClose: document.getElementById("btnModalClose"),
    btnModalOk: document.getElementById("btnModalOk"),
    modalRefCode: document.getElementById("modalRefCode"),
    modalItemCount: document.getElementById("modalItemCount"),
    modalEstPrice: document.getElementById("modalEstPrice"),
    
    // RFQ Form
    rfqForm: document.getElementById("rfqForm"),
    btnSubmitRFQ: document.getElementById("btnSubmitRFQ"),
    
    // Shortcut filters in footer
    footerShortcuts: document.querySelectorAll(".cat-filter-shortcut"),
    logoLink: document.getElementById("logoLink")
};

// --- 4. Application Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    // Generate all products on load
    renderCatalog();
    
    // Initialize Navigation Listeners
    setupNavListeners();
    
    // Initialize Search & Filter Listeners
    setupFilterListeners();
    
    // Initialize Part Explorer Node Click Listeners
    setupExplorerListeners();
    
    // Initialize Shopping Cart Listeners
    setupCartListeners();
    
    // Initialize RFQ Form Listeners
    setupRFQFormListener();
    
    // Header Scroll Trigger Effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            DOM.mainHeader.classList.add("scrolled");
        } else {
            DOM.mainHeader.classList.remove("scrolled");
        }
    });

    // Initialize Auto-Increment Count Mock stats on landing about section
    animateStats();
});

// --- 5. Navigation & Sidebar Control ---
function setupNavListeners() {
    // Nav menu items smooth scroll and active status
    const allLinks = [...DOM.navLinks, ...DOM.drawerLinks];
    allLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetSecId = link.getAttribute("data-sec");
            const targetSection = document.getElementById(targetSecId);
            
            // Close mobile menu drawer if open
            DOM.mobileDrawer.classList.remove("open");
            
            if (targetSection) {
                const headerOffset = 90;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
                
                // Set active in nav menu visually
                DOM.navLinks.forEach(nl => nl.classList.remove("active"));
                link.classList.add("active");
            }
        });
    });

    // Mobile menu drawer open
    DOM.btnMobileMenu.addEventListener("click", () => {
        DOM.mobileDrawer.classList.add("open");
    });

    // Mobile menu drawer close
    DOM.btnCloseDrawer.addEventListener("click", () => {
        DOM.mobileDrawer.classList.remove("open");
    });

    // Logo Click triggers top scroll
    DOM.logoLink.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        DOM.navLinks.forEach(nl => nl.classList.remove("active"));
        DOM.navLinks[0].classList.add("active");
    });
}

// --- 6. Search Bar & Drawer Controls ---
DOM.btnToggleSearch.addEventListener("click", () => {
    DOM.dropdownSearchBar.classList.toggle("show");
    if (DOM.dropdownSearchBar.classList.contains("show")) {
        DOM.headerSearchInput.focus();
    }
});

DOM.btnCloseSearch.addEventListener("click", () => {
    DOM.dropdownSearchBar.classList.remove("show");
    DOM.headerSearchInput.value = "";
    appState.catalogFilters.searchQuery = "";
    renderCatalog();
});

// Sync header search bar with catalog view search bar
DOM.headerSearchInput.addEventListener("keyup", (e) => {
    const val = e.target.value;
    DOM.catalogSearchInput.value = val;
    appState.catalogFilters.searchQuery = val;
    renderCatalog();
});

// --- 7. Part Exploded View Explorer Interactive Logic ---
function setupExplorerListeners() {
    DOM.svgNodes.forEach(node => {
        node.addEventListener("click", () => {
            // Remove active style from all nodes
            DOM.svgNodes.forEach(n => n.classList.remove("active-explorer-node"));
            
            // Highlight clicked node
            node.classList.add("active-explorer-node");
            
            const partKey = node.getAttribute("data-part");
            loadPartExplorerDetails(partKey);
        });
    });

    // Hook filter action from inside the explorer console card
    DOM.btnConsoleFilterCatalog.addEventListener("click", () => {
        const cat = DOM.btnConsoleFilterCatalog.getAttribute("data-cat");
        if (cat) {
            // Activate Tab
            appState.activeTab = cat;
            DOM.tabBtns.forEach(btn => {
                btn.classList.remove("active");
                if (btn.getAttribute("data-filter") === cat) {
                    btn.classList.add("active");
                }
            });
            
            // Clear other search text to ensure results visible
            DOM.catalogSearchInput.value = "";
            appState.catalogFilters.searchQuery = "";
            
            renderCatalog();
            
            // Scroll to catalog
            showNotification("Successfully isolated Category inside Catalog!", "info");
            
            const targetSection = document.getElementById("catalog");
            const headerOffset = 90;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
    });

    // Add item directly to cart from explorer console
    DOM.btnConsoleAddToCart.addEventListener("click", () => {
        const partId = parseInt(DOM.btnConsoleAddToCart.getAttribute("data-id"));
        const matchedItem = SPARES_DATABASE.find(item => item.id === partId);
        if (matchedItem) {
            addToCart(matchedItem);
        }
    });
}

function loadPartExplorerDetails(partKey) {
    let partDatabaseId = 1;
    let materialStr = "Chrome Molybdenum Carbon Steel";
    let toleranceStr = "<0.005mm maximum displacement";
    
    switch (partKey) {
        case "needle-bar":
            partDatabaseId = 8;
            materialStr = "Precision Hard Ground High Carbon Rod";
            toleranceStr = "<0.004mm straightness alignment";
            break;
        case "presser-foot":
            partDatabaseId = 2;
            materialStr = "Nickel plated steel body with Virgin DuPont PTFE Teflon shoe";
            toleranceStr = "Flat pressure distribution under 10kg load";
            break;
        case "rotary-hook":
            partDatabaseId = 1;
            materialStr = "Chrome Plated GCr15 High-Speed Carbide Steel";
            toleranceStr = "<0.003mm axial needle clearance tolerance";
            break;
        case "tensioner":
            partDatabaseId = 9;
            materialStr = "Tempered Piano Steel tension wire and cold-rolled steel discs";
            toleranceStr = "Micro-adjustable thread tension increments";
            break;
        case "takeup":
            partDatabaseId = 10; // knife placeholder or dummy
            materialStr = "Forged aluminum alloy core / steel joint pivot";
            toleranceStr = "Ultra light mass for 8,500 rpm mechanical speed";
            break;
    }
    
    const dbItem = SPARES_DATABASE.find(item => item.id === partDatabaseId) || SPARES_DATABASE[0];
    
    // Inject values into console DOM
    DOM.consoleWelcomeMsg.classList.add("hidden");
    DOM.consoleDetailsContainer.classList.remove("hidden");
    
    DOM.consolePartName.innerText = dbItem.name;
    DOM.consolePartNo.innerText = dbItem.partNo;
    DOM.consolePartBrand.innerText = dbItem.brand.toUpperCase() + ", Universal Compat";
    DOM.consolePartPrice.innerText = `$${dbItem.price.toFixed(2)}`;
    DOM.consolePartWear.style.width = `${dbItem.wearRating}%`;
    DOM.consolePartWearPercent.innerText = `${dbItem.wearRating}% / Superior Performance Grade`;
    DOM.consolePartHardness.innerText = dbItem.hardness;
    DOM.consolePartMaterial.innerText = materialStr;
    DOM.consolePartTolerance.innerText = toleranceStr;
    
    // Store id on add cart button inside console
    DOM.btnConsoleAddToCart.setAttribute("data-id", dbItem.id);
    // Store category on filter shortcut button inside console
    DOM.btnConsoleFilterCatalog.setAttribute("data-cat", dbItem.category);
}

// --- 8. Product Catalog Render, Search & Sorting Logic ---
function renderCatalog() {
    let itemsToRender = [...SPARES_DATABASE];
    
    // Category Tabs filter
    if (appState.activeTab !== "all") {
        itemsToRender = itemsToRender.filter(item => item.category === appState.activeTab);
    }
    
    // Brand Widget Filter
    if (appState.catalogFilters.brand !== "all") {
        itemsToRender = itemsToRender.filter(item => item.brand === appState.catalogFilters.brand);
    }

    // Machine Type Widget Filter
    if (appState.catalogFilters.machine !== "all") {
        itemsToRender = itemsToRender.filter(item => item.machine === appState.catalogFilters.machine);
    }
    
    // Category Selector Widget Filter
    if (appState.catalogFilters.category !== "all") {
        itemsToRender = itemsToRender.filter(item => item.category === appState.catalogFilters.category);
    }
    
    // Search String Filter
    if (appState.catalogFilters.searchQuery.trim() !== "") {
        const query = appState.catalogFilters.searchQuery.toLowerCase().trim();
        itemsToRender = itemsToRender.filter(item => {
            return item.name.toLowerCase().includes(query) || 
                   item.partNo.toLowerCase().includes(query) || 
                   item.desc.toLowerCase().includes(query) ||
                   item.compat.toLowerCase().includes(query);
        });
    }
    
    // Sort logic
    if (appState.sortMode === "price-low") {
        itemsToRender.sort((a, b) => a.price - b.price);
    } else if (appState.sortMode === "price-high") {
        itemsToRender.sort((a, b) => b.price - a.price);
    } else if (appState.sortMode === "popular") {
        itemsToRender.sort((a, b) => b.wearRating - a.wearRating);
    }
    
    // Clear product Grid
    DOM.productsGrid.innerHTML = "";
    
    if (itemsToRender.length === 0) {
        DOM.catalogEmptyState.classList.remove("hidden");
    } else {
        DOM.catalogEmptyState.classList.add("hidden");
        
        // Append Cards dynamically
        itemsToRender.forEach(part => {
            const card = document.createElement("div");
            card.className = "product-card glass-panel";
            card.innerHTML = `
                <div class="product-badge-group">
                    <span class="prod-badge badge-brand">${part.brand.toUpperCase()} EQUIV</span>
                    <span class="prod-badge badge-compat">${part.grade}</span>
                </div>
                <div class="product-visual-preview">
                    <i class="fa-solid ${part.icon} p-icon-placeholder"></i>
                </div>
                <div class="product-specs">
                    <span class="prod-part-no"><i class="fa-solid fa-microscope"></i> Part: ${part.partNo}</span>
                    <h3 class="prod-name">${part.name}</h3>
                    <p class="prod-desc">${part.desc}</p>
                    <p class="prod-desc" style="font-style: italic; color: #06b6d4;"><i class="fa-solid fa-circle-nodes"></i> Fit: ${part.compat}</p>
                </div>
                <div class="prod-bottom-row">
                    <div class="prod-price">
                        <span class="price-lbl">EST. TRADE PRICE</span>
                        <span class="price-val">$${part.price.toFixed(2)}</span>
                    </div>
                    <button class="btn-add-cart-circle btnAddToCartNode" data-id="${part.id}" aria-label="Add part to quote">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            `;
            
            // Add to Cart handler specifically to this button inside loop
            card.querySelector(".btnAddToCartNode").addEventListener("click", () => {
                addToCart(part);
            });
            
            DOM.productsGrid.appendChild(card);
        });
    }
}

function setupFilterListeners() {
    // Text search keyboard input
    DOM.catalogSearchInput.addEventListener("keyup", (e) => {
        appState.catalogFilters.searchQuery = e.target.value;
        renderCatalog();
    });
    
    // Sort Mode Select dropdown
    DOM.catalogSortSelect.addEventListener("change", (e) => {
        appState.sortMode = e.target.value;
        renderCatalog();
    });
    
    // Category Tabs Buttons Click Handler
    DOM.tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            DOM.tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            appState.activeTab = btn.getAttribute("data-filter");
            renderCatalog();
        });
    });
    
    // Quick Spare Finder locator click
    DOM.btnRunLocator.addEventListener("click", () => {
        appState.catalogFilters.brand = DOM.brandSelect.value;
        appState.catalogFilters.machine = DOM.machineTypeSelect.value;
        appState.catalogFilters.category = DOM.partCategorySelect.value;
        
        // Match active tab button visually if category matches perfectly
        DOM.tabBtns.forEach(btn => {
            btn.classList.remove("active");
            if (btn.getAttribute("data-filter") === appState.catalogFilters.category) {
                btn.classList.add("active");
            }
        });
        appState.activeTab = appState.catalogFilters.category;
        
        renderCatalog();
        
        showNotification("Catalog filtered according to selected machinery variables!", "success");
        
        // Smooth scroll to catalog
        const targetSection = document.getElementById("catalog");
        const headerOffset = 90;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    });
    
    // Reset buttons inside empty state box
    DOM.btnClearFiltersBtn.addEventListener("click", () => {
        appState.catalogFilters.brand = "all";
        appState.catalogFilters.machine = "all";
        appState.catalogFilters.category = "all";
        appState.catalogFilters.searchQuery = "";
        appState.activeTab = "all";
        
        DOM.brandSelect.value = "all";
        DOM.machineTypeSelect.value = "all";
        DOM.partCategorySelect.value = "all";
        DOM.catalogSearchInput.value = "";
        DOM.headerSearchInput.value = "";
        
        DOM.tabBtns.forEach(b => b.classList.remove("active"));
        DOM.tabBtns[0].classList.add("active");
        
        renderCatalog();
        showNotification("Catalog filter parameters reset completely.", "info");
    });

    // Shortcut shortcuts in footer columns
    DOM.footerShortcuts.forEach(shortcut => {
        shortcut.addEventListener("click", (e) => {
            const catVal = shortcut.getAttribute("data-type");
            appState.activeTab = catVal;
            DOM.tabBtns.forEach(btn => {
                btn.classList.remove("active");
                if (btn.getAttribute("data-filter") === catVal) {
                    btn.classList.add("active");
                }
            });
            renderCatalog();
        });
    });
}

// --- 9. Shopping Cart Sidebar State & Logic ---
function setupCartListeners() {
    // Open sidebar cart
    DOM.btnOpenCart.addEventListener("click", () => {
        DOM.cartSidebar.classList.add("open");
    });
    
    // Close sidebar cart
    DOM.btnCloseCart.addEventListener("click", () => {
        DOM.cartSidebar.classList.remove("open");
    });
    
    // Open cart via shop empty trigger
    DOM.btnShopNow.addEventListener("click", () => {
        DOM.cartSidebar.classList.remove("open");
        const targetSection = document.getElementById("catalog");
        window.scrollTo({ top: targetSection.offsetTop - 80, behavior: "smooth" });
    });
    
    // Submit Spares inquiry list triggering modal
    DOM.btnSubmitCartInquiry.addEventListener("click", () => {
        DOM.cartSidebar.classList.remove("open");
        triggerModalCheckout();
    });
    
    // Close modals
    DOM.btnModalClose.addEventListener("click", closeModal);
    DOM.btnModalOk.addEventListener("click", closeModal);
}

function addToCart(partItem) {
    const existingCartItem = appState.cart.find(c => c.product.id === partItem.id);
    
    if (existingCartItem) {
        existingCartItem.quantity += 1;
    } else {
        appState.cart.push({
            product: partItem,
            quantity: 1
        });
    }
    
    updateCartUI();
    
    // Open Cart drawer to show the user the item was added
    DOM.cartSidebar.classList.add("open");
    
    showNotification(`Added ${partItem.name} to inquiry list.`, "success");
}

function updateCartUI() {
    let totalItemsCount = 0;
    let subtotalCost = 0.00;
    
    // Clear list
    DOM.cartItemsList.innerHTML = "";
    
    if (appState.cart.length === 0) {
        DOM.cartEmptyMsg.classList.remove("hidden");
        DOM.cartFooter.classList.add("hidden");
    } else {
        DOM.cartEmptyMsg.classList.add("hidden");
        DOM.cartFooter.classList.remove("hidden");
        
        appState.cart.forEach(item => {
            const itemCost = item.product.price * item.quantity;
            subtotalCost += itemCost;
            totalItemsCount += item.quantity;
            
            const cartItemDiv = document.createElement("div");
            cartItemDiv.className = "cart-item";
            cartItemDiv.innerHTML = `
                <div class="item-visual-sm">
                    <i class="fa-solid ${item.product.icon}"></i>
                </div>
                <div class="item-details">
                    <h5>${item.product.name}</h5>
                    <p>Part: ${item.product.partNo}</p>
                </div>
                <div class="item-actions">
                    <span class="item-price">$${itemCost.toFixed(2)}</span>
                    <div class="qty-control-row">
                        <button class="qty-btn btnQtyDec" data-id="${item.product.id}"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn btnQtyInc" data-id="${item.product.id}"><i class="fa-solid fa-plus"></i></button>
                        <button class="btn-remove-item btnRemoveItem" data-id="${item.product.id}" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
                    </div>
                </div>
            `;
            
            // Attach individual event listeners inside loop
            cartItemDiv.querySelector(".btnQtyDec").addEventListener("click", () => {
                adjustQty(item.product.id, -1);
            });
            cartItemDiv.querySelector(".btnQtyInc").addEventListener("click", () => {
                adjustQty(item.product.id, 1);
            });
            cartItemDiv.querySelector(".btnRemoveItem").addEventListener("click", () => {
                removeFromCart(item.product.id);
            });
            
            DOM.cartItemsList.appendChild(cartItemDiv);
        });
    }
    
    // Update labels and count indicators in header / sidebar
    DOM.cartCountBadge.innerText = totalItemsCount;
    DOM.cartSubtotal.innerText = `$${subtotalCost.toFixed(2)}`;
}

function adjustQty(productId, amount) {
    const matchedItem = appState.cart.find(c => c.product.id === productId);
    if (matchedItem) {
        matchedItem.quantity += amount;
        if (matchedItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function removeFromCart(productId) {
    const index = appState.cart.findIndex(c => c.product.id === productId);
    if (index > -1) {
        const removedItemName = appState.cart[index].product.name;
        appState.cart.splice(index, 1);
        updateCartUI();
        showNotification(`Removed ${removedItemName} from list.`, "info");
    }
}

// --- 10. Checkout Inquiry Modal Dialog Logic ---
function triggerModalCheckout() {
    let totalItems = 0;
    let totalCost = 0;
    
    appState.cart.forEach(item => {
        totalItems += item.quantity;
        totalCost += item.product.price * item.quantity;
    });
    
    // Generate simulated reference code
    const randCode = "MNS-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
    
    DOM.modalRefCode.innerText = randCode;
    DOM.modalItemCount.innerText = `${totalItems} spare parts`;
    DOM.modalEstPrice.innerText = `$${totalCost.toFixed(2)}`;
    
    // Show modal
    DOM.modalBackdrop.classList.remove("hidden");
}

function closeModal() {
    DOM.modalBackdrop.classList.add("hidden");
    
    // Clear cart after checkout
    appState.cart = [];
    updateCartUI();
}

// --- 11. RFQ Form Processing (Request for Quote) ---
function setupRFQFormListener() {
    DOM.rfqForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Show loading spinner status on button
        const btnTextNormal = DOM.btnSubmitRFQ.querySelector(".normal-state");
        const btnTextLoading = DOM.btnSubmitRFQ.querySelector(".loading-state");
        
        btnTextNormal.classList.add("hidden");
        btnTextLoading.classList.remove("hidden");
        DOM.btnSubmitRFQ.disabled = true;
        
        // Simulate sending asynchronous dispatch request
        setTimeout(() => {
            btnTextNormal.classList.remove("hidden");
            btnTextLoading.classList.add("hidden");
            DOM.btnSubmitRFQ.disabled = false;
            
            // Clear inputs
            DOM.rfqForm.reset();
            
            // Display beautiful toast alert
            showNotification("Your factory RFQ has been submitted! Sourcing proposal dispatching in 12 hours.", "success");
            
        }, 1800);
    });
}

// --- 12. UI Notification Toast Controller ---
function showNotification(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type} glass-panel`;
    
    let iconClass = "fa-circle-check text-green";
    if (type === "info") {
        iconClass = "fa-circle-info text-cyan";
    }
    
    toast.innerHTML = `
        <i class="fa-solid ${iconClass}"></i>
        <div class="toast-msg">${message}</div>
    `;
    
    DOM.toastContainer.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = "toastOut 0.4s ease-out forwards";
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}

// --- 13. High Quality Animated Counter Numbers on About section ---
function animateStats() {
    const counters = [
        { id: "statSKUs", target: 85000, suffix: "+" },
        { id: "statFactories", target: 1200, suffix: "+" },
        { id: "statShipping", target: 45, suffix: "+" }
    ];
    
    const options = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger stats countdown animation
                counters.forEach(counter => {
                    const el = document.getElementById(counter.id);
                    if (el) {
                        let currentVal = 0;
                        const duration = 2000; // ms
                        const stepTime = 30; // ms
                        const increment = Math.ceil(counter.target / (duration / stepTime));
                        
                        const timer = setInterval(() => {
                            currentVal += increment;
                            if (currentVal >= counter.target) {
                                currentVal = counter.target;
                                clearInterval(timer);
                            }
                            // Formats with commas
                            el.innerText = currentVal.toLocaleString() + counter.suffix;
                        }, stepTime);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, options);
    
    const targetSection = document.getElementById("about");
    if (targetSection) {
        observer.observe(targetSection);
    }
}
