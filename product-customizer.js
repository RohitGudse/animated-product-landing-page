// product-customizer.js - Product color and feature customization
document.addEventListener('DOMContentLoaded', function() {
    // Product variants
    const productVariants = [
        {
            id: 1,
            name: 'Midnight Black',
            color: '#1a1a2e',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            price: 249,
            available: true
        },
        {
            id: 2,
            name: 'Arctic White',
            color: '#ffffff',
            image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            price: 259,
            available: true
        },
        {
            id: 3,
            name: 'Ocean Blue',
            color: '#3a36e0',
            image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            price: 269,
            available: true
        },
        {
            id: 4,
            name: 'Forest Green',
            color: '#2ecc71',
            image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
            price: 279,
            available: false
        }
    ];

    // Current selected variant
    let selectedVariant = productVariants[0];

    // Create color selector
    const createColorSelector = () => {
        const selectorContainer = document.createElement('div');
        selectorContainer.className = 'color-selector';
        selectorContainer.innerHTML = `
            <h3>Choose Color</h3>
            <div class="color-options"></div>
        `;
        
        // Add to product details section
        const productDetails = document.querySelector('.details-text');
        productDetails.insertBefore(selectorContainer, productDetails.querySelector('ul'));

        // Create color options
        const colorOptions = selectorContainer.querySelector('.color-options');
        
        productVariants.forEach(variant => {
            const colorOption = document.createElement('div');
            colorOption.className = `color-option ${variant.available ? '' : 'unavailable'}`;
            colorOption.dataset.id = variant.id;
            colorOption.style.backgroundColor = variant.color;
            colorOption.title = `${variant.name}${variant.available ? '' : ' (Out of Stock)'}`;
            
            if (variant.id === selectedVariant.id) {
                colorOption.classList.add('selected');
            }
            
            colorOption.innerHTML = variant.available ? 
                `<span class="checkmark"><i class="fas fa-check"></i></span>` :
                `<span class="unavailable-icon"><i class="fas fa-times"></i></span>`;
            
            colorOption.addEventListener('click', () => {
                if (!variant.available) return;
                
                // Update selected variant
                selectedVariant = variant;
                
                // Update UI
                document.querySelectorAll('.color-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                colorOption.classList.add('selected');
                
                // Update product image
                updateProductImage(variant.image);
                
                // Update price
                updatePrice(variant.price);
                
                // Show notification
                showNotification(`Switched to ${variant.name}`);
            });
            
            colorOptions.appendChild(colorOption);
        });
    };

    // Update product image
    const updateProductImage = (imageUrl) => {
        const heroImage = document.querySelector('.hero-image img');
        const detailsImage = document.querySelector('.details-image img');
        
        // Add fade out effect
        heroImage.style.opacity = '0.3';
        detailsImage.style.opacity = '0.3';
        
        setTimeout(() => {
            heroImage.src = imageUrl;
            detailsImage.src = imageUrl;
            
            // Add fade in effect
            heroImage.style.transition = 'opacity 0.5s ease';
            detailsImage.style.transition = 'opacity 0.5s ease';
            heroImage.style.opacity = '1';
            detailsImage.style.opacity = '1';
        }, 300);
    };

    // Update price display
    const updatePrice = (price) => {
        const priceElement = document.querySelector('.current-price');
        const oldPrice = document.querySelector('.old-price');
        
        // Animate price change
        priceElement.style.transform = 'scale(1.1)';
        priceElement.style.color = 'var(--secondary)';
        
        setTimeout(() => {
            priceElement.textContent = `$${price}`;
            priceElement.style.transform = 'scale(1)';
            priceElement.style.color = 'var(--primary)';
        }, 200);
    };

    // Show notification
    const showNotification = (message) => {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--primary);
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            transform: translateX(150%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(150%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    };

    // Add CSS for color selector
    const style = document.createElement('style');
    style.textContent = `
        .color-selector {
            margin: 25px 0;
        }
        
        .color-selector h3 {
            font-size: 1.2rem;
            margin-bottom: 15px;
            color: var(--dark);
        }
        
        .color-options {
            display: flex;
            gap: 15px;
            margin-bottom: 20px;
        }
        
        .color-option {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            position: relative;
            border: 3px solid transparent;
            transition: all 0.3s ease;
            box-shadow: 0 3px 10px rgba(0,0,0,0.1);
        }
        
        .color-option:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        
        .color-option.selected {
            border-color: var(--primary);
            transform: scale(1.1);
        }
        
        .color-option.unavailable {
            opacity: 0.5;
            cursor: not-allowed;
            position: relative;
        }
        
        .color-option.unavailable:after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 120%;
            height: 2px;
            background: #ff4757;
            transform: translate(-50%, -50%) rotate(45deg);
        }
        
        .color-option .checkmark,
        .color-option .unavailable-icon {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: white;
            font-size: 0.8rem;
            text-shadow: 0 1px 3px rgba(0,0,0,0.3);
        }
    `;
    document.head.appendChild(style);

    // Initialize color selector
    createColorSelector();
});