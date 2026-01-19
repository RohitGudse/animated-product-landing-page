// interactive-features.js - Interactive page features and effects
document.addEventListener('DOMContentLoaded', function() {
    // Product comparison feature
    const createComparisonTable = () => {
        const comparisonData = [
            {
                feature: 'Battery Life',
                auraflow: '30 hours',
                competitor1: '20 hours',
                competitor2: '25 hours'
            },
            {
                feature: 'Noise Cancellation',
                auraflow: 'Advanced',
                competitor1: 'Basic',
                competitor2: 'Advanced'
            },
            {
                feature: 'Weight',
                auraflow: '265g',
                competitor1: '290g',
                competitor2: '310g'
            },
            {
                feature: 'Water Resistance',
                auraflow: 'IPX4',
                competitor1: 'None',
                competitor2: 'IPX4'
            },
            {
                feature: 'Warranty',
                auraflow: '2 Years',
                competitor1: '1 Year',
                competitor2: '1 Year'
            },
            {
                feature: 'Price',
                auraflow: '$249',
                competitor1: '$299',
                competitor2: '$349'
            }
        ];

        const comparisonSection = document.createElement('section');
        comparisonSection.className = 'comparison-section';
        comparisonSection.innerHTML = `
            <div class="container">
                <h2 class="section-title">Compare <span>Models</span></h2>
                <div class="comparison-table-container">
                    <table class="comparison-table">
                        <thead>
                            <tr>
                                <th>Feature</th>
                                <th>AuraFlow Pro</th>
                                <th>Brand X</th>
                                <th>Brand Y</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${comparisonData.map(row => `
                                <tr>
                                    <td>${row.feature}</td>
                                    <td class="auraflow-cell">${row.auraflow}</td>
                                    <td>${row.competitor1}</td>
                                    <td>${row.competitor2}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        // Insert before testimonials
        const testimonials = document.querySelector('.testimonials');
        testimonials.parentNode.insertBefore(comparisonSection, testimonials);

        // Add CSS for comparison table
        const style = document.createElement('style');
        style.textContent = `
            .comparison-section {
                padding: 80px 0;
                background: #f8f9fa;
            }
            
            .comparison-table-container {
                overflow-x: auto;
                border-radius: var(--radius);
                box-shadow: var(--shadow);
            }
            
            .comparison-table {
                width: 100%;
                border-collapse: collapse;
                background: white;
            }
            
            .comparison-table th {
                background: var(--primary);
                color: white;
                padding: 20px;
                text-align: left;
                font-weight: 600;
            }
            
            .comparison-table td {
                padding: 15px 20px;
                border-bottom: 1px solid #eee;
            }
            
            .comparison-table tr:hover {
                background: #f9f9ff;
            }
            
            .comparison-table .auraflow-cell {
                background: rgba(58, 54, 224, 0.05);
                font-weight: 600;
                color: var(--primary);
                position: relative;
            }
            
            .comparison-table .auraflow-cell:before {
                content: '✓';
                position: absolute;
                left: 5px;
                color: var(--primary);
                font-weight: bold;
            }
        `;
        document.head.appendChild(style);
    };

    // Interactive pricing calculator
    const createPricingCalculator = () => {
        const calculator = document.createElement('div');
        calculator.className = 'pricing-calculator';
        calculator.innerHTML = `
            <h3>Pricing Calculator</h3>
            <div class="calculator-controls">
                <div class="calculator-row">
                    <label>Quantity:</label>
                    <div class="quantity-selector">
                        <button class="qty-btn minus">-</button>
                        <input type="number" id="quantityInput" value="1" min="1" max="10">
                        <button class="qty-btn plus">+</button>
                    </div>
                </div>
                <div class="calculator-row">
                    <label>Warranty Extension:</label>
                    <select id="warrantySelect">
                        <option value="0">No extension (+$0)</option>
                        <option value="20">1 Year (+$20)</option>
                        <option value="35">2 Years (+$35)</option>
                        <option value="50">3 Years (+$50)</option>
                    </select>
                </div>
                <div class="calculator-row">
                    <label>Shipping:</label>
                    <div class="shipping-options">
                        <label>
                            <input type="radio" name="shipping" value="0" checked>
                            Standard (Free)
                        </label>
                        <label>
                            <input type="radio" name="shipping" value="15">
                            Express (+$15)
                        </label>
                    </div>
                </div>
                <div class="calculator-total">
                    <h4>Total: $<span id="calculatedTotal">249</span></h4>
                    <button class="btn" id="addCalculatedToCart">Add to Cart</button>
                </div>
            </div>
        `;

        // Insert after price in hero section
        const priceContainer = document.querySelector('.price');
        priceContainer.parentNode.insertBefore(calculator, priceContainer.nextSibling.nextSibling);

        // Calculator logic
        const basePrice = 249;
        const quantityInput = calculator.querySelector('#quantityInput');
        const warrantySelect = calculator.querySelector('#warrantySelect');
        const shippingOptions = calculator.querySelectorAll('input[name="shipping"]');
        const calculatedTotal = calculator.querySelector('#calculatedTotal');
        const addCalculatedToCartBtn = calculator.querySelector('#addCalculatedToCart');

        const calculateTotal = () => {
            const quantity = parseInt(quantityInput.value);
            const warranty = parseInt(warrantySelect.value);
            let shipping = 0;
            
            shippingOptions.forEach(option => {
                if (option.checked) {
                    shipping = parseInt(option.value);
                }
            });
            
            const total = (basePrice * quantity) + warranty + shipping;
            calculatedTotal.textContent = total.toFixed(2);
            
            return {
                quantity,
                warranty,
                shipping,
                total
            };
        };

        // Event listeners
        calculator.querySelector('.qty-btn.minus').addEventListener('click', () => {
            if (quantityInput.value > 1) {
                quantityInput.value = parseInt(quantityInput.value) - 1;
                calculateTotal();
            }
        });

        calculator.querySelector('.qty-btn.plus').addEventListener('click', () => {
            if (quantityInput.value < 10) {
                quantityInput.value = parseInt(quantityInput.value) + 1;
                calculateTotal();
            }
        });

        quantityInput.addEventListener('change', calculateTotal);
        warrantySelect.addEventListener('change', calculateTotal);
        shippingOptions.forEach(option => {
            option.addEventListener('change', calculateTotal);
        });

        addCalculatedToCartBtn.addEventListener('click', () => {
            const calculation = calculateTotal();
            alert(`Added ${calculation.quantity} item(s) to cart for $${calculation.total.toFixed(2)}`);
            // In real implementation, this would add to cart
        });

        // Add CSS for calculator
        const style = document.createElement('style');
        style.textContent = `
            .pricing-calculator {
                background: white;
                padding: 25px;
                border-radius: var(--radius);
                box-shadow: var(--shadow);
                margin: 30px 0;
                max-width: 500px;
            }
            
            .pricing-calculator h3 {
                margin-bottom: 20px;
                color: var(--dark);
            }
            
            .calculator-row {
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            
            .calculator-row label {
                font-weight: 500;
                color: var(--dark);
            }
            
            .quantity-selector {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .qty-btn {
                width: 35px;
                height: 35px;
                border-radius: 50%;
                background: var(--light);
                border: none;
                cursor: pointer;
                font-size: 1.2rem;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: var(--transition);
            }
            
            .qty-btn:hover {
                background: var(--primary);
                color: white;
            }
            
            #quantityInput {
                width: 60px;
                padding: 8px;
                text-align: center;
                border: 2px solid #eee;
                border-radius: 6px;
                font-weight: 600;
            }
            
            #warrantySelect {
                padding: 10px 15px;
                border: 2px solid #eee;
                border-radius: 6px;
                background: white;
                min-width: 180px;
            }
            
            .shipping-options {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            
            .shipping-options label {
                display: flex;
                align-items: center;
                gap: 8px;
                cursor: pointer;
            }
            
            .calculator-total {
                margin-top: 25px;
                padding-top: 20px;
                border-top: 2px solid #eee;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .calculator-total h4 {
                margin: 0;
                color: var(--primary);
                font-size: 1.5rem;
            }
        `;
        document.head.appendChild(style);
    };

    // FAQ Accordion
    const createFAQAccordion = () => {
        const faqData = [
            {
                question: 'How long does the battery last?',
                answer: 'The AuraFlow Pro offers up to 30 hours of continuous playback on a single charge with ANC enabled. With ANC turned off, you can enjoy up to 40 hours of listening time.'
            },
            {
                question: 'Is the headphone comfortable for long sessions?',
                answer: 'Yes! Our memory foam ear cushions and adjustable headband are designed for all-day comfort. The lightweight design (only 265g) ensures you can wear them for hours without discomfort.'
            },
            {
                question: 'What devices are compatible?',
                answer: 'AuraFlow Pro connects via Bluetooth 5.2 to any device with Bluetooth capability, including smartphones, tablets, laptops, and smart TVs. It also includes a 3.5mm audio cable for wired connections.'
            },
            {
                question: 'What is the warranty period?',
                answer: 'All AuraFlow Pro headphones come with a 2-year manufacturer warranty covering defects in materials and workmanship. You can also extend the warranty up to 3 years during purchase.'
            },
            {
                question: 'How does the noise cancellation work?',
                answer: 'Our advanced Active Noise Cancellation uses microphones to detect external noise and creates inverse sound waves to cancel it out, allowing you to focus on your audio without distractions.'
            }
        ];

        const faqSection = document.createElement('section');
        faqSection.className = 'faq-section';
        faqSection.innerHTML = `
            <div class="container">
                <h2 class="section-title">Frequently Asked <span>Questions</span></h2>
                <div class="faq-container">
                    ${faqData.map((item, index) => `
                        <div class="faq-item ${index === 0 ? 'active' : ''}">
                            <div class="faq-question">
                                <h4>${item.question}</h4>
                                <span class="faq-toggle">+</span>
                            </div>
                            <div class="faq-answer" style="${index === 0 ? 'display: block;' : 'display: none;'}">
                                <p>${item.answer}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // Insert before footer
        const footer = document.querySelector('footer');
        footer.parentNode.insertBefore(faqSection, footer);

        // Add event listeners
        faqSection.addEventListener('click', (e) => {
            const question = e.target.closest('.faq-question');
            if (question) {
                const item = question.parentElement;
                const answer = item.querySelector('.faq-answer');
                const toggle = question.querySelector('.faq-toggle');
                
                // Close other open items
                document.querySelectorAll('.faq-item.active').forEach(activeItem => {
                    if (activeItem !== item) {
                        activeItem.classList.remove('active');
                        activeItem.querySelector('.faq-answer').style.display = 'none';
                        activeItem.querySelector('.faq-toggle').textContent = '+';
                    }
                });
                
                // Toggle current item
                if (item.classList.contains('active')) {
                    item.classList.remove('active');
                    answer.style.display = 'none';
                    toggle.textContent = '+';
                } else {
                    item.classList.add('active');
                    answer.style.display = 'block';
                    toggle.textContent = '-';
                }
            }
        });

        // Add CSS for FAQ
        const style = document.createElement('style');
        style.textContent = `
            .faq-section {
                padding: 80px 0;
                background: white;
            }
            
            .faq-container {
                max-width: 800px;
                margin: 0 auto;
            }
            
            .faq-item {
                border: 1px solid #eee;
                border-radius: 8px;
                margin-bottom: 15px;
                overflow: hidden;
                transition: var(--transition);
            }
            
            .faq-item.active {
                box-shadow: var(--shadow);
                border-color: var(--primary);
            }
            
            .faq-question {
                padding: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                cursor: pointer;
                background: #f9f9ff;
                transition: var(--transition);
            }
            
            .faq-item.active .faq-question {
                background: rgba(58, 54, 224, 0.05);
            }
            
            .faq-question h4 {
                margin: 0;
                font-size: 1.1rem;
                color: var(--dark);
            }
            
            .faq-toggle {
                font-size: 1.5rem;
                font-weight: 300;
                transition: transform 0.3s ease;
            }
            
            .faq-item.active .faq-toggle {
                transform: rotate(45deg);
            }
            
            .faq-answer {
                padding: 0 20px;
            }
            
            .faq-answer p {
                padding: 20px 0;
                margin: 0;
                color: var(--gray);
                line-height: 1.8;
            }
        `;
        document.head.appendChild(style);
    };

    // Initialize all interactive features
    createComparisonTable();
    createPricingCalculator();
    createFAQAccordion();
});