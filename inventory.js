let inventory = [];

// Elements
const inventoryForm = document.getElementById('inventoryForm');
const inventoryList = document.getElementById('inventoryList');

// Add / Update medicine
inventoryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('medicineName').value.trim();
    const quantity = parseInt(document.getElementById('quantity').value);
    const expiry = document.getElementById('expiry').value;

    // Check if medicine already exists
    const existingIndex = inventory.findIndex(med => med.name.toLowerCase() === name.toLowerCase());
    if(existingIndex >= 0){
        // Update existing
        inventory[existingIndex].quantity += quantity;
        inventory[existingIndex].expiry = expiry;
    } else {
        // Add new
        inventory.push({name, quantity, expiry});
    }

    renderInventory();
    inventoryForm.reset();
});

// Render inventory table
function renderInventory() {
    inventoryList.innerHTML = '';
    const today = new Date().toISOString().split('T')[0];

    inventory.forEach((med, index) => {
        const status = med.expiry >= today ? 'Available' : 'Expired';
        const statusClass = med.expiry >= today ? 'status-available' : 'status-expired';

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${med.name}</td>
            <td>${med.quantity}</td>
            <td>${med.expiry}</td>
            <td class="${statusClass}">${status}</td>
            <td>
                <button class="action-btn" onclick="editMedicine(${index})"><i class='bx bx-edit'></i></button>
                <button class="action-btn" onclick="deleteMedicine(${index})"><i class='bx bx-trash'></i></button>
            </td>
        `;
        inventoryList.appendChild(row);
    });
}

// Edit medicine
function editMedicine(index) {
    const med = inventory[index];
    document.getElementById('medicineName').value = med.name;
    document.getElementById('quantity').value = med.quantity;
    document.getElementById('expiry').value = med.expiry;
    inventory.splice(index, 1); // remove old record
}

// Delete medicine
function deleteMedicine(index) {
    inventory.splice(index, 1);
    renderInventory();
}
