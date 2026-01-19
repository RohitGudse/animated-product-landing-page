     // DOM Elements
        const header = document.getElementById('header');
        const mobileToggle = document.getElementById('mobileToggle');
        const navLinks = document.querySelector('.nav-links');
        const cartIcon = document.getElementById('cartIcon');
        const cartCount = document.getElementById('cartCount');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.getElementById('closeCart');
        const cartItems = document.getElementById('cartItems');
        const emptyCartMessage = document.getElementById('emptyCartMessage');
        const cartTotal = document.getElementById('cartTotal');
        const totalAmount = document.getElementById('totalAmount');
        const checkoutBtn = document.getElementById('checkoutBtn');
        
        // Add to cart buttons
        const addToCartBtn = document.getElementById('addToCartBtn');
        const detailsAddToCartBtn = document.getElementById('detailsAddToCartBtn');
        const ctaAddToCartBtn = document.getElementById('ctaAddToCartBtn');
        
        // Testimonial elements
        const testimonialSlides = document.querySelectorAll('.testimonial-slide');
        const testimonialDots = document.querySelectorAll('.testimonial-dot');
        
        // Cart state
        let cart = [];
        let cartItemCount = 0;
        let cartTotalPrice = 0;
        
        // Header scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Mobile menu toggle
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Cart functions
        function updateCart() {
            cartItemCount = cart.length;
            cartCount.textContent = cartItemCount;
            
            if (cartItemCount === 0) {
                emptyCartMessage.style.display = 'block';
                cartTotal.style.display = 'none';
                checkoutBtn.style.display = 'none';
            } else {
                emptyCartMessage.style.display = 'none';
                cartTotal.style.display = 'flex';
                checkoutBtn.style.display = 'block';
                
                // Calculate total
                cartTotalPrice = cart.reduce((total, item) => total + item.price, 0);
                totalAmount.textContent = cartTotalPrice;
                
                // Update cart items display
                cartItems.innerHTML = '';
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <p class="cart-item-price">$${item.price}</p>
                        </div>
                    `;
                    cartItems.appendChild(cartItem);
                });
            }
        }
        
        // Add to cart with animation
        function addToCartWithAnimation(button) {
            // Get button position
            const buttonRect = button.getBoundingClientRect();
            const buttonX = buttonRect.left + buttonRect.width / 2;
            const buttonY = buttonRect.top + buttonRect.height / 2;
            
            // Get cart icon position
            const cartIconRect = cartIcon.getBoundingClientRect();
            const cartX = cartIconRect.left + cartIconRect.width / 2;
            const cartY = cartIconRect.top + cartIconRect.height / 2;
            
            // Calculate animation end position
            const endX = cartX - buttonX;
            const endY = cartY - buttonY;
            
            // Create animation element
            const animationEl = document.createElement('div');
            animationEl.className = 'add-to-cart-animation';
            animationEl.innerHTML = '<i class="fas fa-cart-plus"></i>';
            animationEl.style.setProperty('--end-x', `${endX}px`);
            animationEl.style.setProperty('--end-y', `${endY}px`);
            animationEl.style.left = `${buttonX}px`;
            animationEl.style.top = `${buttonY}px`;
            
            document.body.appendChild(animationEl);
            
            // Add to cart after animation starts
            setTimeout(() => {
                // Add item to cart
                cart.push({
                    name: 'AuraFlow Pro Wireless Headphones',
                    price: 249,
                    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80'
                });
                
                updateCart();
                
                // Show cart modal
                cartModal.classList.add('open');
            }, 300);
            
            // Remove animation element after animation completes
            setTimeout(() => {
                animationEl.remove();
            }, 1200);
        }
        
        // Add to cart button events
        addToCartBtn.addEventListener('click', () => addToCartWithAnimation(addToCartBtn));
        detailsAddToCartBtn.addEventListener('click', () => addToCartWithAnimation(detailsAddToCartBtn));
        ctaAddToCartBtn.addEventListener('click', () => addToCartWithAnimation(ctaAddToCartBtn));
        
        // Cart modal events
        cartIcon.addEventListener('click', () => {
            cartModal.classList.add('open');
        });
        
        closeCart.addEventListener('click', () => {
            cartModal.classList.remove('open');
        });
        
        // Close cart when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.classList.remove('open');
            }
        });
        
        // Testimonial slider
        let currentSlide = 0;
        
        function showSlide(slideIndex) {
            // Hide all slides
            testimonialSlides.forEach(slide => {
                slide.classList.remove('active');
            });
            
            // Remove active class from all dots
            testimonialDots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            // Show current slide and activate corresponding dot
            testimonialSlides[slideIndex].classList.add('active');
            testimonialDots[slideIndex].classList.add('active');
            currentSlide = slideIndex;
        }
        
        // Dot click events
        testimonialDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const slideIndex = parseInt(dot.getAttribute('data-slide'));
                showSlide(slideIndex);
            });
        });
        
        // Auto slide testimonial every 5 seconds
        setInterval(() => {
            let nextSlide = currentSlide + 1;
            if (nextSlide >= testimonialSlides.length) {
                nextSlide = 0;
            }
            showSlide(nextSlide);
        }, 5000);
        
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Initialize cart
        updateCart();
        
        // Add pulse animation to CTA button every 10 seconds
        setInterval(() => {
            ctaAddToCartBtn.style.animation = 'pulse 1.5s ease';
            setTimeout(() => {
                ctaAddToCartBtn.style.animation = '';
            }, 1500);
        }, 10000);