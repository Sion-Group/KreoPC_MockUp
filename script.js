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

// Carousel Functionality for Special Offers
function setupOffersCarousel() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.querySelectorAll('.indicator');

    if (!track) {
        console.log('Offers track not found');
        return;
    }

    const cards = track.querySelectorAll('.offer-card');
    if (cards.length === 0) {
        console.log('No offer cards found');
        return;
    }

    let currentIndex = 0;
    let visibleCards = 3;

    console.log('Offers carousel initialized with', cards.length, 'cards');

    // Adjust visible cards based on screen size
    function calculateVisibleCards() {
        const screenWidth = window.innerWidth;
        if (screenWidth <= 768) {
            visibleCards = 1;
        } else if (screenWidth <= 1024) {
            visibleCards = 2;
        } else {
            visibleCards = 3;
        }
    }

    calculateVisibleCards();

    function getCardWidth() {
        if (cards.length === 0) return 0;
        // Get the width of one card plus gap
        const cardStyle = window.getComputedStyle(cards[0]);
        const cardWidth = cards[0].offsetWidth;
        const gap = 20; // From CSS
        return cardWidth + gap;
    }

    function getMaxIndex() {
        return Math.max(0, cards.length - visibleCards);
    }

    function updateCarousel() {
        const cardWidth = getCardWidth();
        const maxIndex = getMaxIndex();
        const offset = currentIndex * cardWidth;

        track.style.transform = `translateX(-${offset}px)`;

        console.log('Offers update - Index:', currentIndex, 'CardWidth:', cardWidth, 'Offset:', offset);

        // Update indicators
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });

        // Update button states
        if (prevBtn) {
            prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
            prevBtn.disabled = currentIndex === 0;
        }
        if (nextBtn) {
            nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
            nextBtn.disabled = currentIndex >= maxIndex;
        }
    }

    // Previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Offers prev clicked');
            const maxIndex = getMaxIndex();
            if (currentIndex > 0) {
                currentIndex = currentIndex - 1;
                updateCarousel();
            }
        });
    }

    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Offers next clicked');
            const maxIndex = getMaxIndex();
            if (currentIndex < maxIndex) {
                currentIndex = currentIndex + 1;
                updateCarousel();
            }
        });
    }

    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            console.log('Offers indicator clicked:', index);
            const maxIndex = getMaxIndex();
            currentIndex = Math.min(index, maxIndex);
            updateCarousel();
        });
    });

    // Auto-play carousel
    let autoPlayInterval = setInterval(() => {
        const maxIndex = getMaxIndex();
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateCarousel();
    }, 5000);

    // Pause auto-play on hover
    const carousel = document.querySelector('.offers-carousel-container');
    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });

        carousel.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(() => {
                const maxIndex = getMaxIndex();
                currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
                updateCarousel();
            }, 5000);
        });
    }

    // Handle responsive design
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const oldVisibleCards = visibleCards;
            calculateVisibleCards();
            if (oldVisibleCards !== visibleCards) {
                currentIndex = 0;
                updateCarousel();
            }
        }, 250);
    });

    // Initialize with delay to ensure DOM is ready
    setTimeout(() => {
        updateCarousel();
    }, 100);

    // Add to cart functionality for offer cards
    const offerButtons = document.querySelectorAll('.offer-btn');
    offerButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.offer-card');
            const name = card.querySelector('h3').textContent;
            const price = card.querySelector('.discount-price').textContent;

            // Add to cart
            alert(`${name} agregado al carrito!\nPrecio: ${price}`);

            // Update cart badge (if exists)
            const cartBadge = document.querySelector('.badge');
            if (cartBadge) {
                const currentCount = parseInt(cartBadge.textContent) || 0;
                cartBadge.textContent = currentCount + 1;
            }
        });
    });
}

