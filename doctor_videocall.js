// Function to handle starting a video call
function startCall(patientId) {
    // Here you can integrate your video call service API or redirect to the call page
    alert(`Starting video call with patient: ${patientId}`);
    // Example: window.location.href = `video-call.html?patient=${patientId}`;
}

// Example function to simulate loading registered patients
function loadPatients() {
    // This function could fetch patient data from a server
    // For now, it just simulates loading
    console.log('Loading registered patients...');
}

// Call loadPatients when the page loads
document.addEventListener('DOMContentLoaded', loadPatients);
