// Global data for high-converting catalog
let cart = [];
let cartCount = 0;
let recentlyPurchased = [
    { name: "Urban Graphic T-Shirt", image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80", time: "2 min ago" },
    { name: "Wireless Pro Earbuds", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80", time: "5 min ago" },
    { name: "Vintage Denim Jacket", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80", time: "8 min ago" }
];

// Initialize data from localStorage
if (localStorage.getItem('cart')) {
    cart = JSON.parse(localStorage.getItem('cart'));
    cartCount = cart.length;
    updateCartDisplay();
}
if (localStorage.getItem('wishlist')) {
    wishlist = JSON.parse(localStorage.getItem('wishlist'));
    wishlistCount = wishlist.length;
    updateWishlistDisplay();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateRecentlyPurchased();
    initializeSaleTimer();
    initializeMobileMenu();
});

// Mobile menu functionality
function initializeMobileMenu() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const mainNav = document.getElementById('main-nav');

    if (hamburgerMenu && mainNav) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('active');
            mainNav.classList.toggle('active');
        });

        // Close menu when clicking on a link
        mainNav.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                hamburgerMenu.classList.remove('active');
                mainNav.classList.remove('active');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburgerMenu.contains(e.target) && !mainNav.contains(e.target)) {
                hamburgerMenu.classList.remove('active');
                mainNav.classList.remove('active');
            }
        });
    }
}

// Sale countdown timer
function initializeSaleTimer() {
    const timerUnits = document.querySelectorAll('.timer-unit .number');

    function updateTimer() {
        // Simulate countdown (in real app, calculate from actual end date)
        const now = new Date();
        const endTime = new Date(now.getTime() + (2 * 24 * 60 * 60 * 1000)); // 2 days from now
        const timeLeft = endTime - now;

        if (timeLeft > 0) {
            const hours = Math.floor(timeLeft / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

            if (timerUnits.length >= 3) {
                timerUnits[0].textContent = hours.toString().padStart(2, '0');
                timerUnits[1].textContent = minutes.toString().padStart(2, '0');
                timerUnits[2].textContent = seconds.toString().padStart(2, '0');
            }
        }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// Toggle between Fashion and Tech sections
const toggleButtons = document.querySelectorAll('.toggle-btn');
const productSections = document.querySelectorAll('.product-section');

toggleButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and sections
        toggleButtons.forEach(btn => btn.classList.remove('active'));
        productSections.forEach(section => section.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding section
        const sectionId = button.getAttribute('data-section') + '-section';
        document.getElementById(sectionId).classList.add('active');
    });
});

// Shopping cart functionality
const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');

cartIcon.addEventListener('click', () => {
    cartModal.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

overlay.addEventListener('click', () => {
    cartModal.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Add to cart functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-primary') && e.target.textContent === 'Add to Cart') {
        e.preventDefault();
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent.split(' ')[0];
        const productImage = productCard.querySelector('.product-image img').src;
        
        // Add to cart array
        const product = {
            name: productName,
            price: parseFloat(productPrice.replace('$', '')),
            image: productImage,
            quantity: 1
        };
        
        cart.push(product);
        cartCount++;
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update display
        updateCartDisplay();
        
        // Show confirmation
        alert(`${productName} added to cart!`);
    }
});

// Update cart display
function updateCartDisplay() {
    const cartCountElement = document.querySelector('.cart-count');
    const cartHeader = document.querySelector('.cart-header h3');
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total span:last-child');
    
    if (cartCountElement) cartCountElement.textContent = cartCount;
    if (cartHeader) cartHeader.textContent = `Your Cart (${cartCount})`;
    
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div>Qty: ${item.quantity}</div>
                </div>
                <div class="cart-item-remove" data-index="${index}">
                    <i class="fas fa-times"></i>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
        
        if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
    }
}

