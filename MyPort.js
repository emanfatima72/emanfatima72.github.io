// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initTypingEffect();
    initSkillBars();
    initProjectFilter();
    initScrollEffects();
    initFormValidation();
    initTheme(); // Initialize theme
});
// Add this to your existing JavaScript file
function initPortfolioCarousel() {
    const carousel = document.querySelector('.portfolio-carousel');
    const container = document.querySelector('.portfolio-carousel-container');
    
    // Pause animation when hovering over container
    container.addEventListener('mouseenter', () => {
        carousel.style.animationPlayState = 'paused';
    });
    
    container.addEventListener('mouseleave', () => {
        carousel.style.animationPlayState = 'running';
    });
}

// Call this function in your DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
    // Your other initialization code
    initPortfolioCarousel();
});


// Theme functionality
function initTheme() {
    const darkModeToggle = document.getElementById('checkbox');
    const currentTheme = localStorage.getItem('theme');
    
    // Set the initial theme based on localStorage or system preference
    if (currentTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        darkModeToggle.checked = true;
    } else if (currentTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        darkModeToggle.checked = false;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // Use system preference if no theme is saved
        document.body.setAttribute('data-theme', 'dark');
        darkModeToggle.checked = true;
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.setAttribute('data-theme', 'light');
        darkModeToggle.checked = false;
        localStorage.setItem('theme', 'light');
    }
    
    // Add event listener for theme toggle
    darkModeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        const newColorScheme = e.matches ? "dark" : "light";
        if (!localStorage.getItem('theme')) { // Only if user hasn't set a preference
            document.body.setAttribute('data-theme', newColorScheme);
            darkModeToggle.checked = e.matches;
        }
    });
}

// Typing effect for hero section - UPDATED with requested words
function initTypingEffect() {
    const typedText = document.querySelector('.typed-text');
    const cursor = document.querySelector('.cursor');
    
    const textArray = ['Frontend Developer', 'Microsoft Office Expert', 'Problem Solver', 'Web Developer'];
    const typingDelay = 150;
    const erasingDelay = 100;
    const newTextDelay = 1500;
    let textArrayIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if (!cursor.classList.contains('typing')) cursor.classList.add('typing');
            typedText.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            cursor.classList.remove('typing');
            setTimeout(erase, newTextDelay);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            if (!cursor.classList.contains('typing')) cursor.classList.add('typing');
            typedText.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            cursor.classList.remove('typing');
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }
    
    // Start the typing effect
    if (textArray.length) setTimeout(type, newTextDelay + 250);
}

// Navigation functionality
function initNavigation() {
    const header = document.querySelector('header');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');
    
    // Toggle mobile navigation
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close mobile nav when clicking on links
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Animate skill bars on scroll
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    function animateSkillBars() {
        skillBars.forEach(skillBar => {
            const width = skillBar.getAttribute('data-width');
            const skillBarPosition = skillBar.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (skillBarPosition < screenPosition) {
                skillBar.style.width = width;
            }
        });
    }
    
    // Initial check and then on scroll
    animateSkillBars();
    window.addEventListener('scroll', animateSkillBars);
}

// Project filtering functionality
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Scroll animations and effects
function initScrollEffects() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    // Add this to your existing JavaScript file
function initSkillsCarousel() {
    const carousel = document.querySelector('.skills-carousel');
    const carouselItems = document.querySelectorAll('.skill-item');
    const container = document.querySelector('.skills-carousel-container');
    
    // Calculate total width of all items
    let totalWidth = 0;
    carouselItems.forEach(item => {
        totalWidth += item.offsetWidth;
    });
    
    // Adjust animation duration based on content width
    const duration = totalWidth / 50; // Adjust divisor to control speed
    carousel.style.animationDuration = `${duration}s`;
    
    // Pause animation when hovering over container
    container.addEventListener('mouseenter', () => {
        carousel.style.animationPlayState = 'paused';
    });
    
    container.addEventListener('mouseleave', () => {
        carousel.style.animationPlayState = 'running';
    });
}

// Call this function in your DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
    // Your other initialization code
    initSkillsCarousel();
});
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.skill-category, .project-card, .contact-info, .contact-form');
    
    function revealOnScroll() {
        revealElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = 1;
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Set initial state for reveal elements
    revealElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Check on load and scroll
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);
}

// Form validation for contact form
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const inputs = this.querySelectorAll('input, textarea');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // In a real application, you would send the form data to a server here
                alert('Thank you for your message! I will get back to you soon.');
                this.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
}