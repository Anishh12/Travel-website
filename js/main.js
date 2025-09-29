// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initApp();
});

function initApp() {
    // Populate destination filters
    Components.populateDestinationFilters();
    
    // Render initial data
    Components.renderDestinations(Data.destinations);
    Components.renderTours(Data.tours);
    Components.initTestimonials();
    
    // Initialize testimonials slider
    TestimonialSlider.init();
    
    // Set up event listeners
    setupEventListeners();
    
    // Set minimum dates for booking form
    Utils.setMinDate('start-date');
    Utils.setMinDate('end-date');
}

function setupEventListeners() {
    // DOM Elements
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const themeToggle = document.getElementById('theme-toggle');
    const heroBg = document.getElementById('hero-bg');
    const searchBox = document.getElementById('search-box');
    const destinationFilter = document.getElementById('destination-filter');
    const durationFilter = document.getElementById('duration-filter');
    const priceSlider = document.getElementById('price-slider');
    const priceValue = document.getElementById('price-value');
    const sliderPrev = document.getElementById('slider-prev');
    const sliderNext = document.getElementById('slider-next');
    const contactForm = document.getElementById('contact-form');
    const bookingForm = document.getElementById('booking-form');
    const customTourForm = document.getElementById('custom-tour-form');
    const priceDisplay = document.getElementById('price-display');
    const backToTop = document.getElementById('back-to-top');
    const progressBar = document.getElementById('progress-bar');
    const newsletterForm = document.getElementById('newsletter-form');

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            if (hamburger) {
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            themeToggle.innerHTML = document.body.classList.contains('dark-mode') ? 
                '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            
            // Update header styles for dark mode
            updateHeaderStyles();
        });
    }

    // Scroll events
    window.addEventListener('scroll', function() {
        toggleStickyHeader();
        updateProgressBar();
        toggleBackToTop();
        updateParallax();
    });

    // Tour filtering
    if (searchBox) {
        searchBox.addEventListener('input', Utils.debounce(filterTours, 300));
    }
    if (destinationFilter) {
        destinationFilter.addEventListener('change', filterTours);
    }
    if (durationFilter) {
        durationFilter.addEventListener('change', filterTours);
    }
    if (priceSlider && priceValue) {
        priceSlider.addEventListener('input', function() {
            priceValue.textContent = `Max Price: ${Utils.formatCurrency(this.value)}`;
            filterTours();
        });
    }

    // Custom tour form
    if (customTourForm) {
        customTourForm.addEventListener('submit', handleCustomTourSubmit);
    }

    // Testimonial slider controls
    if (sliderPrev) {
        sliderPrev.addEventListener('click', function() {
            TestimonialSlider.prevSlide();
        });
    }
    if (sliderNext) {
        sliderNext.addEventListener('click', function() {
            TestimonialSlider.nextSlide();
        });
    }

    // Contact form validation
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Booking form
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }

    // Back to top
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            Utils.smoothScroll(targetId);
        });
    });
}

