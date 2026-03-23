document.getElementById('feedbackForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting the default way

    // Collect form data
    const formData = new FormData(this);

    // Optionally convert form data to a plain object or JSON string
    const feedbackData = {};
    formData.forEach((value, key) => {
        feedbackData[key] = value;
    });

    console.log('Form Data Submitted:', feedbackData);

    // For now, just show an alert message
    alert('Thank you for your feedback!');
});