 document.getElementById('bookingForm').addEventListener('submit', function(event) {
        event.preventDefault(); // Prevents the form from submitting in the traditional way
        
        // Redirect to the confirmation page
        window.location.href = 'confirmation.html';
    });

