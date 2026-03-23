document.addEventListener('DOMContentLoaded', () => {
    const patientItems = document.querySelectorAll('.patient-item');
    const detailsContent = document.getElementById('details-content');

    // Sample data for patient details
    const patientData = {
        1: {
            name: "John Doe",
            age: 45,
            gender: "Male",
            contact: "123-456-7890",
            disease: "Hypertension",
            healthUpdate: "Blood pressure stabilized. Continue with current medication.",
            prescription: "Lisinopril 10mg daily"
        },
        2: {
            name: "Jane Smith",
            age: 38,
            gender: "Female",
            contact: "098-765-4321",
            disease: "Diabetes",
            healthUpdate: "Blood sugar levels within normal range.",
            prescription: "Metformin 500mg twice daily"
        },
        // Add more patients as needed
    };

    patientItems.forEach(item => {
        item.addEventListener('click', () => {
            const patientId = item.getAttribute('data-patient-id');
            const data = patientData[patientId];

            if (data) {
                detailsContent.innerHTML = `
                    <div class="personal-info">
                        <h4>Personal Information</h4>
                        <p><strong>Name:</strong> ${data.name}</p>
                        <p><strong>Age:</strong> ${data.age}</p>
                        <p><strong>Gender:</strong> ${data.gender}</p>
                        <p><strong>Contact:</strong> ${data.contact}</p>
                    </div>
                    <div class="prescription">
                        <h4>Health Details</h4>
                        <p><strong>Disease:</strong> ${data.disease}</p>
                        <p><strong>Health Update:</strong> ${data.healthUpdate}</p>
                        <p><strong>Prescription:</strong> ${data.prescription}</p>
                    </div>
                `;

                document.querySelectorAll('.patient-item').forEach(el => el.classList.remove('active'));
                item.classList.add('active');
            }
        });
    });
});
