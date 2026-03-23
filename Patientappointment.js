document.addEventListener('DOMContentLoaded', function () {
    // Get all the category elements
    const categories = document.querySelectorAll('.category');

    // Add a click event listener to each category
    categories.forEach(category => {
        category.addEventListener('click', function () {
            // Get the category name from the h2 element inside the clicked category
            const categoryName = category.querySelector('h2').textContent;

            // Store the selected category name in localStorage
            localStorage.setItem('selectedCategory', categoryName);

            // Redirect to a new page based on the category selected
            switch (categoryName) {
                case 'Cardiology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Neurology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Orthopedic':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Gastroenterology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Gynecology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Dermatology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Opthalmology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Pediatrics':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Endocrinology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Urology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Nephrology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Pulmonology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Neurosurgery':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Radiology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Neonatology':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Dentistry':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'Psychiatry':
                    window.location.href = 'appointmentbooking.html';
                    break;
                case 'ENT (Ear, Nose, and Throat)':
                    window.location.href = 'appointmentbooking.html';
                    break;
                default:
                    alert('No page found for this category.');
            }
        });
    });
});
