const symptomMapping = {
    fever: { department: "General Medicine", doctors: ["Dr. Anjali Sharma", "Dr. Rajesh Kumar"] },
    cough: { department: "Pulmonology", doctors: ["Dr. Meera Patel", "Dr. Arjun Singh"] },
    cold: { department: "ENT", doctors: ["Dr. Nisha Verma", "Dr. Karan Joshi"] },
    vomiting: { department: "Gastroenterology", doctors: ["Dr. Ritu Kapoor", "Dr. Vivek Sinha"] },
    headache: { department: "Neurology", doctors: ["Dr. Priya Nair", "Dr. Sameer Gupta"] }
};

const form = document.getElementById("symptomForm");
const resultCard = document.getElementById("resultCard");
const departmentResult = document.getElementById("departmentResult");
const doctorResult = document.getElementById("doctorResult");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const input = document.getElementById("symptom").value.toLowerCase().trim();
    const symptoms = input.split(/[, ]+/);
    let departments = new Set();
    let doctors = new Set();

    symptoms.forEach(symptom => {
        if(symptomMapping[symptom]){
            departments.add(symptomMapping[symptom].department);
            symptomMapping[symptom].doctors.forEach(doc => doctors.add(doc));
        }
    });

    if(departments.size === 0){
        departmentResult.innerHTML = "<strong>No matching departments found for your symptoms.</strong>";
        doctorResult.innerHTML = "";
    } else {
        departmentResult.innerHTML = `<strong>Recommended Department(s):</strong> ${[...departments].join(", ")}`;
        
        doctorResult.innerHTML = `<strong>Available Doctors:</strong><ul>${[...doctors].map(doc => `
            <li>
                <div class="doctor-info">
                    <span class="doctor-name">${doc}</span>
                </div>
                <button class="book-button" onclick="openBookingForm('${doc}')">Book Appointment</button>
            </li>
        `).join("")}</ul>`;
    }

    resultCard.classList.add("show");
    form.style.opacity = 0.5;
    form.style.pointerEvents = "none";
});

resetBtn.addEventListener("click", function() {
    resultCard.classList.remove("show");
    form.reset();
    form.style.opacity = 1;
    form.style.pointerEvents = "all";
    closeBookingForm();
});

// Booking form modal logic
function openBookingForm(doctorName) {
    const modal = document.createElement("div");
    modal.id = "bookingModal";
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-btn" onclick="closeBookingForm()">&times;</span>
            <h2>Book Appointment with ${doctorName}</h2>
            <form id="appointmentForm">
                <label>Your Name:</label>
                <input type="text" id="patientName" required>
                <label>Date:</label>
                <input type="date" id="appointmentDate" required>
                <label>Time:</label>
                <input type="time" id="appointmentTime" required>
                <button type="submit">Confirm Appointment</button>
            </form>
        </div>
    `;
    modal.classList.add("modal");
    document.body.appendChild(modal);

    document.getElementById("appointmentForm").addEventListener("submit", function(e){
        e.preventDefault();
        alert(`Thank you ${document.getElementById("patientName").value}! Your appointment with ${doctorName} is confirmed on ${document.getElementById("appointmentDate").value} at ${document.getElementById("appointmentTime").value}.`);
        closeBookingForm();
    });
}

function closeBookingForm() {
    const modal = document.getElementById("bookingModal");
    if(modal) modal.remove();
}