// Remove items from cart
document.addEventListener('click', (e) => {
    if (e.target.closest('.cart-item-remove')) {
        const index = e.target.closest('.cart-item-remove').getAttribute('data-index');
        cart.splice(index, 1);
        cartCount--;
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update display
        updateCartDisplay();
        
        alert('Item removed from cart');
    }
});

// Continue shopping button
document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Continue Shopping') {
        cartModal.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Proceed to checkout
document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Proceed to Checkout') {
        if (!currentUser) {
            alert('Please login to proceed with checkout');
            authModal.style.display = 'block';
            overlay.classList.add('active');
            return;
        }
        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }
        // Simple checkout simulation
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const orderId = 'ORD-' + Date.now();
        const order = {
            id: orderId,
            date: new Date().toLocaleDateString(),
            items: cart,
            total: total
        };

        // Add to user's orders
        if (!currentUser.orders) currentUser.orders = [];
        currentUser.orders.push(order);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        // Clear cart
        cart = [];
        cartCount = 0;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();

        cartModal.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';

        alert(`Order placed successfully! Order ID: ${orderId}\nTotal: $${total.toFixed(2)}`);
    }
});

// Wishlist functionality
document.addEventListener('click', (e) => {
    if (e.target.closest('.wishlist-btn')) {
        e.preventDefault();
        const btn = e.target.closest('.wishlist-btn');
        const productName = btn.getAttribute('data-product');

        if (wishlist.includes(productName)) {
            // Remove from wishlist
            wishlist = wishlist.filter(item => item !== productName);
            wishlistCount--;
            btn.classList.remove('active');
        } else {
            // Add to wishlist
            wishlist.push(productName);
            wishlistCount++;
            btn.classList.add('active');
        }

        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistDisplay();
    }
});

// Update wishlist display
function updateWishlistDisplay() {
    const wishlistCountElement = document.querySelector('.wishlist-count');
    if (wishlistCountElement) wishlistCountElement.textContent = wishlistCount;

    // Update wishlist buttons
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        const productName = btn.getAttribute('data-product');
        if (wishlist.includes(productName)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Product details modal
let productDetailsModal = null;

document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Details') {
        e.preventDefault();
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent.split(' ')[0];
        const productImage = productCard.querySelector('.product-image img').src;
        const productDesc = productCard.querySelector('.product-description').textContent;

        showProductDetails(productName, productPrice, productImage, productDesc);
    }
});

