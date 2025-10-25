// PC Builder Configuration
let pcBuild = {
    case: null,
    fan: null,
    cooler: null,
    psu: null,
    motherboard: null,
    storage: null,
    ram: null,
    cpu: null
};

// Sample products database (mockup)
const productsDatabase = {
    case: [
        { id: 1, name: 'Case Gaming ATX RGB', price: 580000, image: 'img/chasisGaming.png' },
        { id: 2, name: 'Case Mini-ITX Compacto', price: 320000, image: 'img/chasisGaming.png' }
    ],
    fan: [
        { id: 3, name: 'Kit 3 Ventiladores RGB 120mm', price: 180000, image: 'img/VentiladorX.png' },
        { id: 4, name: 'Ventilador 140mm Silent', price: 80000, image: 'img/VentiladorX.png' },
        { id: 17, name: 'Ventilador Premium 120mm', price: 95000, image: 'img/VentiladorX.png' }
    ],
    cooler: [
        { id: 5, name: 'Cooler CPU Líquido 240mm', price: 420000, image: 'img/radiator CPU liquido.png' },
        { id: 6, name: 'Cooler CPU Air Tower', price: 150000, image: 'img/radiator CPU liquido.png' }
    ],
    psu: [
        { id: 7, name: 'Fuente de Poder 750W 80+ Gold', price: 480000, image: 'img/Fuente de Poder 750W 80+ Gold.png' },
        { id: 8, name: 'Fuente de Poder 650W 80+ Bronze', price: 350000, image: 'img/Fuente de Poder 750W 80+ Gold.png' }
    ],
    motherboard: [
        { id: 9, name: 'Motherboard Z790 ATX', price: 850000, image: 'img/motherboard.png' },
        { id: 10, name: 'Motherboard B660M Micro-ATX', price: 450000, image: 'img/motherboard.png' },
        { id: 18, name: 'Motherboard X570 Gaming', price: 780000, image: 'img/motherboard.png' }
    ],
    storage: [
        { id: 11, name: 'SSD NVMe 1TB', price: 380000, image: 'img/Discoduro.png' },
        { id: 12, name: 'HDD 2TB', price: 250000, image: 'img/Discoduro.png' },
        { id: 19, name: 'SSD SATA 500GB', price: 220000, image: 'img/Discoduro.png' },
        { id: 20, name: 'HDD 4TB Gaming', price: 420000, image: 'img/Discoduro.png' }
    ],
    ram: [
        { id: 13, name: 'RAM DDR5 32GB (2x16GB) 6000MHz', price: 650000, image: 'img/tarjetasram.png' },
        { id: 14, name: 'RAM DDR4 16GB (2x8GB) 3200MHz', price: 280000, image: 'img/tarjetasram.png' },
        { id: 21, name: 'RAM DDR5 64GB (2x32GB) RGB', price: 1280000, image: 'img/tarjetasram.png' },
        { id: 22, name: 'RAM DDR4 32GB (2x16GB) 3600MHz', price: 480000, image: 'img/tarjetasram.png' }
    ],
    cpu: [
        { id: 15, name: 'Intel Core i7-13700K', price: 1850000, image: 'img/procesador.png' },
        { id: 16, name: 'AMD Ryzen 7 7700X', price: 1650000, image: 'img/procesador.png' },
        { id: 23, name: 'Intel Core i9-13900K', price: 2450000, image: 'img/procesador.png' },
        { id: 24, name: 'AMD Ryzen 9 7950X', price: 2850000, image: 'img/procesador.png' },
        { id: 25, name: 'Intel Core i5-13600K', price: 1250000, image: 'img/procesador.png' }
    ]
};

const componentTitles = {
    case: 'Seleccionar Chasis',
    fan: 'Seleccionar Ventilador',
    cooler: 'Seleccionar Disipador de Calor',
    psu: 'Seleccionar Fuente de Poder',
    motherboard: 'Seleccionar Tarjeta Madre',
    storage: 'Seleccionar Disco Duro',
    ram: 'Seleccionar Módulos RAM',
    cpu: 'Seleccionar Procesador'
};

