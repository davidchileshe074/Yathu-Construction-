document.addEventListener('DOMContentLoaded', () => {
    
    /* ==============================================
       1. Mobile Menu Toggle
       ============================================== */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav-link');

    // Show Menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    // Hide Menu
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Hide menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    /* ==============================================
       2. Sticky Header & Active Link
       ============================================== */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');

    function scrollActive() {
        const scrollY = window.scrollY;

        // Sticky Header
        if (scrollY >= 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-list a[href*=${sectionId}]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', scrollActive);

    /* ==============================================
       3. Scroll Reveal Animation
       ============================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-right, .fade-in-left');
    animatedElements.forEach(el => observer.observe(el));

    /* ==============================================
       4. Form Validation
       ============================================== */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get fields
            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const messageInput = document.getElementById('message');
            
            // Get error elements
            const nameErr = document.getElementById('name-err');
            const phoneErr = document.getElementById('phone-err');
            const messageErr = document.getElementById('message-err');
            const successMsg = document.getElementById('form-success');
            
            // Reset errors
            nameErr.textContent = '';
            phoneErr.textContent = '';
            messageErr.textContent = '';
            successMsg.style.display = 'none';
            
            let isValid = true;
            
            // Validate Name
            if (nameInput.value.trim() === '') {
                nameErr.textContent = 'Please enter your full name.';
                isValid = false;
            }
            
            // Validate Phone
            if (phoneInput.value.trim() === '') {
                phoneErr.textContent = 'Please enter your phone number.';
                isValid = false;
            } else if (!/^[+]?[\d\s-]{9,}$/.test(phoneInput.value.trim())) {
                phoneErr.textContent = 'Please enter a valid phone number.';
                isValid = false;
            }
            
            // Validate Message
            if (messageInput.value.trim() === '') {
                messageErr.textContent = 'Please enter your message.';
                isValid = false;
            }
            
            // Submit if valid
            if (isValid) {
                // Here you would typically send the data to a server
                // Display success message
                successMsg.style.display = 'block';
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 5000);
            }
        });
    }
});
