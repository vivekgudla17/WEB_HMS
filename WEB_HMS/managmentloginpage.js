document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    const userType = document.getElementById('userType').value;
    const enteredId = document.getElementById('id').value.trim();
    const password = document.getElementById('password').value.trim();

    // Predefined credentials for Management Staff
    const managementCredentials = {
        "CH001": "CH123",
        "SH002": "SH123"
    };

    // Predefined credentials for Doctors
    const doctorCredentials = {
        "doc123": "docpass",
        "doc111": "docpass1"
    };

    if (userType === 'staff') {
        if (managementCredentials[enteredId] && managementCredentials[enteredId] === password) {
            // Redirect to the management dashboard
            window.location.href = 'managmentdashboard.html';
        } else {
            alert('Incorrect ID or Password for Management Staff.');
        }
    } else if (userType === 'doctor') {
        if (doctorCredentials[enteredId] && doctorCredentials[enteredId] === password) {
            // Redirect to the doctor dashboard
            window.location.href = 'doctordashboard.html';
        } else {
            alert('Incorrect ID or Password for Doctor.');
        }
    } else {
        alert('Please select a valid user type.');
    }
});
