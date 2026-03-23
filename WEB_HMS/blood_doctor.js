/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // Data for Blood Availability
    const bloodData = [
        {
            type: 'A+',
            units: 15,
            status: 'available',
            description: 'Common blood type suitable for transfusions to A+ and AB+ recipients.'
        },
        {
            type: 'A-',
            units: 5,
            status: 'limited',
            description: 'Rare blood type, can donate to A- , A+, AB- and AB+ recipients.'
        },
        {
            type: 'B+',
            units: 10,
            status: 'available',
            description: 'Common blood type suitable for transfusions to B+ and AB+ recipients.'
        },
        {
            type: 'B-',
            units: 0,
            status: 'unavailable',
            description: 'Very rare blood type, can donate to B- , B+, AB- and AB+ recipients.'
        },
        {
            type: 'AB+',
            units: 8,
            status: 'available',
            description: 'Universal recipient for all blood types.'
        },
        {
            type: 'AB-',
            units: 2,
            status: 'limited',
            description: 'Rare blood type, universal plasma donor.'
        },
        {
            type: 'O+',
            units: 20,
            status: 'available',
            description: 'Most common blood type, can donate to all positive blood types.'
        },
        {
            type: 'O-',
            units: 1,
            status: 'limited',
            description: 'Universal donor blood type, critical for emergencies.'
        }
    ];

    const cardsContainer = document.getElementById('cardsContainer');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Function to render cards
    function renderCards(data) {
        cardsContainer.innerHTML = '';

        data.forEach(blood => {
            const card = document.createElement('div');
            card.classList.add('card');

            card.innerHTML = `
                <i class='bx bxs-droplet'></i>
                <h3>Blood Type ${blood.type}</h3>
                <p>${blood.description}</p>
                <p><strong>Units Available:</strong> ${blood.units}</p>
                <span class="status ${blood.status}">
                    ${blood.status.charAt(0).toUpperCase() + blood.status.slice(1)}
                </span>
            `;

            cardsContainer.appendChild(card);
        });
    }

    // Initial render
    renderCards(bloodData);

    // Search Functionality
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.toUpperCase().trim();
        const filteredData = bloodData.filter(blood => blood.type.includes(query));
        if (filteredData.length > 0) {
            renderCards(filteredData);
        } else {
            cardsContainer.innerHTML = '<p class="no-results">No matching blood types found.</p>';
        }
    });

    // Show Scroll to Top Button
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    // Scroll to Top Functionality
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        menuToggle.classList.toggle('bx-x');
    });
});
