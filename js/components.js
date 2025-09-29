// Data for destinations and tours
const Data = {
    countries: [
        { id: 'india', name: 'India', continent: 'Asia' },
        { id: 'usa', name: 'United States', continent: 'North America' },
        { id: 'greece', name: 'Greece', continent: 'Europe' },
        { id: 'japan', name: 'Japan', continent: 'Asia' },
        { id: 'thailand', name: 'Thailand', continent: 'Asia' },
        { id: 'italy', name: 'Italy', continent: 'Europe' },
        { id: 'france', name: 'France', continent: 'Europe' },
        { id: 'spain', name: 'Spain', continent: 'Europe' },
        { id: 'australia', name: 'Australia', continent: 'Oceania' },
        { id: 'dubai', name: 'Dubai, UAE', continent: 'Asia' },
        { id: 'singapore', name: 'Singapore', continent: 'Asia' },
        { id: 'maldives', name: 'Maldives', continent: 'Asia' },
        { id: 'switzerland', name: 'Switzerland', continent: 'Europe' },
        { id: 'canada', name: 'Canada', continent: 'North America' },
        { id: 'uk', name: 'United Kingdom', continent: 'Europe' },
        { id: 'brazil', name: 'Brazil', continent: 'South America' },
        { id: 'egypt', name: 'Egypt', continent: 'Africa' },
        { id: 'turkey', name: 'Turkey', continent: 'Asia' },
        { id: 'vietnam', name: 'Vietnam', continent: 'Asia' },
        { id: 'sri-lanka', name: 'Sri Lanka', continent: 'Asia' }
    ],

    destinations: [
        {
            id: 1,
            name: "Taj Mahal, India",
            image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
            description: "Marvel at the iconic symbol of love, one of the Seven Wonders of the World in Agra.",
            country: "india"
        },
        {
            id: 2,
            name: "Grand Canyon, USA",
            image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1499&q=80",
            description: "Witness the breathtaking beauty of one of the world's most spectacular natural wonders.",
            country: "usa"
        },
        {
            id: 3,
            name: "Santorini, Greece",
            image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80",
            description: "Experience the iconic white-washed buildings and stunning sunsets of this Greek island paradise.",
            country: "greece"
        },
        {
            id: 4,
            name: "Kyoto, Japan",
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
            description: "Immerse yourself in traditional Japanese culture with ancient temples and beautiful gardens.",
            country: "japan"
        },
        {
            id: 5,
            name: "Bali, Indonesia",
            image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
            description: "Discover lush landscapes, vibrant culture, and pristine beaches in this tropical haven.",
            country: "thailand"
        },
        {
            id: 6,
            name: "Paris, France",
            image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSLbkpzP32HbmXuipIcZj4h6VxIdRO2wlhMPKA7o5uRwu3XN_hpbtCxBOx0KpZeCqH_7s90-K8JsNO5zI-c5BSx2B7QMw5UTPxMA_3jPA",
            description: "The city of love awaits with its iconic landmarks, world-class cuisine, and romantic ambiance.",
            country: "france"
        }
    ],

    tours: [
        {
            id: 1,
            name: "Golden Triangle Tour",
            image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
            description: "Explore India's most iconic destinations - Delhi, Agra, and Jaipur in this classic circuit.",
            duration: "7 Days",
            price: 45000,
            destination: "india"
        },
        {
            id: 2,
            name: "East Coast USA Adventure",
            image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1499&q=80",
            description: "Discover the vibrant cities and natural wonders of America's East Coast.",
            duration: "10 Days",
            price: 185000,
            destination: "usa"
        },
        {
            id: 3,
            name: "Greek Islands Explorer",
            image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80",
            description: "Sail through the beautiful Greek islands of Santorini, Mykonos, and Crete.",
            duration: "8 Days",
            price: 125000,
            destination: "greece"
        },
        {
            id: 4,
            name: "Japan Cultural Journey",
            image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
            description: "Experience traditional Japan from Tokyo to Kyoto with temple stays and tea ceremonies.",
            duration: "12 Days",
            price: 195000,
            destination: "japan"
        },
        {
            id: 5,
            name: "Thailand Beach Escape",
            image: "https://www.asiakingtravel.com/cuploads/images/Blog/top%20beach%20in%20thailand/railay-beach.jpg",
            description: "Relax on pristine beaches and explore vibrant markets in tropical Thailand.",
            duration: "6 Days",
            price: 55000,
            destination: "thailand"
        },
        {
            id: 6,
            name: "European Romance Tour",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToyVIMRYK-iH0WuoflqDCWZiGOtUqpTEZhNw&s",
            description: "Experience the romance of Paris, Venice, and Rome in this unforgettable journey.",
            duration: "14 Days",
            price: 225000,
            destination: "france"
        }
    ],

    testimonials: [
        {
            id: 1,
            name: "Priya Sharma",
            text: "Our Golden Triangle tour was absolutely incredible! WanderGlobe took care of every detail, from the comfortable accommodations to the knowledgeable local guides. The Taj Mahal was even more breathtaking in person.",
            image: "https://randomuser.me/api/portraits/women/32.jpg",
            location: "Mumbai, India"
        },
        {
            id: 2,
            name: "Raj Patel",
            text: "The USA East Coast tour exceeded all our expectations. From the bustling streets of New York to the natural beauty of Niagara Falls, every moment was perfectly planned. Highly recommended for first-time visitors to America!",
            image: "https://randomuser.me/api/portraits/men/54.jpg",
            location: "Delhi, India"
        },
        {
            id: 3,
            name: "Ananya Reddy",
            text: "I've traveled with many companies, but WanderGlobe stands out for their attention to detail and personalized service. Our Greece trip was seamless from start to finish. The island hopping experience was magical!",
            image: "https://randomuser.me/api/portraits/women/65.jpg",
            location: "Bangalore, India"
        },
        {
            id: 4,
            name: "Arjun Kumar",
            text: "The Japan Cultural Journey was the trip of a lifetime! The guides were exceptional, the accommodations comfortable, and the cultural experiences authentic. WanderGlobe made everything so easy for us.",
            image: "https://randomuser.me/api/portraits/men/22.jpg",
            location: "Chennai, India"
        }
    ]
};

