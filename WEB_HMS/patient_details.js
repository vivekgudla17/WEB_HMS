// Sample data for patients
const patients = [
    {
        name: 'John Doe',
        age: 45,
        gender: 'Male',
        address: '123 Main St, Springfield',
        prescriptions: ['Prescription 1', 'Prescription 2'],
        diseases: ['Diabetes', 'Hypertension']
    },
    {
        name: 'Jane Smith',
        age: 37,
        gender: 'Female',
        address: '456 Elm St, Springfield',
        prescriptions: ['Prescription A', 'Prescription B'],
        diseases: ['Asthma', 'Thyroid Disorder']
    },
    {
        name: 'Robert Brown',
        age: 50,
        gender: 'Male',
        address: '789 Oak St, Springfield',
        prescriptions: ['Prescription X', 'Prescription Y'],
        diseases: ['Arthritis', 'Heart Disease']
    }
];

// Populate patient names
const patientNames = document.getElementById('patient-names');
patients.forEach((patient, index) => {
    const li = document.createElement('li');
    li.textContent = patient.name;
    li.addEventListener('click', () => showPatientDetails(index));
    patientNames.appendChild(li);
});

// Display patient details
function showPatientDetails(index) {
    const patient = patients[index];
    const details = document.getElementById('details');
    
    details.innerHTML = `
        <div class="patient-info"><span>Name:</span> ${patient.name}</div>
        <div class="patient-info"><span>Age:</span> ${patient.age}</div>
        <div class="patient-info"><span>Gender:</span> ${patient.gender}</div>
        <div class="patient-info"><span>Address:</span> ${patient.address}</div>

        <div class="prescriptions">
            <h3>Prescriptions</h3>
            <ul>
                ${patient.prescriptions.map(prescription => `<li>${prescription}</li>`).join('')}
            </ul>
        </div>

        <div class="disease-info">
            <h3>Disease Information</h3>
            <ul>
                ${patient.diseases.map(disease => `<li>${disease}</li>`).join('')}
            </ul>
        </div>
    `;
}
