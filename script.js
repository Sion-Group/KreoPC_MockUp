// Shopping Cart Management
let cart = [];

// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    updateCartDisplay();
    setupPriceFilter();
    setupProductFilters();
    setupSorting();
    setupQuickView();
    setupMobileMenu();
    setupCategoryFilters();
}

// Event Listeners Setup
function setupEventListeners() {
    // Add to Cart
    document.querySelectorAll('.add-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            addToCart(productCard);
        });
    });


    // Quick View
    document.querySelectorAll('.quick-view').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            showQuickView(productCard);
        });
    });

    // Pagination
    document.querySelectorAll('.page-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelector('.page-btn.active').classList.remove('active');
            this.classList.add('active');
            // Simulate page change
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// Cart Functions
function addToCart(productCard) {
    const productName = productCard.querySelector('.product-name').textContent;
    const priceText = productCard.querySelector('.price').textContent.replace('$', '').replace(/\./g, '');
    const price = parseFloat(priceText);

    const product = {
        name: productName,
        price: price,
        quantity: 1
    };

    // Check if product already in cart
    const existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push(product);
    }

    updateCartDisplay();
}

function updateCartDisplay() {
    const cartBadge = document.querySelector('.cart .badge');
    const cartTotal = document.querySelector('.cart-total');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartBadge.textContent = totalItems;
    // Format price with thousand separators for Colombian pesos
    const formattedPrice = totalPrice.toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    cartTotal.textContent = `$${formattedPrice}`;
}


// Price Filter
function setupPriceFilter() {
    const priceRange = document.getElementById('priceRange');
    const currentPrice = document.getElementById('currentPrice');
    const filterBtn = document.querySelector('.filter-btn');

    priceRange.addEventListener('input', function() {
        const formattedValue = parseInt(this.value).toLocaleString('es-CO');
        currentPrice.textContent = `$${formattedValue}`;
    });

    filterBtn.addEventListener('click', function() {
        filterProductsByPrice(priceRange.value);
    });
}

function filterProductsByPrice(maxPrice) {
    const products = document.querySelectorAll('.product-card');

    products.forEach(product => {
        const price = parseFloat(product.dataset.price);
        if (price <= maxPrice) {
            product.style.display = '';
        } else {
            product.style.display = 'none';
        }
    });

    updateResultsCount();
}

// Category Filters
function setupProductFilters() {
    const checkboxes = document.querySelectorAll('.category-list input[type="checkbox"]');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            filterProductsByCategories();
        });
    });
}

function filterProductsByCategories() {
    const checkedCategories = Array.from(document.querySelectorAll('.category-list input:checked'))
        .map(cb => cb.dataset.category);

    const products = document.querySelectorAll('.product-card');

    if (checkedCategories.length === 0) {
        products.forEach(product => product.style.display = '');
    } else {
        products.forEach(product => {
            const productCategory = product.dataset.category;
            if (checkedCategories.includes(productCategory)) {
                product.style.display = '';
            } else {
                product.style.display = 'none';
            }
        });
    }

    updateResultsCount();
}

// Sorting
function setupSorting() {
    const sortSelect = document.getElementById('sortSelect');

    sortSelect.addEventListener('change', function() {
        sortProducts(this.value);
    });
}

function sortProducts(sortType) {
    const productsGrid = document.querySelector('.products-grid');
    const products = Array.from(productsGrid.querySelectorAll('.product-card'));

    products.sort((a, b) => {
        switch(sortType) {
            case 'price-low':
                return parseInt(a.dataset.price) - parseInt(b.dataset.price);
            case 'price-high':
                return parseInt(b.dataset.price) - parseInt(a.dataset.price);
            case 'name':
                const nameA = a.querySelector('.product-name').textContent;
                const nameB = b.querySelector('.product-name').textContent;
                return nameA.localeCompare(nameB);
            default:
                return 0;
        }
    });

    // Re-append sorted products
    products.forEach(product => productsGrid.appendChild(product));
}

// Quick View Modal
function setupQuickView() {
    const modal = document.getElementById('quickViewModal');
    const closeBtn = modal.querySelector('.close');

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showQuickView(productCard) {
    const modal = document.getElementById('quickViewModal');
    const modalImg = modal.querySelector('.modal-image img');
    const modalName = modal.querySelector('.modal-info h2');
    const modalPrice = modal.querySelector('.modal-price');

    const productName = productCard.querySelector('.product-name').textContent;
    const productPrice = productCard.querySelector('.price').textContent;
    const productImg = productCard.querySelector('.product-image img').src;

    modalImg.src = productImg;
    modalName.textContent = productName;
    modalPrice.textContent = productPrice;

    modal.style.display = 'block';

    // Add to cart from modal
    const modalAddBtn = modal.querySelector('.btn-primary');
    modalAddBtn.onclick = function() {
        const quantity = parseInt(modal.querySelector('.quantity-input').value);
        for(let i = 0; i < quantity; i++) {
            addToCart(productCard);
        }
        modal.style.display = 'none';
    };
}

// Mobile Menu
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.backgroundColor = 'var(--dark-secondary)';
            navMenu.style.zIndex = '999';
        });
    }
}

// Utility Functions
function updateResultsCount() {
    const visibleProducts = document.querySelectorAll('.product-card:not([style*="display: none"])');
    const resultsCount = document.querySelector('.results-count');
    resultsCount.textContent = `Mostrando ${visibleProducts.length} resultados`;
}


// Search functionality
document.querySelector('.search-bar button').addEventListener('click', function() {
    const searchTerm = document.querySelector('.search-bar input').value.toLowerCase();

    if (searchTerm) {
        const products = document.querySelectorAll('.product-card');

        products.forEach(product => {
            const productName = product.querySelector('.product-name').textContent.toLowerCase();
            const productCategory = product.querySelector('.product-category').textContent.toLowerCase();

            if (productName.includes(searchTerm) || productCategory.includes(searchTerm)) {
                product.style.display = '';
            } else {
                product.style.display = 'none';
            }
        });

        updateResultsCount();
    }
});

// Enter key for search
document.querySelector('.search-bar input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.querySelector('.search-bar button').click();
    }
});

// Category Filters Setup
function setupCategoryFilters() {
    // Category buttons
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const categoryName = this.querySelector('.btn-text').textContent.toLowerCase();
            filterProductsByMainCategory(categoryName);

            // Visual feedback
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Scroll to products section
            document.querySelector('.main-content').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

function filterProductsByMainCategory(categoryName) {
    const products = document.querySelectorAll('.product-card');

    // Category mapping
    const categoryMap = {
        'accesorios': ['accesorios'],
        'chasis': ['chasis'],
        'fuentes de poder': ['fuentes'],
        'modding': ['accesorios', 'chasis'],
        'monitores': ['accesorios'],
        'pc gamer': ['chasis', 'perifericos'],
        'periféricos': ['perifericos'],
        'portátiles gamer': ['accesorios'],
        'refrigeración': ['refrigeracion'],
        'sillas gamer': ['accesorios'],
        'tarjetas de video': ['accesorios'],
        'workstation': ['chasis', 'fuentes']
    };

    const targetCategories = categoryMap[categoryName] || [];

    products.forEach(product => {
        const productCategory = product.dataset.category;
        if (targetCategories.includes(productCategory) || targetCategories.length === 0) {
            product.style.display = '';
        } else {
            product.style.display = 'none';
        }
    });

    updateResultsCount();
}