// Filter tours function
function filterTours() {
    const searchBox = document.getElementById('search-box');
    const destinationFilter = document.getElementById('destination-filter');
    const durationFilter = document.getElementById('duration-filter');
    const priceSlider = document.getElementById('price-slider');
    
    if (!searchBox || !destinationFilter || !durationFilter || !priceSlider) return;
    
    const searchTerm = searchBox.value.toLowerCase();
    const destinationValue = destinationFilter.value;
    const durationValue = durationFilter.value;
    const priceValue = parseInt(priceSlider.value);
    
    const tourCards = document.querySelectorAll('.tour-card');
    
    tourCards.forEach(card => {
        const tourName = card.querySelector('h3').textContent.toLowerCase();
        const tourDestination = card.getAttribute('data-destination');
        const tourDuration = card.getAttribute('data-duration');
        const tourPrice = parseInt(card.getAttribute('data-price'));
        
        const matchesSearch = tourName.includes(searchTerm);
        const matchesDestination = destinationValue === 'all' || tourDestination === destinationValue;
        const matchesDuration = durationValue === 'all' || tourDuration === durationValue;
        const matchesPrice = tourPrice <= priceValue;
        
        if (matchesSearch && matchesDestination && matchesDuration && matchesPrice) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Custom tour form submission
function handleCustomTourSubmit(e) {
    e.preventDefault();
    
    const formData = {
        destination: document.getElementById('custom-destination').value,
        duration: parseInt(document.getElementById('custom-duration').value),
        travelers: parseInt(document.getElementById('custom-travelers').value),
        budget: parseInt(document.getElementById('custom-budget').value),
        interests: []
    };
    
    // Get selected interests
    const interestCheckboxes = document.querySelectorAll('input[name="interests"]:checked');
    interestCheckboxes.forEach(checkbox => {
        formData.interests.push(checkbox.value);
    });
    
    if (formData.destination && formData.duration && formData.travelers && formData.budget) {
        Components.createCustomTourPreview(formData);
    } else {
        alert('Please fill in all required fields.');
    }
}

// Book custom tour function (called from preview)
function bookCustomTour() {
    alert('Thank you for your custom tour request! Our travel experts will contact you within 24 hours to finalize your itinerary.');
    // In a real application, you would send this data to your backend
}

// Contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    
    if (!name || !email || !message) return;
    
    let isValid = true;
    
    // Name validation
    if (!name.value) {
        nameError.style.display = 'block';
        isValid = false;
    } else {
        nameError.style.display = 'none';
    }
    
    // Email validation
    if (!email.value || !Utils.validateEmail(email.value)) {
        emailError.style.display = 'block';
        isValid = false;
    } else {
        emailError.style.display = 'none';
    }
    
    // Message validation
    if (!message.value) {
        messageError.style.display = 'block';
        isValid = false;
    } else {
        messageError.style.display = 'none';
    }
    
    if (isValid) {
        alert('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    }
}

// Booking form submission
function handleBookingSubmit(e) {
    e.preventDefault();
    
    const tourSelect = document.getElementById('tour-select');
    const startDate = document.getElementById('start-date');
    const endDate = document.getElementById('end-date');
    const travelers = document.getElementById('travelers');
    const priceDisplay = document.getElementById('price-display');
    
    if (!tourSelect || !startDate || !endDate || !travelers || !priceDisplay) return;
    
    // Validate dates
    if (new Date(endDate.value) <= new Date(startDate.value)) {
        alert('End date must be after start date.');
        return;
    }
    
    // Calculate price based on selected tour
    const selectedTour = Data.tours.find(tour => tour.destination === tourSelect.value);
    if (selectedTour) {
        const days = Utils.getDaysBetween(startDate.value, endDate.value);
        const travelerCount = parseInt(travelers.value);
        const totalPrice = Math.round((selectedTour.price / parseInt(selectedTour.duration)) * days * travelerCount);
        
        priceDisplay.textContent = `Estimated Price: ${Utils.formatCurrency(totalPrice)}`;
    } else {
        priceDisplay.textContent = 'Please select a valid tour';
    }
}

// Newsletter form submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const emailInput = e.target.querySelector('.newsletter-input');
    if (!emailInput) return;
    
    const email = emailInput.value;
    
    if (email && Utils.validateEmail(email)) {
        alert('Thank you for subscribing to our newsletter!');
        e.target.reset();
    } else {
        alert('Please enter a valid email address.');
    }
}

// Header styling functions
function toggleStickyHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    
    if (window.scrollY > 100) {
        header.classList.add('header-scrolled');
        updateHeaderStyles();
    } else {
        header.classList.remove('header-scrolled');
        header.style.backgroundColor = 'transparent';
    }
}

function updateHeaderStyles() {
    const header = document.getElementById('header');
    if (!header) return;
    
    if (header.classList.contains('header-scrolled')) {
        if (document.body.classList.contains('dark-mode')) {
            header.style.backgroundColor = 'rgba(26, 26, 46, 0.95)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    }
}

// Progress bar
function updateProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    if (!progressBar) return;
    
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
}

// Back to top button
function toggleBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;
    
    if (window.pageYOffset > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
}

// Parallax effect
function updateParallax() {
    const heroBg = document.getElementById('hero-bg');
    if (!heroBg) return;
    
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    heroBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
}
