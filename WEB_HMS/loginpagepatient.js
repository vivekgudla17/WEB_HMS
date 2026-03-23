document.addEventListener('DOMContentLoaded', function () {
    // Slider functionality (unchanged)
    const sliders = document.querySelectorAll('.slider');
    sliders.forEach(slider => {
        let isDown = false;
        let startX;
        let scrollLeft;

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('active');
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('active');
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 3; // Scroll-fast
            slider.scrollLeft = scrollLeft - walk;
        });
    });

    // Navigation button redirection (unchanged)
    document.querySelector('nav ul li a[href="#about-us"]').addEventListener('click', function(event) {
        event.preventDefault();
        window.location.href = 'Aboutuspage.html'; // Redirect to the About Us page
    });

    document.querySelector('nav ul li a[href="#managmentloginpage"]').addEventListener('click', function(event) {
        event.preventDefault();
        window.location.href = 'managmentloginpage.html'; // Redirect to the Management Login page
    });

    // Handling the login form submission with predefined credentials
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent form from submitting the default way

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const predefinedEmail = "patient@gmail.com"; // Set your specific email here
        const predefinedPassword = "12345"; // Set your specific password here

        if (email === predefinedEmail && password === predefinedPassword) {
            window.location.href = 'patientdashboard.html'; // Redirect to the patient dashboard
        } else {
            alert("Incorrect email or password. Please try again."); // Display error message
        }
    });
});
