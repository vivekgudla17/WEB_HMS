document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-medicine');
    const medicineItems = document.querySelectorAll('.medicine-item');

    searchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();

        medicineItems.forEach(item => {
            const itemName = item.getAttribute('data-name').toLowerCase();
            if (itemName.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});
