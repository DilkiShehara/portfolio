// Prevent browser from restoring scroll position on refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       MOBILE MENU TOGGLE
       ========================================================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            // Toggle icon menu / close
            const icon = navToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('open')) {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                lucide.createIcons();
            }
        });

        // Close menu when clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    /* ==========================================================================
       SCROLL-TRIGGERED ANIMATIONS (Intersection Observer)
       ========================================================================== */
    const animElements = document.querySelectorAll('.animate-on-scroll');
    
    const animObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Unobserve once animated to keep performance optimal
                observer.unobserve(entry.target);
            }
        });
    }, animObserverOptions);

    animElements.forEach(el => animObserver.observe(el));

    /* ==========================================================================
       SCROLL-SPY ACTIVE NAV LINKS
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navSpyObserverOptions = {
        threshold: 0.3,
        rootMargin: '-10% 0px -60% 0px'
    };

    const navSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navSpyObserverOptions);

    sections.forEach(section => navSpyObserver.observe(section));

    /* ==========================================================================
       DOWNLOAD CV INTERACTION
       ========================================================================== */
    const downloadCvBtn = document.getElementById('downloadCvBtn');
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const originalContent = downloadCvBtn.innerHTML;
            
            // Visual feedback
            downloadCvBtn.style.pointerEvents = 'none';
            downloadCvBtn.innerHTML = `<i data-lucide="loader" class="spin"></i> Preparing PDF...`;
            lucide.createIcons();
            
            // Add spin animation class to loader icon
            const loaderIcon = downloadCvBtn.querySelector('i');
            if (loaderIcon) {
                loaderIcon.style.animation = 'spin 1s linear infinite';
            }

            // Simulate file download after delay
            setTimeout(() => {
                downloadCvBtn.innerHTML = `<i data-lucide="check"></i> Download Started`;
                lucide.createIcons();
                
                // Trigger real PDF download from Google Drive
                const realLink = document.createElement('a');
                // Use the Google Drive direct export URL format
                realLink.href = 'https://drive.google.com/uc?export=download&id=1D8LzEPn_KLo4Ob06doUp1mYR4pIzzMpi';
                realLink.target = '_blank';
                document.body.appendChild(realLink);
                realLink.click();
                document.body.removeChild(realLink);

                setTimeout(() => {
                    downloadCvBtn.innerHTML = originalContent;
                    downloadCvBtn.style.pointerEvents = 'auto';
                    lucide.createIcons();
                }, 2000);
            }, 1500);
        });
    }

    // Add keyframes for inline spinner dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    /* ==========================================================================
       CONTACT FORM HANDLING
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm && formStatus && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('fullName').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const messageInput = document.getElementById('message').value.trim();

            if (!nameInput || !emailInput || !messageInput) {
                showStatus('Please fill in all fields.', 'error');
                return;
            }

            // Send message via FormSubmit API
            submitBtn.disabled = true;
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>Sending...</span> <i data-lucide="loader"></i>`;
            lucide.createIcons();
            const spinIcon = submitBtn.querySelector('i');
            if (spinIcon) {
                spinIcon.style.animation = 'spin 1s linear infinite';
            }
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            fetch("https://formsubmit.co/ajax/dilki.shehara0425@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput,
                    email: emailInput,
                    message: messageInput
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showStatus("Message sent successfully! Dilki will contact you shortly.", "success");
                    contactForm.reset();
                } else {
                    showStatus("Failed to send message. Please try again.", "error");
                }
            })
            .catch(error => {
                showStatus("An error occurred. Please check your connection.", "error");
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                lucide.createIcons();
            });
        });
    }

    function showStatus(message, type) {
        formStatus.className = `form-status ${type}`;
        formStatus.textContent = message;
    }
});
