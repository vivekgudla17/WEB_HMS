// JavaScript code for the doctor's dashboard

// Function to handle button clicks
function handleButtonClick(feature) {
    switch (feature) {
        case 'appointments':
            // Replace with actual redirection logic
            window.location.href = "viewappointments.html";
            break;
        case 'chat':
            // Replace with actual redirection logic
            window.location.href = "doctor_chat.html";
            break;
        case 'videoCall':
            // Replace with actual redirection logic
            window.location.href = "doctor_videocall.html";
            break;
        case 'blood':
            // Replace with actual redirection logic
            window.location.href = "blood_doctor.html";
            break;
        case 'patientDetails':
            // Replace with actual redirection logic
            window.location.href = "patient_details.html";
            break;
        default:
            console.log("Feature not recognized");
    }
}

// Add event listeners to feature boxes
document.querySelector('.feature-box:nth-child(1)').addEventListener('click', function() {
    handleButtonClick('appointments');
});

document.querySelector('.feature-box:nth-child(2)').addEventListener('click', function() {
    handleButtonClick('chat');
});

document.querySelector('.feature-box:nth-child(3)').addEventListener('click', function() {
    handleButtonClick('videoCall');
});

document.querySelector('.feature-box:nth-child(4)').addEventListener('click', function() {
    handleButtonClick('blood');
});

document.querySelector('.feature-box:nth-child(5)').addEventListener('click', function() {
    handleButtonClick('patientDetails');
});
