// advanced-cart.js - Enhanced cart functionality with localStorage
document.addEventListener('DOMContentLoaded', function() {
    // Cart class
    class ShoppingCart {
        constructor() {
            this.items = this.loadCart();
            this.updateCartDisplay();
            this.setupEventListeners();
        }

        // Load cart from localStorage
        loadCart() {
            const savedCart = localStorage.getItem('auraflowCart');
            return savedCart ? JSON.parse(savedCart) : [];
        }

        // Save cart to localStorage
        saveCart() {
            localStorage.setItem('auraflowCart', JSON.stringify(this.items));
        }

        // Add item to cart
        addItem(product, quantity = 1) {
            const existingItemIndex = this.items.findIndex(item => item.id === product.id);
            
            if (existingItemIndex > -1) {
                // Update quantity if item already exists
                this.items[existingItemIndex].quantity += quantity;
            } else {
                // Add new item
                this.items.push({
                    ...product,
                    quantity: quantity
                });
            }
            
            this.saveCart();
            this.updateCartDisplay();
            this.showAddToCartAnimation(product);
        }

        // Remove item from cart
        removeItem(productId) {
            this.items = this.items.filter(item => item.id !== productId);
            this.saveCart();
            this.updateCartDisplay();
        }

        // Update item quantity
        updateQuantity(productId, quantity) {
            const itemIndex = this.items.findIndex(item => item.id === productId);
            
            if (itemIndex > -1) {
                if (quantity <= 0) {
                    this.removeItem(productId);
                } else {
                    this.items[itemIndex].quantity = quantity;
                }
                
                this.saveCart();
                this.updateCartDisplay();
            }
        }

        // Get cart total
        getTotal() {
            return this.items.reduce((total, item) => {
                return total + (item.price * item.quantity);
            }, 0);
        }

        // Get item count
        getItemCount() {
            return this.items.reduce((count, item) => {
                return count + item.quantity;
            }, 0);
        }

        // Update cart display
        updateCartDisplay() {
            const cartCount = document.getElementById('cartCount');
            const cartItemsContainer = document.getElementById('cartItems');
            const emptyCartMessage = document.getElementById('emptyCartMessage');
            const cartTotal = document.getElementById('cartTotal');
            const totalAmount = document.getElementById('totalAmount');
            const checkoutBtn = document.getElementById('checkoutBtn');

            // Update cart count
            cartCount.textContent = this.getItemCount();

            // Update cart items
            cartItemsContainer.innerHTML = '';
            
            if (this.items.length === 0) {
                emptyCartMessage.style.display = 'block';
                cartTotal.style.display = 'none';
                checkoutBtn.style.display = 'none';
            } else {
                emptyCartMessage.style.display = 'none';
                cartTotal.style.display = 'flex';
                checkoutBtn.style.display = 'block';
                
                // Add each item to cart display
                this.items.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <div class="cart-item-controls">
                                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                <span class="item-quantity">${item.quantity}</span>
                                <button class="quantity-btn plus" data-id="${item.id}">+</button>
                            </div>
                            <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                    `;
                    cartItemsContainer.appendChild(cartItem);
                });

                // Update total
                totalAmount.textContent = this.getTotal().toFixed(2);
            }
        }

        // Show add to cart animation
        showAddToCartAnimation(product) {
            const button = event ? event.target.closest('.btn') : document.querySelector('#addToCartBtn');
            const buttonRect = button.getBoundingClientRect();
            const cartIcon = document.getElementById('cartIcon');
            const cartIconRect = cartIcon.getBoundingClientRect();

            // Create animation element
            const animationEl = document.createElement('div');
            animationEl.className = 'add-to-cart-animation';
            animationEl.innerHTML = '<i class="fas fa-headphones"></i>';
            
            // Calculate animation path
            const startX = buttonRect.left + buttonRect.width / 2;
            const startY = buttonRect.top + buttonRect.height / 2;
            const endX = cartIconRect.left + cartIconRect.width / 2;
            const endY = cartIconRect.top + cartIconRect.height / 2;

            // Set animation properties
            animationEl.style.cssText = `
                position: fixed;
                left: ${startX}px;
                top: ${startY}px;
                width: 50px;
                height: 50px;
                background: var(--primary);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 1.2rem;
                z-index: 10000;
                pointer-events: none;
            `;

            document.body.appendChild(animationEl);

            // Start animation
            requestAnimationFrame(() => {
                animationEl.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                animationEl.style.transform = `translate(${endX - startX}px, ${endY - startY}px) scale(0.3)`;
                animationEl.style.opacity = '0.5';
            });

            // Remove animation element after completion
            setTimeout(() => {
                document.body.removeChild(animationEl);
            }, 800);

            // Show success message
            this.showCartNotification(`${product.name} added to cart!`);
        }

        // Show cart notification
        showCartNotification(message) {
            // Remove existing notifications
            const existingNotifications = document.querySelectorAll('.cart-notification');
            existingNotifications.forEach(n => n.remove());

            // Create notification
            const notification = document.createElement('div');
            notification.className = 'cart-notification';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--primary);
                color: white;
                padding: 15px 25px;
                border-radius: 8px;
                box-shadow: var(--shadow-lg);
                z-index: 10000;
                transform: translateX(150%);
                transition: transform 0.3s ease;
                display: flex;
                align-items: center;
                gap: 10px;
            `;

            notification.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
                <a href="#" id="viewCartLink" style="margin-left: 15px; color: white; text-decoration: underline;">View Cart</a>
            `;

            document.body.appendChild(notification);

            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 10);

            // Add click event to view cart link
            notification.querySelector('#viewCartLink').addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('cartModal').classList.add('open');
                notification.style.transform = 'translateX(150%)';
            });

            // Remove after 4 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(150%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }, 4000);
        }

        // Setup event listeners
        setupEventListeners() {
            // Add to cart buttons
            document.querySelectorAll('.btn[id*="AddToCart"]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const product = {
                        id: Date.now(), // In real app, this would be actual product ID
                        name: 'AuraFlow Pro Wireless Headphones',
                        price: 249,
                        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
                    };
                    this.addItem(product, 1);
                });
            });

            // Cart modal events
            document.addEventListener('click', (e) => {
                // Quantity controls
                if (e.target.classList.contains('quantity-btn')) {
                    const productId = parseInt(e.target.dataset.id);
                    const isPlus = e.target.classList.contains('plus');
                    const item = this.items.find(item => item.id === productId);
                    
                    if (item) {
                        const newQuantity = isPlus ? item.quantity + 1 : item.quantity - 1;
                        this.updateQuantity(productId, newQuantity);
                    }
                }

                // Remove item
                if (e.target.closest('.remove-item')) {
                    const productId = parseInt(e.target.closest('.remove-item').dataset.id);
                    this.removeItem(productId);
                }

                // Checkout button
                if (e.target.id === 'checkoutBtn') {
                    this.proceedToCheckout();
                }
            });

            // Clear cart button
            const clearCartBtn = document.createElement('button');
            clearCartBtn.className = 'btn btn-secondary';
            clearCartBtn.textContent = 'Clear Cart';
            clearCartBtn.style.marginTop = '15px';
            clearCartBtn.addEventListener('click', () => {
                if (confirm('Are you sure you want to clear your cart?')) {
                    this.items = [];
                    this.saveCart();
                    this.updateCartDisplay();
                    this.showCartNotification('Cart cleared successfully');
                }
            });

            const checkoutBtnContainer = document.querySelector('.checkout-btn');
            checkoutBtnContainer.parentNode.insertBefore(clearCartBtn, checkoutBtnContainer.nextSibling);
        }

        // Proceed to checkout
        proceedToCheckout() {
            if (this.items.length === 0) {
                this.showCartNotification('Your cart is empty');
                return;
            }

            // Create checkout modal
            const checkoutModal = document.createElement('div');
            checkoutModal.className = 'checkout-modal';
            checkoutModal.innerHTML = `
                <div class="checkout-content">
                    <div class="checkout-header">
                        <h3>Checkout</h3>
                        <button class="close-checkout">&times;</button>
                    </div>
                    <div class="checkout-body">
                        <p>Order Total: <strong>$${this.getTotal().toFixed(2)}</strong></p>
                        <p>This is a demo. In a real application, this would redirect to a payment processor.</p>
                        <div class="checkout-actions">
                            <button class="btn" id="confirmCheckout">Confirm Order</button>
                            <button class="btn btn-secondary close-checkout">Cancel</button>
                        </div>
                    </div>
                </div>
            `;

            checkoutModal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;

            checkoutModal.querySelector('.checkout-content').style.cssText = `
                background: white;
                padding: 30px;
                border-radius: var(--radius);
                max-width: 500px;
                width: 90%;
                transform: translateY(-20px);
                transition: transform 0.3s ease;
            `;

            document.body.appendChild(checkoutModal);

            // Animate in
            setTimeout(() => {
                checkoutModal.style.opacity = '1';
                checkoutModal.querySelector('.checkout-content').style.transform = 'translateY(0)';
            }, 10);

            // Close checkout modal
            const closeCheckout = () => {
                checkoutModal.style.opacity = '0';
                checkoutModal.querySelector('.checkout-content').style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    document.body.removeChild(checkoutModal);
                }, 300);
            };

            checkoutModal.querySelectorAll('.close-checkout').forEach(btn => {
                btn.addEventListener('click', closeCheckout);
            });

            // Confirm checkout
            checkoutModal.querySelector('#confirmCheckout').addEventListener('click', () => {
                this.showCartNotification('Order placed successfully! Thank you for your purchase.');
                this.items = [];
                this.saveCart();
                this.updateCartDisplay();
                document.getElementById('cartModal').classList.remove('open');
                closeCheckout();
            });

            // Close on background click
            checkoutModal.addEventListener('click', (e) => {
                if (e.target === checkoutModal) {
                    closeCheckout();
                }
            });
        }
    }

    // Initialize cart
    const cart = new ShoppingCart();
});