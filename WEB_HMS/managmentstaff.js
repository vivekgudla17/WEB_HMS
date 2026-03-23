// Sample data to populate the table and lists
const bloodData = [
    { type: 'A+', quantity: '10 units', expiryDate: '2024-09-15' },
    { type: 'O-', quantity: '5 units', expiryDate: '2024-09-20' }
];

const bedData = [
    { type: 'General Ward', status: 'Available' },
    { type: 'ICU', status: 'Occupied' }
];

document.addEventListener('DOMContentLoaded', () => {
    // Populate blood availability table
    const bloodTableBody = document.querySelector('#blood-table tbody');
    bloodData.forEach(blood => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${blood.type}</td>
            <td>${blood.quantity}</td>
            <td>${blood.expiryDate}</td>
            <td><button onclick="removeBlood(this)">Remove</button></td>
        `;
        bloodTableBody.appendChild(row);
    });

    // Populate bed availability list
    const bedList = document.getElementById('bed-list');
    bedData.forEach(bed => {
        const bedItem = document.createElement('div');
        bedItem.classList.add('bed-item');
        bedItem.textContent = `${bed.type} - ${bed.status}`; // Corrected template literal
        bedList.appendChild(bedItem);
    });

    // Handle blood form submission
    document.getElementById('blood-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const type = document.getElementById('blood-type').value;
        const quantity = document.getElementById('blood-quantity').value;
        const expiry = document.getElementById('blood-expiry').value;
        addBlood({ type, quantity, expiryDate: expiry });
    });

    // Handle bed form submission
    document.getElementById('bed-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const type = document.getElementById('bed-type').value;
        const status = document.getElementById('bed-status').value;
        addBed({ type, status });
    });
});

// Add new blood entry
function addBlood(blood) {
    const bloodTableBody = document.querySelector('#blood-table tbody');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${blood.type}</td>
        <td>${blood.quantity}</td>
        <td>${blood.expiryDate}</td>
        <td><button onclick="removeBlood(this)">Remove</button></td>
    `;
    bloodTableBody.appendChild(row);
    clearBloodForm();
}

// Add new bed entry
function addBed(bed) {
    const bedList = document.getElementById('bed-list');
    const bedItem = document.createElement('div');
    bedItem.classList.add('bed-item');
    bedItem.textContent = `${bed.type} - ${bed.status}`; // Corrected template literal
    bedList.appendChild(bedItem);
    clearBedForm();
}

// Clear blood form fields
function clearBloodForm() {
    document.getElementById('blood-type').value = '';
    document.getElementById('blood-quantity').value = '';
    document.getElementById('blood-expiry').value = '';
}

// Clear bed form fields
function clearBedForm() {
    document.getElementById('bed-type').value = '';
    document.getElementById('bed-status').value = 'Available';
}

// Remove a blood entry
function removeBlood(button) {
    const row = button.closest('tr');
    row.remove();
}