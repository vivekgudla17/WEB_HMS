const floorMap = document.getElementById('floorMap');
const infoBox = document.getElementById('info-box');
const floorSelect = document.getElementById('floor');

// Sample data for each floor
const hospitalData = {
  ground: [
    {name: 'General Ward', beds: 'Available: 10/20', icon: 'bx-bed'},
    {name: 'ICU', beds: 'Available: 2/10', icon: 'bx-bed'},
    {name: 'Emergency', beds: 'Available: 1/5', icon: 'bx-hospital'},
    {name: 'Maternity', beds: 'Available: 5/8', icon: 'bx-bed'}
  ],
  first: [
    {name: 'Cardiology', beds: 'Available: 4/10', icon: 'bx-heart'},
    {name: 'Neurology', beds: 'Available: 3/8', icon: 'bx-brain'},
    {name: 'Pediatrics', beds: 'Available: 6/12', icon: 'bx-baby'},
    {name: 'Orthopedics', beds: 'Available: 5/10', icon: 'bx-body'}
  ],
  second: [
    {name: 'Radiology', beds: 'Available: 2/6', icon: 'bx-image'},
    {name: 'Oncology', beds: 'Available: 3/8', icon: 'bx-virus'},
    {name: 'Dermatology', beds: 'Available: 5/10', icon: 'bx-sparkles'},
    {name: 'Psychiatry', beds: 'Available: 4/6', icon: 'bx-heart-circle'}
  ]
};

// Function to render rooms for selected floor
function renderFloor(floor) {
  floorMap.innerHTML = '';
  hospitalData[floor].forEach(room => {
    const roomDiv = document.createElement('div');
    roomDiv.classList.add('room');
    roomDiv.setAttribute('data-name', room.name);
    roomDiv.setAttribute('data-beds', room.beds);
    roomDiv.innerHTML = `<i class='bx ${room.icon}'></i><span>${room.name}</span>`;
    
    roomDiv.addEventListener('click', () => {
      infoBox.innerHTML = `<strong>${room.name}</strong><br>${room.beds}<br><button onclick="bookRoom('${room.name}')">Book Room</button>`;
    });

    floorMap.appendChild(roomDiv);
  });
}

// Floor change event
floorSelect.addEventListener('change', (e) => {
  renderFloor(e.target.value);
});

// Initial render
renderFloor('ground');

// Function for booking room
function bookRoom(roomName) {
  alert(`Booking requested for ${roomName}. Redirect to booking page or handle here.`);
}
