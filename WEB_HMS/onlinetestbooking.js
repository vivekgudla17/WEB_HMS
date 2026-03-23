$(function() {
    const availableDates = ['2024-09-05', '2024-09-06'];

    $("#date").datepicker({
        dateFormat: "yy-mm-dd",
        beforeShowDay: function(date) {
            const dateString = $.datepicker.formatDate('yy-mm-dd', date);
            if (availableDates.includes(dateString)) {
                return [true, "date-green", "Available"];
            } else {
                return [true, "date-red", "Unavailable"];
            }
        },
        minDate: new Date(), // Prevent selecting past dates
        onSelect: function(dateText) {
            const bookButton = document.getElementById('book-appointment');
            if (availableDates.includes(dateText)) {
                bookButton.disabled = false;
                bookButton.style.display = 'block';
            } else {
                bookButton.disabled = true;
                bookButton.style.display = 'none';
            }
        }
    });

    const doctorAvailability = {
        "2024-09-05": {
            video: ["09:00 AM-10:00 AM", "11:00 AM-12:00 AM","None"],
            chat: ["01:00 PM-02:00 PM", "02:00 PM-03:00 PM","None"]
        },
        "2024-09-06": {
            video: ["09:00 AM-10:00 AM", "11:00 AM-12:00 AM","None"],
            chat: ["01:00 PM-02:00 PM", "02:00 PM-03:00 PM", "03:00 PM-04:00 PM","None"]
        }
    };

    function getAvailability(date) {
        return doctorAvailability[date] || { video: [], chat: [] };
    }

    function updateAvailabilityTable(date) {
        const availability = getAvailability(date);

        const tableBody = document.querySelector('#availability-table tbody');
        tableBody.innerHTML = ''; // Clear existing rows

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${date}</td>
            <td>${availability.video.length > 0 ? availability.video.join('<br>') : 'No available slots'}</td>
            <td>${availability.chat.length > 0 ? availability.chat.join('<br>') : 'No available slots'}</td>
        `;
        tableBody.appendChild(row);
    }

    document.getElementById('appointment-form').addEventListener('submit', function(event) {
        event.preventDefault();

        const date = document.getElementById('date').value;
        updateAvailabilityTable(date);

        const availability = getAvailability(date);

        // Populate video slots
        const videoTimesSelect = document.getElementById('video-times');
        videoTimesSelect.innerHTML = availability.video.length > 0
            ? availability.video.map(slot => `<option value="${slot}">${slot}</option>`).join('')
            : '<option value="">No available video slots for this date</option>';

        // Populate chat slots
        const chatTimesSelect = document.getElementById('chat-times');
        chatTimesSelect.innerHTML = availability.chat.length > 0
            ? availability.chat.map(slot => `<option value="${slot}">${slot}</option>`).join('')
            : '<option value="">No available chat slots for this date</option>';

        // Show availability and book button
        document.getElementById('availability').style.display = 'block';
        const bookButton = document.getElementById('book-appointment');
        bookButton.style.display = 'block';
        bookButton.disabled = !availableDates.includes(date);
    });

    document.getElementById('book-appointment').addEventListener('click', function() {
        const videoSlot = document.getElementById('video-times').value;
        const chatSlot = document.getElementById('chat-times').value;

        if (videoSlot || chatSlot) {
            const name = document.getElementById('name').value;
            const address = document.getElementById('address').value;
            const date = document.getElementById('date').value;

            let message = `Appointment Booked Successfully!\n\nPatient Name: ${name}\nAddress: ${address}\nDate: ${date}\n`;

            if (videoSlot) {
                message += `Video Interaction Time: ${videoSlot}\n`;
            }
            if (chatSlot) {
                message += `Chat Interaction Time: ${chatSlot}\n`;
            }

            document.getElementById('response-message').innerText = message;

            // Redirect to confirmation page
            setTimeout(function() {
                window.location.href = 'booked.html';
            }, 1000); // Redirect after 1 seconds to show the confirmation message
        } else {
            document.getElementById('response-message').innerText = 'Please select a time slot for either video or chat interaction.';
        }

        // Reset the form and hide availability
        document.getElementById('appointment-form').reset();
        document.getElementById('availability').style.display = 'none';
        document.getElementById('book-appointment').style.display = 'none';
    });
});