// Banner Carousel Functionality
function setupBannerCarousel() {
    const track = document.getElementById('bannerTrack');
    const prevBtn = document.getElementById('bannerPrevBtn');
    const nextBtn = document.getElementById('bannerNextBtn');
    const indicators = document.querySelectorAll('.banner-indicator');

    if (!track) {
        console.log('Banner track not found');
        return;
    }

    const slides = track.querySelectorAll('.banner-slide');
    if (slides.length === 0) {
        console.log('No banner slides found');
        return;
    }

    let currentIndex = 0;
    const totalSlides = slides.length;

    console.log('Banner carousel initialized with', totalSlides, 'slides');

    function updateBannerCarousel() {
        // Get parent container width
        const containerWidth = track.parentElement.offsetWidth;
        const offset = currentIndex * containerWidth;

        track.style.transform = `translateX(-${offset}px)`;

        console.log('Banner update - Index:', currentIndex, 'Width:', containerWidth, 'Offset:', offset);

        // Update indicators
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });

        // Update button states
        if (prevBtn) {
            prevBtn.style.opacity = '1';
        }
        if (nextBtn) {
            nextBtn.style.opacity = '1';
        }
    }

    // Previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Banner prev clicked');
            currentIndex = currentIndex === 0 ? totalSlides - 1 : currentIndex - 1;
            updateBannerCarousel();
        });
    }

    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Banner next clicked');
            currentIndex = currentIndex >= totalSlides - 1 ? 0 : currentIndex + 1;
            updateBannerCarousel();
        });
    }

    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            console.log('Banner indicator clicked:', index);
            currentIndex = index;
            updateBannerCarousel();
        });
    });

    // Auto-play banner carousel
    let bannerAutoPlay = setInterval(() => {
        currentIndex = currentIndex >= totalSlides - 1 ? 0 : currentIndex + 1;
        updateBannerCarousel();
    }, 6000);

    // Pause auto-play on hover
    const bannerWrapper = document.querySelector('.banner-carousel-wrapper');
    if (bannerWrapper) {
        bannerWrapper.addEventListener('mouseenter', () => {
            clearInterval(bannerAutoPlay);
        });

        bannerWrapper.addEventListener('mouseleave', () => {
            bannerAutoPlay = setInterval(() => {
                currentIndex = currentIndex >= totalSlides - 1 ? 0 : currentIndex + 1;
                updateBannerCarousel();
            }, 6000);
        });
    }

    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateBannerCarousel();
        }, 100);
    });

    // Initialize
    setTimeout(() => {
        updateBannerCarousel();
    }, 100);
}

// Sort Functionality
function setupSortFunctionality() {
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const productsGrid = document.querySelector('.products-grid');
            if (!productsGrid) return;

            const products = Array.from(productsGrid.querySelectorAll('.product-card'));
            const sortValue = this.value;

            products.sort((a, b) => {
                if (sortValue === 'price-low' || sortValue === 'price-high') {
                    const priceA = parseFloat(a.dataset.price) || 0;
                    const priceB = parseFloat(b.dataset.price) || 0;
                    return sortValue === 'price-low' ? priceA - priceB : priceB - priceA;
                } else if (sortValue === 'name') {
                    const nameA = a.querySelector('.product-name').textContent.toLowerCase();
                    const nameB = b.querySelector('.product-name').textContent.toLowerCase();
                    return nameA.localeCompare(nameB);
                }
                return 0;
            });

            // Re-append sorted products
            products.forEach(product => productsGrid.appendChild(product));
        });
    }
}

// Cart Functionality
function setupCart() {
    const cartButtons = document.querySelectorAll('.add-cart');
    const cartBadge = document.querySelector('.badge');
    const cartTotal = document.querySelector('.cart-total');

    let cartItems = [];
    let cartCount = 0;
    let totalPrice = 0;

    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = parseFloat(productCard.dataset.price) || 0;

            // Add to cart
            cartItems.push({
                name: productName,
                price: productPrice
            });

            cartCount++;
            totalPrice += productPrice;

            // Update UI
            if (cartBadge) {
                cartBadge.textContent = cartCount;
            }
            if (cartTotal) {
                cartTotal.textContent = `$${totalPrice.toLocaleString('es-CO')}`;
            }

            // Show confirmation
            alert(`${productName} agregado al carrito`);
        });
    });
}

// Quick View Functionality
function setupQuickView() {
    const quickViewButtons = document.querySelectorAll('.quick-view');

    quickViewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            const productImage = productCard.querySelector('.product-image img').src;

            // For now, just show an alert. You can create a modal later
            alert(`Vista Rápida:\n${productName}\nPrecio: ${productPrice}`);
        });
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing functions...');

    // Check if functions exist before calling them
    if (typeof setupProductFilters === 'function') {
        setupProductFilters();
    }

    setupSortFunctionality();
    setupCart();
    setupQuickView();

    // Initialize carousels with a small delay to ensure DOM is ready
    setTimeout(() => {
        console.log('Initializing carousels...');
        setupBannerCarousel();
        setupOffersCarousel();
    }, 200);
});

