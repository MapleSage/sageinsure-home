// SageInsure Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-white', 'shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });

    // Fade in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements and observe them
    const elementsToAnimate = document.querySelectorAll('.challenge-item, .feature-item, .team-member-card, .fund-item, .step-item');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Initialize Charts
    initializeCharts();
});

function initializeCharts() {
    // GraphRAG Architecture Diagram
    const graphRagCanvas = document.getElementById('graphRagDiagram');
    if (graphRagCanvas) {
        const ctx = graphRagCanvas.getContext('2d');
        
        // Create a simple bubble chart to represent the GraphRAG architecture
        new Chart(ctx, {
            type: 'bubble',
            data: {
                datasets: [
                    {
                        label: 'Knowledge Graph',
                        data: [{x: 20, y: 50, r: 15}],
                        backgroundColor: 'rgba(30, 136, 229, 0.7)',
                        borderColor: '#1E88E5'
                    },
                    {
                        label: 'Vector Database',
                        data: [{x: 50, y: 20, r: 15}],
                        backgroundColor: 'rgba(0, 95, 115, 0.7)',
                        borderColor: '#005F73'
                    },
                    {
                        label: 'Multi-Agent System',
                        data: [{x: 80, y: 50, r: 15}],
                        backgroundColor: 'rgba(11, 61, 145, 0.7)',
                        borderColor: '#0B3D91'
                    },
                    {
                        label: 'Query Engine',
                        data: [{x: 50, y: 80, r: 15}],
                        backgroundColor: 'rgba(238, 155, 0, 0.7)',
                        borderColor: '#EE9B00'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        min: 0,
                        max: 100,
                        grid: { display: false },
                        ticks: { display: false }
                    },
                    y: {
                        min: 0,
                        max: 100,
                        grid: { display: false },
                        ticks: { display: false }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { font: { size: 12 } }
                    },
                    tooltip: { enabled: true }
                }
            }
        });
    }

    // Funds Allocation Chart
    const fundsCanvas = document.getElementById('fundsAllocationChart');
    if (fundsCanvas) {
        const ctx = fundsCanvas.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Technology Development', 'Team Expansion', 'Market Expansion', 'Sales & Marketing'],
                datasets: [{
                    data: [40, 30, 20, 10],
                    backgroundColor: [
                        '#1E88E5',
                        '#005F73',
                        '#0B3D91',
                        '#EE9B00'
                    ],
                    borderColor: '#FFFFFF',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: { size: 12 },
                            padding: 15
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.raw + '%';
                            }
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }
}

// Utility functions
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button
function addScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollButton.className = 'fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 z-50';
    scrollButton.style.display = 'none';
    scrollButton.onclick = scrollToTop;
    
    document.body.appendChild(scrollButton);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    });
}

// Initialize scroll to top button
addScrollToTopButton();

// Form validation (if contact form is added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Analytics tracking (placeholder for future implementation)
function trackEvent(eventName, eventData) {
    // Placeholder for analytics tracking
    console.log('Event tracked:', eventName, eventData);
}

// Performance monitoring
window.addEventListener('load', function() {
    // Track page load time
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log('Page load time:', loadTime + 'ms');
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Lazy loading for images (if needed)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if needed
// lazyLoadImages();

// Contact form handling (placeholder)
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate form data
    if (!data.email || !validateEmail(data.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Submit form data (placeholder)
    console.log('Form submitted:', data);
    alert('Thank you for your interest! We will contact you soon.');
    
    // Track form submission
    trackEvent('contact_form_submit', data);
}

// Add event listeners for forms when they exist
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
});

// Print styles handling
window.addEventListener('beforeprint', function() {
    // Expand all collapsed sections for printing
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.remove('hidden');
    }
});

window.addEventListener('afterprint', function() {
    // Restore original state after printing
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
    }
});

