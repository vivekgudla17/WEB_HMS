document.querySelectorAll('.done-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            this.parentElement.innerHTML += '<span class="checked-message"> - Appointment Completed</span>';
        }
    });
});
