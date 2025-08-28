// Main JavaScript file for Portfolio Dashboard
class PortfolioApp {
    constructor() {
        this.currentSection = 'home';
        this.isNavOpen = false;
        this.skillsAnimated = false;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.setupIntersectionObserver();
        this.animateSkillBars();
        this.setupFormHandling();
        this.setupSmoothScrolling();
        
        // Initialize the app
        this.showSection('home');
        this.updateActiveNavLink('home');
        
        console.log('Portfolio Dashboard initialized successfully');
    }
    
    setupEventListeners() {
            // ===== Navigation Toggle =====
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');

        if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active'); // menu show/hide
        });
        }

        // ===== Smooth Scroll for Nav Links =====
        document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault(); // default jump ko roka
            const sectionId = link.getAttribute('href'); 
            const section = document.querySelector(sectionId);

            if (section) {
            section.scrollIntoView({ behavior: 'smooth' }); // smooth scroll
            }

            // Mobile menu close after clicking link
            navMenu.classList.remove('active');
        });
        });

        // ===== Smooth Scroll for Buttons with data-target =====
        document.querySelectorAll(".btn").forEach(button => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("data-target");
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
            }
            // agar button se menu open hai to usse bhi band kar do
            navMenu.classList.remove('active');
        });
        });

        // Hero action buttons
        const heroButtons = document.querySelectorAll('[data-target]');
        heroButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const target = button.getAttribute('data-target');
                this.navigateToSection(target);
            });
        });
        
        // Close navigation when clicking outside
        document.addEventListener('click', (e) => {
            const nav = document.getElementById('dashboardNav');
            const toggle = document.getElementById('navToggle');
            
            if (this.isNavOpen && nav && !nav.contains(e.target) && !toggle.contains(e.target)) {
                this.closeNavigation();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
        
        // Handle escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isNavOpen) {
                this.closeNavigation();
            }
        });
    }
    
    setupIntersectionObserver() {
        // Create intersection observer for section visibility
        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    this.updateActiveNavLink(sectionId);
                    this.currentSection = sectionId;
                    
                    // Trigger animations for skills section
                    if (sectionId === 'skills' && !this.skillsAnimated) {
                        this.animateSkillBars();
                        this.skillsAnimated = true;
                    }
                }
            });
        }, observerOptions);
        
        // Observe all sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            observer.observe(section);
        });
    }
    
    toggleNavigation() {
        const nav = document.getElementById('dashboardNav');
        const toggle = document.getElementById('navToggle');
        
        this.isNavOpen = !this.isNavOpen;
        
        if (this.isNavOpen) {
            nav.classList.add('open');
            toggle.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            nav.classList.remove('open');
            toggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    closeNavigation() {
        const nav = document.getElementById('dashboardNav');
        const toggle = document.getElementById('navToggle');
        
        this.isNavOpen = false;
        nav.classList.remove('open');
        toggle.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    navigateToSection(sectionId) {
        if (!sectionId) return;
        
        this.showSection(sectionId);
        this.updateActiveNavLink(sectionId);
        this.currentSection = sectionId;
        
        // Update URL hash without triggering scroll
        history.pushState(null, null, `#${sectionId}`);
    }
    
    showSection(sectionId) {
        // Hide all sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Trigger entrance animation
            targetSection.style.animation = 'none';
            targetSection.offsetHeight; // Trigger reflow
            targetSection.style.animation = 'fadeInUp 0.6s ease';
        }
    }
    
    updateActiveNavLink(sectionId) {
        // Remove active class from all nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to current section link
        const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach((bar, index) => {
            const progress = bar.getAttribute('data-progress');
            
            setTimeout(() => {
                bar.style.width = `${progress}%`;
            }, index * 100);
        });
    }
    
    setupSmoothScrolling() {
        // Handle hash changes
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.substring(1);
            if (hash && document.getElementById(hash)) {
                this.navigateToSection(hash);
            }
        });
        
        // Handle initial hash
        const initialHash = window.location.hash.substring(1);
        if (initialHash && document.getElementById(initialHash)) {
            this.navigateToSection(initialHash);
        }
    }
    
    setupFormHandling() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(contactForm);
            });
        }
        
        // Add real-time validation
        const formInputs = contactForm?.querySelectorAll('input, textarea');
        formInputs?.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearFieldError(input);
            });
        });
    }
    
    handleFormSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (!this.validateForm(form)) {
            return;
        }
        
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // Show success message
            this.showFormMessage('success', 'Message sent successfully! I\'ll get back to you soon.');
            
            // Reset form
            form.reset();
            
            console.log('Form submitted:', data);
        }, 2000);
    }
    
    validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            errorMessage = `${this.capitalizeFirst(fieldName)} is required`;
            isValid = false;
        }
        
        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
        }
        
        // Show/hide error
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }
        
        return isValid;
    }
    
    showFieldError(field, message) {
        this.clearFieldError(field);
        
        field.style.borderColor = '#ef4444';
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        `;
        errorElement.textContent = message;
        
        field.parentNode.appendChild(errorElement);
    }
    
    clearFieldError(field) {
        field.style.borderColor = '';
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    showFormMessage(type, message) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageElement = document.createElement('div');
        messageElement.className = 'form-message';
        messageElement.style.cssText = `
            padding: 1rem;
            border-radius: 0.5rem;
            margin-bottom: 1rem;
            font-weight: 500;
            ${type === 'success' 
                ? 'background-color: #dcfce7; color: #166534; border: 1px solid #bbf7d0;'
                : 'background-color: #fee2e2; color: #991b1b; border: 1px solid #fecaca;'
            }
        `;
        messageElement.textContent = message;
        
        const form = document.getElementById('contactForm');
        form.insertBefore(messageElement, form.firstChild);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }
    
    handleResize() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && this.isNavOpen) {
            this.closeNavigation();
        }
    }
    
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    // Utility method for smooth scrolling to elements
    scrollToElement(element, offset = 0) {
        if (!element) return;
        
        const elementTop = element.offsetTop - offset;
        
        window.scrollTo({
            top: elementTop,
            behavior: 'smooth'
        });
    }
    
    // Method to handle keyboard navigation
    handleKeyboardNavigation(e) {
        const sections = ['home', 'about', 'skills', 'projects', 'contact'];
        const currentIndex = sections.indexOf(this.currentSection);
        
        switch(e.key) {
            case 'ArrowUp':
            case 'ArrowLeft':
                e.preventDefault();
                if (currentIndex > 0) {
                    this.navigateToSection(sections[currentIndex - 1]);
                }
                break;
                
            case 'ArrowDown':
            case 'ArrowRight':
                e.preventDefault();
                if (currentIndex < sections.length - 1) {
                    this.navigateToSection(sections[currentIndex + 1]);
                }
                break;
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize the portfolio app
    window.portfolioApp = new PortfolioApp();
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Only handle arrow keys when not in form fields
        if (!e.target.matches('input, textarea, select')) {
            window.portfolioApp.handleKeyboardNavigation(e);
        }
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.substring(1) || 'home';
        window.portfolioApp.navigateToSection(hash);
    });
    
    // Add loading animation completion
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Trigger skill bar animations if skills section is visible
        const skillsSection = document.getElementById('skills');
        if (skillsSection && skillsSection.classList.contains('active')) {
            window.portfolioApp.animateSkillBars();
        }
    });
});

// Add some utility functions to window object for debugging
window.portfolioUtils = {
    goToSection: (sectionId) => {
        if (window.portfolioApp) {
            window.portfolioApp.navigateToSection(sectionId);
        }
    },
    
    toggleNav: () => {
        if (window.portfolioApp) {
            window.portfolioApp.toggleNavigation();
        }
    },
    
    getCurrentSection: () => {
        return window.portfolioApp ? window.portfolioApp.currentSection : null;
    }
};

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioApp;
}
