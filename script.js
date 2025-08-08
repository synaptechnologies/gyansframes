 // Function to show custom message box
        function showMessageBox(title, message) {
            const messageBox = document.getElementById('messageBox');
            const messageBoxTitle = document.getElementById('messageBoxTitle');
            const messageBoxText = document.getElementById('messageBoxText');
            const closeBtn = messageBox.querySelector('.close-btn');
            const okBtn = messageBox.querySelector('.message-box-ok-btn');

            messageBoxTitle.textContent = title;
            messageBoxText.textContent = message;
            messageBox.style.display = 'flex'; // Use flex to center content

            const closeMessageBox = () => {
                messageBox.style.display = 'none';
            };

            closeBtn.onclick = closeMessageBox;
            okBtn.onclick = closeMessageBox;

            // Close when clicking outside the content
            window.onclick = function(event) {
                if (event.target == messageBox) {
                    closeMessageBox();
                }
            };
        }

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

        // Contact Form Submission
        const contactForm = document.getElementById('contactForm');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Here you would typically send the form data to a server
            // For this example, we'll just show a success message using the custom message box
            showMessageBox('Message Sent!', `Thank you, ${name}! Your message has been sent successfully. We'll get back to you soon.`);

            // Reset the form
            contactForm.reset();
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
