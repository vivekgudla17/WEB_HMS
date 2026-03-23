document.addEventListener('DOMContentLoaded', () => {
    const symptomForm = document.getElementById('symptomForm');
    const resultCard = document.getElementById('resultCard');
    const departmentResult = document.getElementById('departmentResult');
    const doctorResult = document.getElementById('doctorResult');

    // Define doctor-to-page mapping
    const doctorToPage = {
        'Dr. Olivia Wilson': 'Dr.OliviaWilson.html',
        'Dr. Emily Davis': 'DrEmilyDavis.html',
        'Dr. Jane Smith': 'DrJaneSmith.html',
        'Dr. Linda Martinez': 'DrLindaMartinez.html',
        'Dr. William Johnson': 'DrWilliamJohnson.html',
        'Dr. Robert Thomas': 'Dr.Robert Thomas.html',
        'Dr. John Doe':'DrJohnDoe.html',
        'Dr. Sarah Taylor': 'DrSarahTaylor.html',
        'Dr. David Wilson': 'DrDavidWilson.html',
        'Dr. Angela Moore': 'DrAngelaMoore.html',
        'Dr. Christopher Adams': 'DrChristopherAdams.html',
        'Dr. Karen Roberts': 'DrKarenRoberts.html',
        'Dr. Kevin Hernandez': 'DrKevinHernandez.html',
        'Dr. Jessica Lee': 'DrJessicaLee.html',
        'Dr. Richard Carter': 'DrRichardCarter.html',
        'Dr. Patricia White': 'DrPatriciaWhite.html',
        'Dr. Mark Evans': 'DrMarkEvans.html',
        'Dr. Nancy Scott': 'DrNancyScott.html',
        'Dr. Charles Turner': 'DrCharlesTurner.html',
        'Dr. Susan Hill': 'DrSusanHill.html',
        'Dr. Steven Lewis': 'DrStevenLewis.html',
        'Dr. Lisa Phillips': 'DrLisaPhillips.html',
        'Dr. James Walker': 'DrJamesWalker.html',
        'Dr. Barbara Young': 'DrBarbaraYoung.html',
        'Dr. Jennifer Hall': 'DrJenniferHall.html',
    };

    symptomForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get and process input symptoms
        const inputSymptoms = document.getElementById('symptom').value.toLowerCase().split(',').map(symptom => symptom.trim());
        let departmentsSet = new Set();
        let allDoctors = [];

        // Symptoms to Departments mapping
        const symptomToDepartment = {
           'cough': 'Respiratory Department',
            'fever': 'Infectious Diseases Department',
            'cold': 'General Medicine Department',
            'vomiting': 'Gastroenterology Department',
            'abdominal pain': 'Gastroenterology Department',
            'headache': 'Neurology Department',
            'nausea': 'Gastroenterology Department',
            'chest pain': 'Cardiology Department',
            'shortness of breath': 'Pulmonology Department',
            'fatigue': 'Endocrinology Department',
            'dizziness': 'Neurology Department',
            'sore throat': 'Otolaryngology Department',
            'rash': 'Dermatology Department',
            'joint pain': 'Rheumatology Department',
            'back pain': 'Orthopedics Department',
            'blurred vision': 'Ophthalmology Department',
            'swelling': 'Nephrology Department',
            'frequent urination': 'Urology Department',
            'palpitations': 'Cardiology Department',
            'weight loss': 'Endocrinology Department',
            'diarrhea': 'Gastroenterology Department',
            'constipation': 'Gastroenterology Department',
            'anxiety': 'Psychiatry Department',
            'memory loss': 'Neurology Department',
            'skin lesions': 'Dermatology Department',
            'leg pain': 'Vascular Surgery Department',
            'numbness or tingling': 'Neurology Department',
            'dry mouth': 'Endocrinology Department',
            'night sweats': 'Infectious Diseases Department',
            'excessive thirst': 'Endocrinology Department',
            'persistent cough': 'Pulmonology Department',
            'yellowing of the skin': 'Hepatology Department',
            'difficulty swallowing': 'Gastroenterology Department',
            'tremors': 'Neurology Department',
            'frequent infections': 'Immunology Department',
            'hearing loss': 'Otolaryngology (ENT) Department',
            'vision changes': 'Ophthalmology Department',
            'breathing difficulties': 'Pulmonology Department',
            'muscle pain': 'Orthopedics Department',
            'eye redness': 'Ophthalmology Department',
            'neck pain': 'Orthopedics Department',
            'joint stiffness': 'Rheumatology Department',
            'foot pain': 'Podiatry Department',
            'bleeding gums': 'Dentistry Department',
            'nosebleed': 'Otolaryngology (ENT) Department',
            'hand tremors': 'Neurology Department',
            'hoarseness': 'Otolaryngology (ENT) Department',
            'muscle weakness': 'Neurology Department',
            'urinary tract infection': 'Urology Department',
            'allergic reactions': 'Immunology Department',
            'liver pain': 'Hepatology Department',
            'anemia': 'Hematology Department',
            'bone fractures': 'Orthopedics Department',
            'kidney stones': 'Nephrology Department'
        };

        // Departments and their doctors
        const departmentDoctors = {
                'Respiratory Department': [
                    { id: "doc1", name: "Dr. John Doe", specialty: "Respiratory Specialist", available: true },
                    { id: "doc2", name: "Dr. Jane Smith", specialty: "Pulmonologist", available: true },
                    { id: "doc17", name: "Dr. Michael Brown", specialty: "Respiratory Specialist", available: true }
                ],
                'Infectious Diseases Department': [
                    { id: "doc3", name: "Dr. Emily Davis", specialty: "Infectious Disease Specialist", available: true },
                    { id: "doc4", name: "Dr. Michael Brown", specialty: "Epidemiologist", available: false },
                    { id: "doc18", name: "Dr. Sarah Taylor", specialty: "Infectious Disease Specialist", available: true }
                ],
                'Gastroenterology Department': [
                    { id: "doc5", name: "Dr. William Johnson", specialty: "Gastroenterologist", available: true },
                    { id: "doc6", name: "Dr. Olivia Wilson", specialty: "Hepatologist", available: true },
                    { id: "doc19", name: "Dr. Angela Moore", specialty: "Gastroenterologist", available: true }
                ],
                'Neurology Department': [
                    { id: "doc7", name: "Dr. James Anderson", specialty: "Neurologist", available: false },
                    { id: "doc8", name: "Dr. Linda Martinez", specialty: "Neurosurgeon", available: true },
                    { id: "doc20", name: "Dr. Christopher Adams", specialty: "Neurologist", available: true }
                ],
                'Cardiology Department': [
                    { id: "doc9", name: "Dr. Robert Thomas", specialty: "Cardiologist", available: true },
                    { id: "doc10", name: "Dr. Patricia Taylor", specialty: "Cardiothoracic Surgeon", available: false },
                    { id: "doc21", name: "Dr. Karen Roberts", specialty: "Cardiologist", available: true }
                ],
                'Pulmonology Department': [
                    { id: "doc11", name: "Dr. Charles Lee", specialty: "Pulmonologist", available: true },
                    { id: "doc12", name: "Dr. Barbara Harris", specialty: "Respiratory Therapist", available: true },
                    { id: "doc22", name: "Dr. Kevin Hernandez", specialty: "Pulmonologist", available: true }
                ],
                'Endocrinology Department': [
                    { id: "doc13", name: "Dr. Christopher Clark", specialty: "Endocrinologist", available: true },
                    { id: "doc14", name: "Dr. Susan Lewis", specialty: "Diabetologist", available: true },
                    { id: "doc23", name: "Dr. Jessica Lee", specialty: "Endocrinologist", available: true }
                ],
                'General Medicine Department': [
                    { id: "doc15", name: "Dr. Daniel Walker", specialty: "General Physician", available: true },
                    { id: "doc16", name: "Dr. Jennifer Hall", specialty: "Family Doctor", available: true },
                    { id: "doc24", name: "Dr. David Wilson", specialty: "General Physician", available: true }
                ],
                'Otolaryngology (ENT) Department': [
                    { id: "doc25", name: "Dr. Richard Carter", specialty: "ENT Specialist", available: true }
                ],
                'Dermatology Department': [
                    { id: "doc26", name: "Dr. Patricia White", specialty: "Dermatologist", available: true }
                ],
                'Rheumatology Department': [
                    { id: "doc27", name: "Dr. Mark Evans", specialty: "Rheumatologist", available: true }
                ],
                'Orthopedics Department': [
                    { id: "doc28", name: "Dr. Nancy Scott", specialty: "Orthopedic Surgeon", available: true }
                ],
                'Ophthalmology Department': [
                    { id: "doc29", name: "Dr. Charles Turner", specialty: "Ophthalmologist", available: true }
                ],
                'Nephrology Department': [
                    { id: "doc30", name: "Dr. Susan Hill", specialty: "Nephrologist", available: true }
                ],
                'Urology Department': [
                    { id: "doc31", name: "Dr. Steven Lewis", specialty: "Urologist", available: true }
                ],
                'Psychiatry Department': [
                    { id: "doc32", name: "Dr. Lisa Phillips", specialty: "Psychiatrist", available: true }
                ],
                'Vascular Surgery Department': [
                    { id: "doc33", name: "Dr. James Walker", specialty: "Vascular Surgeon", available: true }
                ],
                'Hepatology Department': [
                    { id: "doc34", name: "Dr. Barbara Young", specialty: "Hepatologist", available: true }
                ],
                'Immunology Department': [
                    { id: "doc35", name: "Dr. Jennifer Hall", specialty: "Immunologist", available: true }
                ]
            };
            

        // Map symptoms to departments
        inputSymptoms.forEach(symptom => {
            const department = symptomToDepartment[symptom];
            if (department) {
                departmentsSet.add(department);
            }
        });

        // Clear previous results
        departmentResult.innerHTML = '';
        doctorResult.innerHTML = '';

        if (departmentsSet.size > 0) {
            const departmentsArray = Array.from(departmentsSet);

            // Display recommended departments
            departmentResult.innerHTML = `
                <p>Based on your symptoms, you should consult the following department(s):</p>
                <ul>
                    ${departmentsArray.map(dep => `<li>${dep}</li>`).join('')}
                </ul>
            `;

            // Gather doctors from all relevant departments
            departmentsArray.forEach(dep => {
                if (departmentDoctors[dep]) {
                    allDoctors = allDoctors.concat(departmentDoctors[dep]);
                }
            });

            if (allDoctors.length > 0) {
                // Display doctors
                doctorResult.innerHTML = `
                    <p>Available Doctors:</p>
                    <ul>
                        ${allDoctors.map(doctor => `
                            <li>
                                <div class="doctor-info">
                                    <div class="doctor-name">
                                        <a href="${doctorToPage[doctor.name] || '#'}">${doctor.name}</a>
                                    </div>
                                    <div class="doctor-specialty">${doctor.specialty}</div>
                                    <div class="doctor-availability ${doctor.available ? 'available' : 'unavailable'}">
                                        ${doctor.available ? 'Available' : 'Unavailable'}
                                    </div>
                                </div>
                                ${doctor.available ? `<a href="appointment.html?doctor=${doctor.id}" class="book-button">Book Appointment</a>` : ''}
                            </li>
                        `).join('')}
                    </ul>
                `;
            } else {
                doctorResult.innerHTML = `<p>No doctors available at the moment. Please try again later.</p>`;
            }

            // Show the result card with animation
            resultCard.classList.add('show');
        } else {
            departmentResult.innerHTML = `<p>No departments found matching your symptoms. Please check your input and try again.</p>`;
            resultCard.classList.add('show');
        }

        // Clear the input field
        symptomForm.reset();
    });
});