function showProductDetails(name, price, image, desc) {
    // Create modal if not exists
    if (!productDetailsModal) {
        productDetailsModal = document.createElement('div');
        productDetailsModal.className = 'product-details-modal';
        productDetailsModal.innerHTML = `
            <div class="product-details-content">
                <span class="close-details" id="close-details">&times;</span>
                <div class="product-details-grid">
                    <div class="product-details-image">
                        <img id="details-image" src="" alt="">
                    </div>
                    <div class="product-details-info">
                        <h2 id="details-title"></h2>
                        <div class="product-price" id="details-price"></div>
                        <p id="details-desc"></p>
                        <div class="product-options">
                            <div class="option-group">
                                <label>Size:</label>
                                <select id="size-select">
                                    <option>S</option>
                                    <option>M</option>
                                    <option>L</option>
                                    <option>XL</option>
                                </select>
                            </div>
                            <div class="option-group">
                                <label>Color:</label>
                                <select id="color-select">
                                    <option>Black</option>
                                    <option>White</option>
                                    <option>Blue</option>
                                    <option>Red</option>
                                </select>
                            </div>
                            <div class="option-group">
                                <label>Quantity:</label>
                                <input type="number" id="quantity-input" value="1" min="1" max="10">
                            </div>
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary" id="add-to-cart-details">Add to Cart</button>
                            <button class="btn" id="add-to-wishlist-details">Add to Wishlist</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(productDetailsModal);

        // Close modal
        document.getElementById('close-details').addEventListener('click', () => {
            productDetailsModal.style.display = 'none';
            overlay.classList.remove('active');
        });

        // Add to cart from details
        document.getElementById('add-to-cart-details').addEventListener('click', () => {
            const quantity = parseInt(document.getElementById('quantity-input').value);
            const size = document.getElementById('size-select').value;
            const color = document.getElementById('color-select').value;

            const product = {
                name: document.getElementById('details-title').textContent,
                price: parseFloat(document.getElementById('details-price').textContent.replace('$', '')),
                image: document.getElementById('details-image').src,
                quantity: quantity,
                size: size,
                color: color
            };

            cart.push(product);
            cartCount++;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();

            alert(`${product.name} added to cart!`);
            productDetailsModal.style.display = 'none';
            overlay.classList.remove('active');
        });

        // Add to wishlist from details
        document.getElementById('add-to-wishlist-details').addEventListener('click', () => {
            const productName = document.getElementById('details-title').textContent;
            if (!wishlist.includes(productName)) {
                wishlist.push(productName);
                wishlistCount++;
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                updateWishlistDisplay();
                alert(`${productName} added to wishlist!`);
            } else {
                alert(`${productName} is already in your wishlist!`);
            }
        });
    }

    // Populate modal
    document.getElementById('details-title').textContent = name;
    document.getElementById('details-price').textContent = price;
    document.getElementById('details-image').src = image;
    document.getElementById('details-desc').textContent = desc;

    productDetailsModal.style.display = 'block';
    overlay.classList.add('active');
}

// Global variables for new features (removed duplicate declarations)

// Initialize data from localStorage
if (localStorage.getItem('wishlist')) {
    wishlist = JSON.parse(localStorage.getItem('wishlist'));
    updateWishlistDisplay();
}

if (localStorage.getItem('users')) {
    users = JSON.parse(localStorage.getItem('users'));
}

if (localStorage.getItem('currentUser')) {
    currentUser = JSON.parse(localStorage.getItem('currentUser'));
    updateUserDisplay();
}

// Update wishlist display
function updateWishlistDisplay() {
    const wishlistCount = document.querySelector('.wishlist-count');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
}

// Update user display
function updateUserDisplay() {
    const loginText = document.querySelector('.login-text');
    if (currentUser) {
        loginText.textContent = currentUser.name;
    } else {
        loginText.textContent = 'Login';
    }
}

// Show product details modal
function showProductDetails(productCard) {
    const title = productCard.querySelector('.product-title').textContent;
    const price = productCard.querySelector('.product-price').textContent;
    const description = productCard.querySelector('.product-description').textContent;
    const image = productCard.querySelector('.product-image img').src;

    document.getElementById('details-title').textContent = title;
    document.getElementById('details-price').textContent = price;
    document.getElementById('details-description').textContent = description;
    document.getElementById('details-image').src = image;

    document.getElementById('product-details-modal').style.display = 'block';
    document.getElementById('overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Authentication modal handlers
document.addEventListener('click', (e) => {
    if (e.target.id === 'login-icon') {
        if (currentUser) {
            // Show profile modal
            document.getElementById('profile-modal').style.display = 'block';
            document.getElementById('overlay').classList.add('active');
            document.body.style.overflow = 'hidden';

            // Populate profile info
            document.getElementById('profile-name').textContent = currentUser.name;
            document.getElementById('profile-email').textContent = currentUser.email;

            // Populate order history
            const orderHistory = document.getElementById('order-history');
            orderHistory.innerHTML = '';
            if (currentUser.orders && currentUser.orders.length > 0) {
                currentUser.orders.forEach(order => {
                    const orderItem = document.createElement('div');
                    orderItem.className = 'order-item';
                    orderItem.innerHTML = `
                        <p><strong>Order #${order.id}</strong> - ${order.date}</p>
                        <p>Total: $${order.total.toFixed(2)}</p>
                        <p>Items: ${order.items.map(item => item.name).join(', ')}</p>
                    `;
                    orderHistory.appendChild(orderItem);
                });
            } else {
                orderHistory.innerHTML = '<p>No orders yet.</p>';
            }
        } else {
            // Show login modal
            document.getElementById('auth-modal').style.display = 'block';
            document.getElementById('overlay').classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
});

// Auth tab switching
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('auth-tab')) {
        const tab = e.target.getAttribute('data-tab');
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        e.target.classList.add('active');
        document.getElementById(tab + '-form').classList.add('active');
    }
});

// Login form submission
document.addEventListener('submit', (e) => {
    if (e.target.id === 'login-form-element') {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        const user = users.find(u => u.email === data.email && u.password === data.password);
        if (user) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUserDisplay();
            document.getElementById('auth-modal').style.display = 'none';
            document.getElementById('overlay').classList.remove('active');
            document.body.style.overflow = 'auto';
            alert('Login successful!');
        } else {
            alert('Invalid email or password.');
        }
    }
});

// Register form submission
document.addEventListener('submit', (e) => {
    if (e.target.id === 'register-form-element') {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        if (users.find(u => u.email === data.email)) {
            alert('Email already registered.');
            return;
        }

        const newUser = {
            id: Date.now(),
            name: data.name,
            email: data.email,
            password: data.password,
            orders: []
        };

        users.push(newUser);
        currentUser = newUser;
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserDisplay();
        document.getElementById('auth-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
        alert('Registration successful!');
    }
});

// Logout
document.addEventListener('click', (e) => {
    if (e.target.id === 'logout-btn') {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateUserDisplay();
        document.getElementById('profile-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
        alert('Logged out successfully!');
    }
});

// Wishlist functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('wishlist-btn')) {
        e.preventDefault();
        const productName = e.target.getAttribute('data-product');
        const index = wishlist.indexOf(productName);

        if (index > -1) {
            wishlist.splice(index, 1);
            e.target.classList.remove('active');
        } else {
            wishlist.push(productName);
            e.target.classList.add('active');
        }

        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistDisplay();
    }
});

// Product details modal
document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Details') {
        e.preventDefault();
        const productCard = e.target.closest('.product-card');
        showProductDetails(productCard);
    }
});

// Close modals
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('close-auth')) {
        document.getElementById('auth-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    if (e.target.classList.contains('close-profile')) {
        document.getElementById('profile-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    if (e.target.classList.contains('close-details')) {
        document.getElementById('product-details-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    if (e.target.classList.contains('close-checkout')) {
        document.getElementById('checkout-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Add to cart from details modal
document.addEventListener('click', (e) => {
    if (e.target.id === 'add-to-cart-details') {
        if (!currentUser) {
            alert('Please login to add items to cart.');
            return;
        }

        const title = document.getElementById('details-title').textContent;
        const price = parseFloat(document.getElementById('details-price').textContent.replace('$', ''));
        const quantity = parseInt(document.getElementById('quantity-input').value);
        const size = document.getElementById('size-select').value;
        const color = document.getElementById('color-select').value;

        const product = {
            name: title,
            price: price,
            quantity: quantity,
            size: size,
            color: color,
            image: document.getElementById('details-image').src
        };

        // Add to cart
        const existingIndex = cart.findIndex(item => item.name === product.name && item.size === size && item.color === color);
        if (existingIndex > -1) {
            cart[existingIndex].quantity += quantity;
        } else {
            cart.push(product);
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();

        document.getElementById('product-details-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
        alert('Added to cart!');
    }
});

// Add to wishlist from details modal
document.addEventListener('click', (e) => {
    if (e.target.id === 'wishlist-details') {
        const title = document.getElementById('details-title').textContent;
        const index = wishlist.indexOf(title);

        if (index > -1) {
            wishlist.splice(index, 1);
        } else {
            wishlist.push(title);
        }

        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistDisplay();
        alert(index > -1 ? 'Removed from wishlist!' : 'Added to wishlist!');
    }
});

// Checkout process
document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Proceed to Checkout') {
        if (!currentUser) {
            alert('Please login to proceed to checkout.');
            return;
        }

        if (cart.length === 0) {
            alert('Your cart is empty.');
            return;
        }

        document.getElementById('checkout-modal').style.display = 'block';
        document.getElementById('overlay').classList.add('active');
        document.body.style.overflow = 'hidden';
        document.getElementById('cart-modal').classList.remove('open');
    }
});

// Checkout step navigation
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('next-step')) {
        const currentStep = document.querySelector('.checkout-step.active');
        const nextStepNum = parseInt(currentStep.id.split('-')[1]) + 1;

        if (nextStepNum <= 3) {
            document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
            document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
            document.getElementById(`step-${nextStepNum}`).classList.add('active');
            document.querySelector(`[data-step="${nextStepNum}"]`).classList.add('active');

            if (nextStepNum === 3) {
                populateOrderSummary();
            }
        }
    }

    if (e.target.classList.contains('prev-step')) {
        const currentStep = document.querySelector('.checkout-step.active');
        const prevStepNum = parseInt(currentStep.id.split('-')[1]) - 1;

        if (prevStepNum >= 1) {
            document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
            document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
            document.getElementById(`step-${prevStepNum}`).classList.add('active');
            document.querySelector(`[data-step="${prevStepNum}"]`).classList.add('active');
        }
    }
});

// Populate order summary
function populateOrderSummary() {
    const orderSummary = document.getElementById('order-summary');
    let total = 0;

    orderSummary.innerHTML = '<h4>Order Summary</h4>';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        orderSummary.innerHTML += `
            <div class="order-item">
                <p><strong>${item.name}</strong> (${item.size}, ${item.color})</p>
                <p>Quantity: ${item.quantity} - $${itemTotal.toFixed(2)}</p>
            </div>
        `;
    });

    orderSummary.innerHTML += `<div class="order-total"><strong>Total: $${total.toFixed(2)}</strong></div>`;
}

// Place order
document.addEventListener('submit', (e) => {
    if (e.target.id === 'checkout-form') {
        e.preventDefault();

        const orderId = 'ORD-' + Date.now();
        const orderDate = new Date().toLocaleDateString();
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        const order = {
            id: orderId,
            date: orderDate,
            items: [...cart],
            total: total
        };

        if (!currentUser.orders) {
            currentUser.orders = [];
        }
        currentUser.orders.push(order);

        // Update user in users array
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex > -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }

        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();

        document.getElementById('checkout-modal').style.display = 'none';
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';

        alert(`Order placed successfully! Order ID: ${orderId}`);
    }
});

// Contact form submission
document.addEventListener('submit', (e) => {
    if (e.target.id === 'contact-form') {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        // Simple validation
        if (!data.name || !data.email || !data.subject || !data.message) {
            alert('Please fill in all required fields.');
            return;
        }

        // Simulate form submission
        alert(`Thank you ${data.name}! Your message has been sent successfully. We'll get back to you soon.`);
        e.target.reset();
    }
});

