// Smooth Scrolling for Navigation Links
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('nav ul li a');
    
    links.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const target = this.getAttribute('href');
            
            if (target === "#home") {
                window.location.href = "loginpagepatient.html"; // Redirect to the new page for Home
            } else {
                const targetId = target.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Dynamic Content Updates (Example: Changing About Us Text on Button Click)
document.addEventListener('DOMContentLoaded', function () {
    const updateTextButton = document.getElementById('update-text-button');
    
    if (updateTextButton) {
        updateTextButton.addEventListener('click', function () {
            const aboutText = document.querySelector('.about-text p');
            aboutText.textContent = 'We have updated our mission statement to better serve our community. Stay tuned for more information!';
        });
    }
});

// Add additional JavaScript functionalities as needed
