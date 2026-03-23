// Simulate the current hospital/clinic for the management staff
const currentHospital = "City Hospital";

// Set the hospital name dynamically in the HTML
document.getElementById('hospital-name-title').textContent = currentHospital;
document.getElementById('hospital-name-form').textContent = currentHospital;

// Remove doctor function
function removeDoctor(button) {
  const li = button.parentElement;
  li.remove();
}

// Handle form submission for adding a new doctor
document.getElementById('doctor-form').addEventListener('submit', function(event) {
  event.preventDefault();
  
  // Get doctor details from the form
  const doctorName = document.getElementById('doctor-name').value;
  const specialization = document.getElementById('specialization').value;
  const experience = document.getElementById('experience').value;
  const gender = document.getElementById('gender').value;

  // Add the new doctor to the doctor list
  const doctorList = document.getElementById('doctor-list');
  const newDoctor = document.createElement('li');
  newDoctor.innerHTML = `${doctorName} - ${gender} - ${specialization} - ${experience} years <button onclick="removeDoctor(this)">Remove</button>`;
  doctorList.appendChild(newDoctor);

  // Clear form fields
  document.getElementById('doctor-name').value = '';
  document.getElementById('specialization').value = '';
  document.getElementById('experience').value = '';
  document.getElementById('gender').value = '';
});