// Wishlist functionality
function updateWishlistDisplay() {
    const wishlistCountElement = document.querySelector('.wishlist-count');
    if (wishlistCountElement) {
        wishlistCountElement.textContent = wishlistCount;
    }
}

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('wishlist-btn')) {
        e.preventDefault();
        const productName = e.target.getAttribute('data-product');
        const index = wishlist.findIndex(item => item.name === productName);

        if (index > -1) {
            wishlist.splice(index, 1);
            wishlistCount--;
            e.target.classList.remove('active');
            alert(`${productName} removed from wishlist`);
        } else {
            const productCard = e.target.closest('.product-card');
            const productPrice = productCard.querySelector('.product-price').textContent.split(' ')[0];
            const productImage = productCard.querySelector('.product-image img').src;

            wishlist.push({
                name: productName,
                price: parseFloat(productPrice.replace('$', '')),
                image: productImage
            });
            wishlistCount++;
            e.target.classList.add('active');
            alert(`${productName} added to wishlist`);
        }

        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        updateWishlistDisplay();
    }
});

// User authentication
function updateUserDisplay() {
    const loginIcon = document.getElementById('login-icon');
    const loginText = loginIcon.querySelector('.login-text');

    if (currentUser) {
        loginText.textContent = currentUser.name;
        loginIcon.addEventListener('click', showProfileModal);
    } else {
        loginText.textContent = 'Login';
        loginIcon.addEventListener('click', showAuthModal);
    }
}

