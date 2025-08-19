
// ==========================================================================
// Mobile Navigation Toggle
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Get mobile menu elements
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    // Toggle mobile menu
    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnToggle = mobileMenu.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// ==========================================================================
// FAQ Accordion Functionality
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Get all FAQ items
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// ==========================================================================
// Smooth Scrolling for Anchor Links
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Get all anchor links that start with #
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only apply smooth scrolling if target exists
            if (targetId !== '#' && document.querySelector(targetId)) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ==========================================================================
// Form Enhancement (for contact page)
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        // Add form validation feedback
        const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim() === '') {
                    this.style.borderColor = '#dc3545';
                } else {
                    this.style.borderColor = '#28a745';
                }
            });
            
            input.addEventListener('input', function() {
                if (this.style.borderColor === '#dc3545' && this.value.trim() !== '') {
                    this.style.borderColor = '#28a745';
                }
            });
        });
        
        // Email validation
        const emailInput = contactForm.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (this.value && !emailRegex.test(this.value)) {
                    this.style.borderColor = '#dc3545';
                } else if (this.value) {
                    this.style.borderColor = '#28a745';
                }
            });
        }
    }
});

// ==========================================================================
// Scroll-to-Top Functionality
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Create scroll-to-top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-to-top';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 20px;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top when button is clicked
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = 'var(--secondary-color)';
        this.style.transform = 'translateY(-3px)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = 'var(--primary-color)';
        this.style.transform = 'translateY(0)';
    });
});

// ==========================================================================
// Contact Form URL Parameter Handler
// ==========================================================================

document.addEventListener('DOMContentLoaded', function() {
    // Only run this script on the contact page
    if (window.location.pathname.includes('contact.html') || 
        (window.location.pathname === '/' && window.location.search.includes('service='))) {
        
        // Get URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const serviceParam = urlParams.get('service');
        
        if (serviceParam) {
            // Find the message textarea
            const messageTextarea = document.querySelector('#message');
            
            if (messageTextarea) {
                // Decode the URL-encoded service name and create a pre-filled message
                const serviceName = decodeURIComponent(serviceParam);
                const prefilledMessage = `Hi, I'm interested in learning more about your ${serviceName} service. Please provide more information about pricing and how we can get started.

Project details: `;
                
                // Set the value and trigger any validation styling
                messageTextarea.value = prefilledMessage;
                
                // Move cursor to the end for user convenience
                messageTextarea.focus();
                messageTextarea.setSelectionRange(prefilledMessage.length, prefilledMessage.length);
                
                // Trigger border color change if validation is active
                if (messageTextarea.style.borderColor === '#dc3545') {
                    messageTextarea.style.borderColor = '#28a745';
                }
            }
            
            // Also try to pre-select the service in the dropdown if it exists
            const serviceSelect = document.querySelector('#service');
            if (serviceSelect) {
                // Create a mapping of service names to option values
                const serviceMapping = {
                    'Review Outreach Strategy': 'review-outreach',
                    'Digital PR Strategy': 'digital-pr',
                    'Brand Positioning': 'brand-positioning',
                    'Customer Relations': 'customer-relations',
                    'Content Marketing': 'consultation', // Default to consultation if not exact match
                    'Social Media Management': 'consultation' // Default to consultation if not exact match
                };
                
                const mappedValue = serviceMapping[serviceName] || 'consultation';
                serviceSelect.value = mappedValue;
            }
        }
    }
});
