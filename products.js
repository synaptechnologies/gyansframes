// Mobile Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        // Product Filter
        const filterBtns = document.querySelectorAll('.filter-btn');
        const productCards = document.querySelectorAll('.product-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter products
                const filter = btn.getAttribute('data-filter');
                productCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        // Product Sort
        const sortSelect = document.getElementById('sort');
        const productGrid = document.querySelector('.product-grid');

        sortSelect.addEventListener('change', () => {
            const sortValue = sortSelect.value;
            const products = Array.from(productGrid.children);

            products.sort((a, b) => {
                if (sortValue === 'price-low') {
                    const priceA = parseFloat(a.querySelector('.product-price').textContent.replace('GHC ', ''));
                    const priceB = parseFloat(b.querySelector('.product-price').textContent.replace('GHC ', ''));
                    return priceA - priceB;
                } else if (sortValue === 'price-high') {
                    const priceA = parseFloat(a.querySelector('.product-price').textContent.replace('GHC ', ''));
                    const priceB = parseFloat(b.querySelector('.product-price').textContent.replace('GHC ', ''));
                    return priceB - priceA;
                } else if (sortValue === 'name') {
                    const nameA = a.querySelector('h3').textContent;
                    const nameB = b.querySelector('h3').textContent;
                    return nameA.localeCompare(nameB);
                } else {
                    return 0;
                }
            });

            // Re-append sorted products
            products.forEach(product => productGrid.appendChild(product));
        });

        // Product Modal
        const modal = document.getElementById('productModal');
        const closeModal = document.querySelector('.close-modal');
        const viewDetailsBtns = document.querySelectorAll('.view-details');
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalPrice = document.getElementById('modalPrice');
        const modalDescription = document.getElementById('modalDescription');
        const modalSizeOptions = document.getElementById('modalSizeOptions');
        const decreaseQty = document.getElementById('decreaseQty');
        const increaseQty = document.getElementById('increaseQty');
        const quantityInput = document.getElementById('quantity');

        // Product data
        const productData = {
            1: {
                title: 'Table Top Frames',
                price: 'GHC 49.99',
                image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
                description: 'Our elegant table top frames are perfect for displaying your cherished memories on desks, shelves, or side tables. Made with high-quality materials and attention to detail, these frames add a touch of sophistication to any space.',
                sizes: ['Small', 'Medium', 'Large']
            },
            2: {
                title: 'Phone Cover Images',
                price: 'GHC 39.99',
                image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80',
                description: 'Personalize your phone with our custom phone cover images. Choose from our collection of designs or provide your own photos to create a unique phone case that reflects your personality and style.',
                sizes: ['iPhone', 'Samsung', 'Others']
            },
            3: {
                title: 'Custom T-Shirts',
                price: 'GHC 69.99',
                image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80',
                description: 'Express yourself with our high-quality custom printed t-shirts. Made from comfortable, durable fabric and printed with vibrant, long-lasting inks. Perfect for personal use, events, or as gifts.',
                sizes: ['S', 'M', 'L', 'XL', 'XXL']
            },
            4: {
                title: 'Glass Frames',
                price: 'GHC 89.99',
                image: 'https://images.unsplash.com/photo-1593699293469-7c91f10a4f61?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1776&q=80',
                description: 'Our premium glass frames add elegance and sophistication to any artwork or photograph. With crystal-clear glass and sturdy construction, these frames protect and showcase your treasures in style.',
                sizes: ['A4', 'A3', 'A2']
            },
            5: {
                title: 'Ring Frames',
                price: 'GHC 59.99',
                image: 'https://images.unsplash.com/photo-1622634213747-5ae486e21b31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
                description: 'Specialized frames designed to beautifully display rings and other jewelry. Perfect for showcasing engagement rings, heirlooms, or special pieces. Available in various styles to match your decor.',
                sizes: ['Single', 'Double', 'Collection']
            },
            6: {
                title: 'Custom Designs',
                price: 'Starting at GHC 79.99',
                image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
                description: 'Looking for something truly unique? Our custom design service allows you to create personalized frames and designs tailored to your specific requirements. Work with our designers to bring your vision to life.',
                sizes: ['Personal', 'Business', 'Gift']
            }
        };

        // Open modal with product details
        viewDetailsBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = btn.getAttribute('data-id');
                const product = productData[productId];

                modalImage.src = product.image;
                modalTitle.textContent = product.title;
                modalPrice.textContent = product.price;
                modalDescription.textContent = product.description;

                // Clear and populate size options
                modalSizeOptions.innerHTML = '';
                product.sizes.forEach(size => {
                    const sizeBtn = document.createElement('button');
                    sizeBtn.classList.add('size-option-btn');
                    sizeBtn.textContent = size;
                    modalSizeOptions.appendChild(sizeBtn);
                });

                // Show modal
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        });

        // Close modal
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        // Quantity selector
        decreaseQty.addEventListener('click', () => {
            let quantity = parseInt(quantityInput.value);
            if (quantity > 1) {
                quantityInput.value = quantity - 1;
            }
        });

        increaseQty.addEventListener('click', () => {
            let quantity = parseInt(quantityInput.value);
            quantityInput.value = quantity + 1;
        });

        // Add scroll effect to header
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        });
