const products = [
    {
        id: 1,
        name: "Rosas Rojas",
        description: "Docena de hermosas rosas rojas frescas",
        price: 2500,
        icon: "🌹"
    },
    {
        id: 2,
        name: "Tulipanes",
        description: "Ramo de tulipanes multicolor",
        price: 1800,
        icon: "🌷"
    },
    {
        id: 3,
        name: "Girasoles",
        description: "Alegres girasoles para iluminar tu día",
        price: 1500,
        icon: "🌻"
    },
    {
        id: 4,
        name: "Orquídeas",
        description: "Elegantes orquídeas en maceta",
        price: 3500,
        icon: "🌺"
    },
    {
        id: 5,
        name: "Lirios",
        description: "Fragantes lirios blancos",
        price: 2200,
        icon: "💐​"
    },
    {
        id: 6,
        name: "Margaritas",
        description: "Ramo fresco de margaritas blancas",
        price: 1200,
        icon: "🌼"
    },
    {
        id: 7,
        name: "Claveles",
        description: "Claveles rosados y blancos",
        price: 1400,
        icon: "🌸"
    },
    {
        id: 8,
        name: "Peonías",
        description: "Lujosas peonías en tonos pastel",
        price: 3200,
        icon: "🌺"
    },
    {
        id: 9,
        name: "Hortensias",
        description: "Hortensias azules y moradas",
        price: 2800,
        icon: "💐"
    },
    {
        id: 10,
        name: "Rosas Blancas",
        description: "Elegantes rosas blancas premium",
        price: 2600,
        icon: "​​🌼"
    },
    {
        id: 11,
        name: "Lavanda",
        description: "Ramo aromático de lavanda fresca",
        price: 1600,
        icon: "​🌷"
    },
    {
        id: 12,
        name: "Calas",
        description: "Sofisticadas calas blancas",
        price: 2900,
        icon: "🌺"
    },
    {
        id: 13,
        name: "Azucenas",
        description: "Fragantes azucenas en ramo",
        price: 2400,
        icon: "🌼"
    },
    {
        id: 14,
        name: "Dalias",
        description: "Coloridas dalias de temporada",
        price: 1900,
        icon: "🌸"
    },
    {
        id: 15,
        name: "Anturios",
        description: "Exóticos anturios rojos",
        price: 3300,
        icon: "🌺"
    }
];

let cart = [];
let filteredProducts = [...products];

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-icon">${product.icon}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-description">${product.description}</div>
            <div class="product-price">$${product.price}</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Agregar al Carrito
            </button>
        </div>
    `).join('');
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    renderProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');

    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        totalAmount.textContent = '$0';
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div style="font-size: 2em">${item.icon}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">
                Eliminar
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalAmount.textContent = `$${total}`;
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
}

// Inicializar la página
renderProducts();