// Utility functions
const Utils = {
    // Debounce function to limit function calls
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Format currency in Indian Rupees
    formatCurrency: function(amount) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    },

    // Validate email
    validateEmail: function(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Get days between two dates
    getDaysBetween: function(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const timeDiff = end - start;
        return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    },

    // Smooth scroll to element
    smoothScroll: function(targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    },

    // Set minimum date for date inputs
    setMinDate: function(dateInputId) {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById(dateInputId).min = today;
    },

    // Generate random price based on destination and duration
    generateTourPrice: function(destination, duration, travelers = 1) {
        const basePrices = {
            'india': 15000,
            'usa': 80000,
            'greece': 60000,
            'japan': 70000,
            'thailand': 25000,
            'italy': 65000,
            'france': 70000,
            'spain': 55000,
            'australia': 90000,
            'dubai': 45000,
            'singapore': 35000,
            'maldives': 50000,
            'switzerland': 85000,
            'canada': 75000,
            'uk': 65000,
            'brazil': 40000,
            'egypt': 30000,
            'turkey': 35000,
            'vietnam': 20000,
            'sri-lanka': 18000
        };
        
        const basePrice = basePrices[destination] || 30000;
        const dailyRate = basePrice / 7; // Assuming 7 days as standard
        const totalPrice = dailyRate * duration * travelers;
        
        // Add some random variation (±20%)
        const variation = 0.8 + (Math.random() * 0.4);
        return Math.round(totalPrice * variation);
    },

    // Get destination image
    getDestinationImage: function(destination) {
        const images = {
            'india': 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
            'usa': 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1499&q=80',
            'greece': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80',
            'japan': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'thailand': 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'italy': 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'france': 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'spain': 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'australia': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'singapore': 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'maldives': 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'switzerland': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'canada': 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
            'uk': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'brazil': 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'egypt': 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'turkey': 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
            'vietnam': 'https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
            'sri-lanka': 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80'
        };
        return images[destination] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80';
    },

    // Get destination description
    getDestinationDescription: function(destination) {
        const descriptions = {
            'india': 'Explore the rich cultural heritage, diverse landscapes, and spiritual traditions of incredible India.',
            'usa': 'Discover the vast landscapes, iconic cities, and diverse cultures across the United States.',
            'greece': 'Experience ancient history, stunning islands, and Mediterranean cuisine in beautiful Greece.',
            'japan': 'Immerse yourself in the perfect blend of traditional culture and modern innovation in Japan.',
            'thailand': 'Enjoy tropical beaches, ornate temples, and vibrant street life in the Land of Smiles.',
            'italy': 'Indulge in world-class art, architecture, and cuisine across the beautiful Italian peninsula.',
            'france': 'Experience romance, art, and gastronomy in the charming cities and countryside of France.',
            'spain': 'Enjoy vibrant festivals, stunning architecture, and beautiful coastlines in sunny Spain.',
            'australia': 'Discover unique wildlife, stunning natural wonders, and vibrant cities down under.',
            'dubai': 'Experience luxury, innovation, and Arabian culture in the dazzling city of Dubai.',
            'singapore': 'Explore the futuristic cityscape, diverse cultures, and culinary delights of Singapore.',
            'maldives': 'Relax in paradise with overwater bungalows, crystal clear waters, and pristine beaches.',
            'switzerland': 'Marvel at breathtaking alpine scenery, charming villages, and precision engineering.',
            'canada': 'Discover vast wilderness, multicultural cities, and friendly locals in beautiful Canada.',
            'uk': 'Explore royal history, iconic landmarks, and charming countryside across the United Kingdom.',
            'brazil': 'Experience vibrant carnival culture, Amazon rainforest, and stunning beaches in Brazil.',
            'egypt': 'Uncover ancient mysteries, majestic pyramids, and Nile River adventures in Egypt.',
            'turkey': 'Discover where East meets West with rich history, stunning landscapes, and warm hospitality.',
            'vietnam': 'Experience bustling cities, lush landscapes, and incredible cuisine in beautiful Vietnam.',
            'sri-lanka': 'Discover pristine beaches, ancient ruins, and diverse wildlife in the pearl of the Indian Ocean.'
        };
        return descriptions[destination] || 'Explore this amazing destination with our carefully crafted tours.';
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}