function showAuthModal() {
    const authModal = document.getElementById('auth-modal');
    const overlay = document.getElementById('overlay');
    authModal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function showProfileModal() {
    const profileModal = document.getElementById('profile-modal');
    const overlay = document.getElementById('overlay');

    if (currentUser) {
        document.getElementById('profile-name').textContent = currentUser.name;
        document.getElementById('profile-email').textContent = currentUser.email;
        updateOrderHistory();
    }

    profileModal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateOrderHistory() {
    const orderHistory = document.getElementById('order-history');
    if (currentUser && currentUser.orders) {
        orderHistory.innerHTML = currentUser.orders.map(order =>
            `<div class="order-item">
                <p><strong>Order ID:</strong> ${order.id}</p>
                <p><strong>Date:</strong> ${order.date}</p>
                <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
                <p><strong>Items:</strong> ${order.items.join(', ')}</p>
            </div>`
        ).join('');
    } else {
        orderHistory.innerHTML = '<p>No orders yet.</p>';
    }
}

// Authentication event listeners
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('auth-tab')) {
        const tab = e.target.getAttribute('data-tab');
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        e.target.classList.add('active');
        document.getElementById(`${tab}-form`).classList.add('active');
    }

    if (e.target.id === 'close-auth') {
        document.getElementById('auth-modal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (e.target.id === 'close-profile') {
        document.getElementById('profile-modal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (e.target.id === 'logout-btn') {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateUserDisplay();
        document.getElementById('profile-modal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
        alert('Logged out successfully');
    }
});

// Authentication form submissions
document.addEventListener('submit', (e) => {
    if (e.target.id === 'login-form-element') {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUserDisplay();
            document.getElementById('auth-modal').classList.remove('active');
            document.getElementById('overlay').classList.remove('active');
            document.body.style.overflow = 'auto';
            alert(`Welcome back, ${user.name}!`);
        } else {
            alert('Invalid email or password');
        }
    }

    if (e.target.id === 'register-form-element') {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;

        if (users.find(u => u.email === email)) {
            alert('Email already registered');
            return;
        }

        const newUser = { name, email, password, orders: [] };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserDisplay();
        document.getElementById('auth-modal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
        alert(`Welcome, ${name}! Your account has been created.`);
    }
});

// Product details modal
function showProductDetails(productCard) {
    const productTitle = productCard.querySelector('.product-title').textContent;
    const productPrice = productCard.querySelector('.product-price').textContent;
    const productDescription = productCard.querySelector('.product-description').textContent;
    const productImage = productCard.querySelector('.product-image img').src;

    document.getElementById('details-title').textContent = productTitle;
    document.getElementById('details-price').textContent = productPrice;
    document.getElementById('details-description').textContent = productDescription;
    document.getElementById('details-image').src = productImage;

    const detailsModal = document.getElementById('product-details-modal');
    const overlay = document.getElementById('overlay');
    detailsModal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Details') {
        e.preventDefault();
        const productCard = e.target.closest('.product-card');
        showProductDetails(productCard);
    }

    if (e.target.id === 'close-details') {
        document.getElementById('product-details-modal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (e.target.id === 'add-to-cart-details') {
        const productName = document.getElementById('details-title').textContent;
        const productPrice = document.getElementById('details-price').textContent.split(' ')[0];
        const productImage = document.getElementById('details-image').src;
        const quantity = parseInt(document.getElementById('quantity-input').value);

        for (let i = 0; i < quantity; i++) {
            cart.push({
                name: productName,
                price: parseFloat(productPrice.replace('$', '')),
                image: productImage
            });
        }
        cartCount += quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        alert(`${quantity} x ${productName} added to cart`);
    }

    if (e.target.id === 'wishlist-details') {
        const productName = document.getElementById('details-title').textContent;
        const productPrice = document.getElementById('details-price').textContent.split(' ')[0];
        const productImage = document.getElementById('details-image').src;

        if (!wishlist.find(item => item.name === productName)) {
            wishlist.push({
                name: productName,
                price: parseFloat(productPrice.replace('$', '')),
                image: productImage
            });
            wishlistCount++;
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            updateWishlistDisplay();
            alert(`${productName} added to wishlist`);
        } else {
            alert(`${productName} is already in your wishlist`);
        }
    }
});

// Checkout process
document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Proceed to Checkout') {
        if (!currentUser) {
            alert('Please login to proceed with checkout');
            showAuthModal();
            return;
        }

        if (cart.length === 0) {
            alert('Your cart is empty');
            return;
        }

        showCheckoutModal();
    }
});

