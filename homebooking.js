const greenDates = ["2024-09-05", "2024-09-06", "2024-09-07", "2024-09-08", "2024-09-09", "2024-09-10"];

const doctorAvailability = {
    "2024-09-05": ["09:00", "10:00", "11:00", "13:00", "14:00"],
    "2024-09-06": ["09:00", "10:00", "11:00", "13:00"],
    "2024-09-07": ["09:00", "10:00", "11:00", "14:00"],
    "2024-09-08": ["09:00", "10:00", "11:00", "14:00"],
    "2024-09-09": ["09:00", "10:00", "11:00", "14:00"],
    "2024-09-10": ["09:00", "13:00", "14:00"],
};

function isGreenDate(date) {
    const formattedDate = $.datepicker.formatDate('yy-mm-dd', date);
    return greenDates.includes(formattedDate);
}

$('#date').datepicker({
    beforeShowDay: function(date) {
        const formattedDate = $.datepicker.formatDate('yy-mm-dd', date);
        const isGreen = isGreenDate(date);
        const className = isGreen ? 'green' : 'red';
        return [true, className];
    },
    onSelect: function(selectedDate) {
        const slotsContainer = document.getElementById('available-slots');
        const timeSelect = document.getElementById('time');
        const form = document.getElementById('appointment-form');
        const responseMessage = document.getElementById('response-message');

        // Clear previous slots
        slotsContainer.innerHTML = '';
        timeSelect.innerHTML = '';
        form.style.display = 'none';
        responseMessage.innerText = '';

        // Ensure selected date is formatted correctly
        const formattedDate = $.datepicker.formatDate('yy-mm-dd', new Date(selectedDate));

        if (doctorAvailability[formattedDate]) {
            const availableTimes = doctorAvailability[formattedDate];
            availableTimes.forEach(time => {
                // Display available slots
                slotsContainer.innerHTML += `<p>Available Slot: ${time}</p>`;
                // Add time slots to the select input
                const option = document.createElement('option');
                option.value = time;
                option.text = time;
                timeSelect.appendChild(option);
            });
            form.style.display = 'block';
        } else {
            slotsContainer.innerHTML = '<p>No availability for the selected date.</p>';
        }
    }
});

document.getElementById('appointment-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Collect form data
    const name = document.getElementById('name').value;
    const patientId = document.getElementById('patient-id').value;
    const address = document.getElementById('address').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    // Simulate booking the appointment (e.g., send data to a server)
    console.log('Appointment booked:', {
        name,
        patientId,
        address,
        date,
        time
    });

    // Display response message
    document.getElementById('response-message').innerText = 'Your appointment has been booked successfully!';
    
    // Clear form
    document.getElementById('appointment-form').reset();
    document.getElementById('available-slots').innerHTML = '';
});