// Component rendering functions
const Components = {
    // Populate destination filters
    populateDestinationFilters: function() {
        const destinationFilter = document.getElementById('destination-filter');
        const customDestination = document.getElementById('custom-destination');
        const tourSelect = document.getElementById('tour-select');
        
        if (destinationFilter) {
            Data.countries.forEach(country => {
                const option = document.createElement('option');
                option.value = country.id;
                option.textContent = country.name;
                destinationFilter.appendChild(option);
            });
        }
        
        if (customDestination) {
            Data.countries.forEach(country => {
                const option = document.createElement('option');
                option.value = country.id;
                option.textContent = country.name;
                customDestination.appendChild(option);
            });
        }
        
        if (tourSelect) {
            Data.tours.forEach(tour => {
                const option = document.createElement('option');
                option.value = tour.destination;
                option.textContent = `${tour.name} - ${Utils.formatCurrency(tour.price)}`;
                tourSelect.appendChild(option);
            });
        }
    },

    // Render destinations
    renderDestinations: function(destinationsArray) {
        const destinationsGrid = document.getElementById('destinations-grid');
        if (!destinationsGrid) return;
        
        destinationsGrid.innerHTML = '';
        destinationsArray.forEach(destination => {
            const card = document.createElement('div');
            card.className = 'destination-card';
            card.innerHTML = `
                <div class="destination-img">
                    <img src="${destination.image}" alt="${destination.name}" loading="lazy">
                    <div class="destination-overlay">
                        <p>${destination.description}</p>
                    </div>
                </div>
                <div class="destination-info">
                    <h3>${destination.name}</h3>
                    <a href="#tours" class="view-details">View Tours</a>
                </div>
            `;
            destinationsGrid.appendChild(card);
        });
    },

    // Render tours
    renderTours: function(toursArray) {
        const toursGrid = document.getElementById('tours-grid');
        if (!toursGrid) return;
        
        toursGrid.innerHTML = '';
        toursArray.forEach(tour => {
            const card = document.createElement('div');
            card.className = 'tour-card';
            card.setAttribute('data-destination', tour.destination);
            card.setAttribute('data-duration', this.getDurationCategory(tour.duration));
            card.setAttribute('data-price', tour.price);
            card.innerHTML = `
                <div class="tour-img">
                    <img src="${tour.image}" alt="${tour.name}" loading="lazy">
                </div>
                <div class="tour-info">
                    <h3>${tour.name}</h3>
                    <p>${tour.description}</p>
                    <div class="tour-details">
                        <span><i class="far fa-clock"></i> ${tour.duration}</span>
                    </div>
                    <div class="tour-price">${Utils.formatCurrency(tour.price)}</div>
                    <a href="#booking" class="view-details">Book Now</a>
                </div>
            `;
            toursGrid.appendChild(card);
        });
    },

    // Create custom tour preview
    createCustomTourPreview: function(formData) {
        const previewContent = document.getElementById('preview-content');
        if (!previewContent) return;
        
        const destination = Data.countries.find(c => c.id === formData.destination);
        const totalPrice = Utils.generateTourPrice(formData.destination, formData.duration, formData.travelers);
        const perPersonPrice = Math.round(totalPrice / formData.travelers);
        
        previewContent.innerHTML = `
            <div class="preview-card">
                <h4>${destination.name} Adventure</h4>
                <div class="preview-details">
                    <div class="preview-detail">
                        <strong>Duration</strong>
                        <div>${formData.duration} Days</div>
                    </div>
                    <div class="preview-detail">
                        <strong>Travelers</strong>
                        <div>${formData.travelers} People</div>
                    </div>
                    <div class="preview-detail">
                        <strong>Interests</strong>
                        <div>${formData.interests.join(', ')}</div>
                    </div>
                </div>
                <div class="preview-price">
                    Total: ${Utils.formatCurrency(totalPrice)}
                </div>
                <div style="text-align: center; font-size: 0.9rem;">
                    (${Utils.formatCurrency(perPersonPrice)} per person)
                </div>
                <p style="margin-top: 15px; font-size: 0.9rem;">
                    ${Utils.getDestinationDescription(formData.destination)}
                </p>
                <button class="btn" style="margin-top: 15px; width: 100%;" onclick="bookCustomTour()">
                    Book This Custom Tour
                </button>
            </div>
        `;
    },

    // Get duration category for filtering
    getDurationCategory: function(duration) {
        const days = parseInt(duration);
        if (days <= 5) return 'short';
        if (days <= 10) return 'medium';
        return 'long';
    },

    // Initialize testimonials slider
    initTestimonials: function() {
        const testimonialsContainer = document.getElementById('testimonials-container');
        const sliderControls = document.getElementById('slider-controls');
        
        if (!testimonialsContainer || !sliderControls) return;
        
        testimonialsContainer.innerHTML = '';
        sliderControls.innerHTML = '';
        
        Data.testimonials.forEach((testimonial, index) => {
            // Create testimonial slide
            const slide = document.createElement('div');
            slide.className = 'testimonial';
            slide.innerHTML = `
                <div class="testimonial-img">
                    <img src="${testimonial.image}" alt="${testimonial.name}" loading="lazy">
                </div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <p class="testimonial-author">- ${testimonial.name}</p>
                <p class="testimonial-location" style="font-size: 0.9rem; color: #666; margin-top: 5px;">${testimonial.location}</p>
            `;
            testimonialsContainer.appendChild(slide);
            
            // Create slider control
            const control = document.createElement('button');
            control.className = 'slider-btn' + (index === 0 ? ' active' : '');
            control.setAttribute('data-index', index);
            control.addEventListener('click', function() {
                TestimonialSlider.goToSlide(index);
            });
            sliderControls.appendChild(control);
        });
    }
};

// Testimonial Slider functionality
const TestimonialSlider = {
    currentSlide: 0,
    interval: null,

    init: function() {
        this.startAutoSlide();
    },

    startAutoSlide: function() {
        this.interval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    },

    stopAutoSlide: function() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    },

    nextSlide: function() {
        this.currentSlide = (this.currentSlide + 1) % Data.testimonials.length;
        this.goToSlide(this.currentSlide);
    },

    prevSlide: function() {
        this.currentSlide = (this.currentSlide - 1 + Data.testimonials.length) % Data.testimonials.length;
        this.goToSlide(this.currentSlide);
    },

    goToSlide: function(index) {
        this.currentSlide = index;
        const testimonialsContainer = document.getElementById('testimonials-container');
        if (testimonialsContainer) {
            testimonialsContainer.style.transform = `translateX(-${index * 100}%)`;
        }
        
        // Update active control
        document.querySelectorAll('.slider-btn').forEach((btn, i) => {
            btn.classList.toggle('active', i === index);
        });
        
        // Restart auto slide
        this.stopAutoSlide();
        this.startAutoSlide();
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Data, Components, TestimonialSlider };
}
