// Smooth scrolling for navbar links
document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        
        if (target === "#about") {
            window.location.href = "Aboutuspage.html"; // Redirect to the new page
        } else {
            document.querySelector(target).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Smooth scrolling to the appointment section
document.querySelector('.cta-button').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
    });
});

// Form submission handling
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent default form submission

    // Show confirmation message
    document.getElementById('confirmation').style.display = 'block';

    // Clear form fields
    this.reset();
});

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', () => {
    const scrollToSection = (event) => {
        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        }
    };

    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => link.addEventListener('click', scrollToSection));
});

// Accordion functionality
document.addEventListener('DOMContentLoaded', () => {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const isActive = header.classList.contains('active');
            // Close all open panels
            document.querySelectorAll('.accordion-body').forEach(body => {
                body.style.display = 'none';
                body.previousElementSibling.classList.remove('active');
            });
            // Toggle current panel
            if (!isActive) {
                header.nextElementSibling.style.display = 'block';
                header.classList.add('active');
            }
        });
    });
});

// Testimonials carousel
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.testimonials-carousel');
    let index = 0;

    function showNextTestimonial() {
        const items = document.querySelectorAll('.testimonial-item');
        items.forEach((item, i) => {
            item.style.transform = translateX(${(i - index) * 100}%);
        });
        index = (index + 1) % items.length;
    }

    setInterval(showNextTestimonial, 5000); // Change testimonial every 5 seconds
});

// Newsletter form submission
document.getElementById('newsletter-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    const email = document.getElementById('newsletter-email').value;

    // Basic validation
    if (email) {
        alert(Thank you for subscribing, ${email}!);
        // Here, you would typically send the email to your server or email service provider
        this.reset(); // Reset the form after submission
    } else {
        alert('Please enter a valid email address.');
    }
});

// Smooth transitions for elements with 'fade-in' class
document.addEventListener('DOMContentLoaded', function () {
    const fadeInElements = document.querySelectorAll('.fade-in');

    function handleScroll() {
        const windowHeight = window.innerHeight;
        fadeInElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                element.classList.add('in-view');
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
});

// Loading indicator
function showLoadingIndicator() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoadingIndicator() {
    document.getElementById('loading').style.display = 'none';
}

// Example usage: Show loading indicator when fetching data
document.addEventListener('DOMContentLoaded', function () {
    showLoadingIndicator();

    // Simulate data fetching
    setTimeout(() => {
        hideLoadingIndicator();
    }, 3000); // Hide after 3 seconds for demo purposes
});