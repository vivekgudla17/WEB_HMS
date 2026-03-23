const invoiceTableBody = document.querySelector('#invoiceTable tbody');
const addServiceBtn = document.getElementById('addServiceBtn');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const generateInvoiceBtn = document.getElementById('generateInvoice');
const printInvoiceBtn = document.getElementById('printInvoice');

let services = [];

// Add service row
addServiceBtn.addEventListener('click', () => {
  const service = { name: '', quantity: 1, price: 0, total: 0 };
  services.push(service);
  renderTable();
});

// Render invoice table
function renderTable() {
  invoiceTableBody.innerHTML = '';
  services.forEach((service, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><input type="text" value="${service.name}" placeholder="Service Name" onchange="updateService(${index}, 'name', this.value)"></td>
      <td><input type="number" value="${service.quantity}" min="1" onchange="updateService(${index}, 'quantity', this.value)"></td>
      <td><input type="number" value="${service.price}" min="0" step="0.01" onchange="updateService(${index}, 'price', this.value)"></td>
      <td>${service.total.toFixed(2)}</td>
      <td><button onclick="removeService(${index})">Remove</button></td>
    `;
    invoiceTableBody.appendChild(row);
  });
  calculateTotals();
}

// Update service data
function updateService(index, key, value) {
  if(key === 'quantity' || key === 'price') value = parseFloat(value);
  services[index][key] = value;
  services[index].total = services[index].quantity * services[index].price;
  renderTable();
}

// Remove service
function removeService(index) {
  services.splice(index, 1);
  renderTable();
}

// Calculate totals
function calculateTotals() {
  const subtotal = services.reduce((acc, svc) => acc + svc.total, 0);
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;
  subtotalEl.textContent = subtotal.toFixed(2);
  taxEl.textContent = tax.toFixed(2);
  totalEl.textContent = total.toFixed(2);
}

// Generate Invoice
generateInvoiceBtn.addEventListener('click', () => {
  if(services.length === 0){
    alert('Add at least one service!');
    return;
  }
  alert('Invoice Generated Successfully!');
});

// Print Invoice
printInvoiceBtn.addEventListener('click', () => {
  window.print();
});
