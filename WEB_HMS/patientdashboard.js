document.addEventListener('DOMContentLoaded', () => {
    // Select all links in the footer
    const footerLinks = document.querySelectorAll('.footer-section ul li a');

    // Define URLs for redirection (replace these with actual URLs)
    const urls = {
        home: 'loginpagepatient.html',
        disease: 'disease_symptoms.html',
        labTests: 'Patientlab.html',
        pharmacy: 'Pharmacy.html',
        blood: 'Bloodpatient.html', // Corrected URL
        feedback: 'feedbackform.html',
        bedAvailability: 'Bedavailability.html'
    };

    // Add click event listeners to footer links
    footerLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            const href = link.getAttribute('href').replace('#', ''); // Remove hash
            if (urls[href]) {
                window.location.href = urls[href];
            } else {
                console.error('No URL found for:', href);
            }
        });
    });

    // Select social icons and add click event listeners
    const socialIcons = document.querySelectorAll('.social-icon');

    // Define URLs for social media (replace these with actual URLs)
    const socialUrls = {
        facebook: 'https://www.facebook.com',
        twitter: 'https://www.twitter.com',
        instagram: 'https://www.instagram.com'
    };

    socialIcons.forEach(icon => {
        icon.addEventListener('click', (event) => {
            const className = event.currentTarget.querySelector('i').classList;
            const socialPlatform = className.contains('bxl-facebook') ? 'facebook'
                                : className.contains('bxl-twitter') ? 'twitter'
                                : className.contains('bxl-instagram') ? 'instagram'
                                : null;

            if (socialPlatform && socialUrls[socialPlatform]) {
                window.open(socialUrls[socialPlatform], '_blank');
            } else {
                console.error('No URL found for social platform:', socialPlatform);
            }
        });
    });

    // Add functionality for the Bed Availability button
    const bedAvailabilityButton = document.querySelector('.features .feature-box:nth-child(4)');

    if (bedAvailabilityButton) {
        bedAvailabilityButton.addEventListener('click', () => {
            window.location.href = urls.bedAvailability;
        });
    }

    // Add functionality for the Pharmacy button
    const pharmacyButton = document.querySelector('.features .feature-box:nth-child(3)');

    if (pharmacyButton) {
        pharmacyButton.addEventListener('click', () => {
            window.location.href = urls.pharmacy;
        });
    }

    // Add functionality for the Blood button
    const bloodButton = document.querySelector('.features .feature-box:nth-child(5)');

    if (bloodButton) {
        bloodButton.addEventListener('click', () => {
            window.location.href = urls.blood; // Corrected URL
        });
    }

    if (diseaseButton) {
        bloodButton.addEventListener('click', () => {
            window.location.href = urls.disease; // Corrected URL
        });
    }
});