let currentComponent = null;

// Open selector modal
function openSelector(componentType) {
    currentComponent = componentType;
    const modal = document.getElementById('selectorModal');
    const modalTitle = document.getElementById('modal-title');
    const productsList = document.getElementById('products-list');

    modalTitle.textContent = componentTitles[componentType];

    // Clear previous products
    productsList.innerHTML = '';

    // Load products for this component type
    const products = productsDatabase[componentType] || [];

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-selector-item';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h4>${product.name}</h4>
            <p>$${product.price.toLocaleString('es-CO')}</p>
        `;

        productCard.addEventListener('click', () => selectComponent(componentType, product));
        productsList.appendChild(productCard);
    });

    modal.style.display = 'block';
}

// Close selector modal
function closeSelector() {
    document.getElementById('selectorModal').style.display = 'none';
}

// Select a component
function selectComponent(componentType, product) {
    pcBuild[componentType] = product;

    // Update progress indicator
    const progressItem = document.querySelector(`.progress-item[data-component="${componentType}"]`);
    if (progressItem) {
        progressItem.classList.add('completed');
    }

    // Update component card
    const card = document.getElementById(`${componentType}-card`);
    const image = document.getElementById(`${componentType}-image`);
    const name = document.getElementById(`${componentType}-name`);
    const price = document.getElementById(`${componentType}-price`);

    image.src = product.image;
    name.textContent = product.name;
    price.textContent = `$${product.price.toLocaleString('es-CO')}`;
    card.classList.add('selected');

    // Update summary
    updateSummary();

    // Close modal
    closeSelector();
}

// Update build summary
function updateSummary() {
    const summaryItems = document.getElementById('summary-items');
    const totalPrice = document.getElementById('total-price');
    const componentCounter = document.getElementById('component-counter');

    // Clear current summary
    summaryItems.innerHTML = '';

    let total = 0;
    let componentCount = 0;
    let hasComponents = false;

    // Add each selected component to summary
    for (const [type, component] of Object.entries(pcBuild)) {
        if (component) {
            hasComponents = true;
            componentCount++;
            total += component.price;

            const summaryItem = document.createElement('div');
            summaryItem.className = 'summary-item';
            summaryItem.innerHTML = `
                <span class="summary-item-name">${component.name}</span>
                <span class="summary-item-price">$${component.price.toLocaleString('es-CO')}</span>
            `;
            summaryItems.appendChild(summaryItem);
        }
    }

    if (!hasComponents) {
        summaryItems.innerHTML = '<p class="empty-message">✨ Comienza seleccionando componentes</p>';
    }

    // Update component counter
    componentCounter.textContent = `${componentCount}/8`;

    totalPrice.textContent = `$${total.toLocaleString('es-CO')}`;
}

// Add to cart functionality
document.querySelector('.add-to-cart-btn').addEventListener('click', function() {
    const hasComponents = Object.values(pcBuild).some(component => component !== null);

    if (!hasComponents) {
        alert('Por favor selecciona al menos un componente');
        return;
    }

    // Calculate total
    const total = Object.values(pcBuild).reduce((sum, component) => {
        return sum + (component ? component.price : 0);
    }, 0);

    alert(`PC agregado al carrito!\nTotal: $${total.toLocaleString('es-CO')}`);

    // Here you could integrate with the main cart system
    console.log('PC Build:', pcBuild);
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('selectorModal');
    if (e.target === modal) {
        closeSelector();
    }
});

// Initialize with default case
window.addEventListener('DOMContentLoaded', function() {
    // Set default case
    if (productsDatabase.case && productsDatabase.case.length > 0) {
        selectComponent('case', productsDatabase.case[0]);
    }
});