function showCheckoutModal() {
    const checkoutModal = document.getElementById('checkout-modal');
    const overlay = document.getElementById('overlay');
    checkoutModal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Populate order summary
    const orderSummary = document.getElementById('order-summary');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    orderSummary.innerHTML = `
        <div class="order-items">
            ${cart.map(item => `<p>${item.name} - $${item.price.toFixed(2)}</p>`).join('')}
        </div>
        <div class="order-total">
            <strong>Total: $${total.toFixed(2)}</strong>
        </div>
    `;
}

document.addEventListener('click', (e) => {
    if (e.target.id === 'close-checkout') {
        document.getElementById('checkout-modal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (e.target.classList.contains('next-step')) {
        const currentStep = e.target.closest('.checkout-step');
        const nextStepNum = parseInt(currentStep.id.split('-')[1]) + 1;
        const nextStep = document.getElementById(`step-${nextStepNum}`);

        if (nextStep) {
            document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
            document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
            nextStep.classList.add('active');
            document.querySelector(`[data-step="${nextStepNum}"]`).classList.add('active');
        }
    }

    if (e.target.classList.contains('prev-step')) {
        const currentStep = e.target.closest('.checkout-step');
        const prevStepNum = parseInt(currentStep.id.split('-')[1]) - 1;
        const prevStep = document.getElementById(`step-${prevStepNum}`);

        if (prevStep) {
            document.querySelectorAll('.checkout-step').forEach(step => step.classList.remove('active'));
            document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
            prevStep.classList.add('active');
            document.querySelector(`[data-step="${prevStepNum}"]`).classList.add('active');
        }
    }
});

document.addEventListener('submit', (e) => {
    if (e.target.id === 'checkout-form') {
        e.preventDefault();

        // Validate form
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        if (!data.firstName || !data.lastName || !data.address || !data.city || !data.zip ||
            !data.cardNumber || !data.expiry || !data.cvv) {
            alert('Please fill in all required fields');
            return;
        }

        // Create order
        const orderId = 'ORD-' + Date.now();
        const orderDate = new Date().toLocaleDateString();
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        const orderItems = cart.map(item => item.name);

        const order = {
            id: orderId,
            date: orderDate,
            total: total,
            items: orderItems
        };

        // Add to user orders
        if (!currentUser.orders) currentUser.orders = [];
        currentUser.orders.push(order);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        // Update users array
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex > -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('users', JSON.stringify(users));
        }

        // Clear cart
        cart = [];
        cartCount = 0;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();

        // Close modal and show confirmation
        document.getElementById('checkout-modal').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = 'auto';

        alert(`Order placed successfully! Order ID: ${orderId}\nTotal: $${total.toFixed(2)}\nThank you for shopping with us!`);
    }
});
