document.addEventListener('DOMContentLoaded', () => {
    // Handle form submission
    document.getElementById('update-form').addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission

        // Get the updated values from the form
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const location = document.getElementById('location').value;
        const specialization = document.getElementById('specialization').value;
        const qualifications = document.getElementById('qualifications').value;
        const experience = document.getElementById('experience').value;

        // Log values for debugging
        console.log('Updated Values:', {
            name, email, phone, location, specialization, qualifications, experience
        });

        // Update the profile details displayed on the page
        document.getElementById('doctorName').textContent = name;
        document.getElementById('email').textContent = email;
        document.getElementById('phone').textContent = phone;
        document.getElementById('location').textContent = location;
        document.getElementById('specialization').textContent = specialization;
        document.getElementById('qualifications').textContent = qualifications;
        document.getElementById('experience').textContent = experience;

        // Optionally, show a success message or confirmation
        alert('Profile updated successfully!');
    });
});
