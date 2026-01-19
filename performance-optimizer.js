// performance-optimizer.js - Performance optimization utilities
document.addEventListener('DOMContentLoaded', function() {
    // Performance monitoring
    const performanceMetrics = {
        startTime: performance.now(),
        pageLoadTime: null,
        domReadyTime: null,
        firstPaint: null
    };

    // Track DOM ready time
    performanceMetrics.domReadyTime = performance.now();

    // Track page load time
    window.addEventListener('load', function() {
        performanceMetrics.pageLoadTime = performance.now() - performanceMetrics.startTime;
        console.log(`Page loaded in ${performanceMetrics.pageLoadTime.toFixed(2)}ms`);
        
        // Send performance data to analytics (in a real app)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'timing_complete', {
                'name': 'page_load',
                'value': Math.round(performanceMetrics.pageLoadTime),
                'event_category': 'Performance'
            });
        }
    });

    // Image lazy loading with intersection observer
    const initLazyLoading = () => {
        const lazyImages = [].slice.call(document.querySelectorAll('img[data-src]'));
        
        if ('IntersectionObserver' in window) {
            const lazyImageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const lazyImage = entry.target;
                        lazyImage.src = lazyImage.dataset.src;
                        lazyImage.classList.add('loaded');
                        lazyImageObserver.unobserve(lazyImage);
                        
                        // Track image load time
                        const start = performance.now();
                        lazyImage.onload = () => {
                            const loadTime = performance.now() - start;
                            console.log(`Image loaded in ${loadTime.toFixed(2)}ms: ${lazyImage.src}`);
                        };
                    }
                });
            });

            lazyImages.forEach(lazyImage => {
                lazyImageObserver.observe(lazyImage);
            });
        }
    };

    // Debounce function for scroll/resize events
    const debounce = (func, wait = 100) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    // Throttle function for high-frequency events
    const throttle = (func, limit = 100) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    // Optimize scroll events
    const optimizeScrollEvents = () => {
        const handleScroll = debounce(() => {
            // Your scroll handling code here
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, 10);

        window.addEventListener('scroll', throttle(handleScroll, 16)); // ~60fps
    };

    // Resource hinting
    const addResourceHints = () => {
        // Preconnect to external domains
        const preconnectDomains = [
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com',
            'https://cdnjs.cloudflare.com'
        ];

        preconnectDomains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'preconnect';
            link.href = domain;
            link.crossOrigin = 'anonymous';
            document.head.appendChild(link);
        });

        // Preload critical resources
        const criticalResources = [
            'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap'
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = 'style';
            document.head.appendChild(link);
        });
    };

    // Optimize animations with requestAnimationFrame
    const optimizeAnimations = () => {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        const animateWithRAF = () => {
            animatedElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                const isVisible = (
                    rect.top >= 0 &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
                
                if (isVisible) {
                    requestAnimationFrame(() => {
                        el.classList.add('animated');
                    });
                }
            });
        };

        // Use intersection observer for better performance
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        requestAnimationFrame(() => {
                            entry.target.classList.add('animated');
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            animatedElements.forEach(el => observer.observe(el));
        } else {
            // Fallback for older browsers
            window.addEventListener('scroll', debounce(animateWithRAF, 16));
        }
    };

    // Memory management
    const initMemoryManagement = () => {
        // Clean up event listeners on page unload
        window.addEventListener('beforeunload', () => {
            // Remove all custom event listeners
            const events = ['scroll', 'resize', 'click'];
            events.forEach(event => {
                window.removeEventListener(event, () => {});
            });
        });

        // Periodically clean up unused DOM elements
        setInterval(() => {
            const unusedModals = document.querySelectorAll('.modal:not(.open)');
            unusedModals.forEach(modal => {
                if (!modal.classList.contains('persistent')) {
                    modal.remove();
                }
            });
        }, 30000); // Every 30 seconds
    };

    // Cache DOM queries
    const cacheDOM = () => {
        const cache = {};
        
        return {
            get: (selector) => {
                if (!cache[selector]) {
                    cache[selector] = document.querySelector(selector);
                }
                return cache[selector];
            },
            getAll: (selector) => {
                const key = `all-${selector}`;
                if (!cache[key]) {
                    cache[key] = document.querySelectorAll(selector);
                }
                return cache[key];
            }
        };
    };

    // Initialize all optimizations
    const initOptimizations = () => {
        console.log('Initializing performance optimizations...');
        
        addResourceHints();
        initLazyLoading();
        optimizeScrollEvents();
        optimizeAnimations();
        initMemoryManagement();
        
        // Create DOM cache
        window.domCache = cacheDOM();
        
        // Measure and log performance
        const measurePerformance = () => {
            const timing = performance.timing;
            const loadTime = timing.loadEventEnd - timing.navigationStart;
            const domReadyTime = timing.domContentLoadedEventEnd - timing.navigationStart;
            
            console.log(`Performance Metrics:
                - DOM Ready: ${domReadyTime}ms
                - Page Load: ${loadTime}ms
                - First Paint: ${performanceMetrics.firstPaint || 'N/A'}ms
            `);
        };
        
        // Wait for all resources to load
        setTimeout(measurePerformance, 1000);
    };

    // Initialize on next tick
    setTimeout(initOptimizations, 0);
});