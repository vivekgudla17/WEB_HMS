// Sample test report data (replace with actual API/data)
const testReports = [
    {
        date: "2024-12-01",
        test: "Blood Test",
        result: "Normal",
        doctor: "Dr. Alice Green",
        status: "Completed"
    },
    {
        date: "2024-12-05",
        test: "COVID-19 Test",
        result: "Negative",
        doctor: "Dr. Robert Brown",
        status: "Completed"
    },
    {
        date: "2024-12-07",
        test: "X-Ray",
        result: "Requires follow-up",
        doctor: "Dr. Emily White",
        status: "Pending"
    },
    {
        date: "2024-12-08",
        test: "Urine Test",
        result: "Normal",
        doctor: "Dr. Alice Green",
        status: "Completed"
    }
];

const reportList = document.getElementById('reportList');
const filterDate = document.getElementById('filterDate');
const filterTest = document.getElementById('filterTest');
const applyFilter = document.getElementById('applyFilter');

function renderReports(data) {
    reportList.innerHTML = '';
    if(data.length === 0){
        reportList.innerHTML = '<p>No reports found.</p>';
        return;
    }
    data.forEach(report => {
        const card = document.createElement('div');
        card.classList.add('report-card');

        card.innerHTML = `
            <h3>${report.test}</h3>
            <p><strong>Date:</strong> ${report.date}</p>
            <p><strong>Doctor:</strong> ${report.doctor}</p>
            <p><strong>Result:</strong> ${report.result}</p>
            <p class="status ${report.status.toLowerCase()}">Status: ${report.status}</p>
            <button class="download-btn" onclick="downloadReport('${report.test}', '${report.date}')"><i class="fas fa-download"></i> Download Report</button>
        `;
        reportList.appendChild(card);
    });
}

function downloadReport(test, date){
    alert(`Downloading ${test} report dated ${date}...`);
    // Here you can integrate actual PDF download functionality
}

// Filter functionality
applyFilter.addEventListener('click', () => {
    const dateVal = filterDate.value;
    const testVal = filterTest.value;

    const filtered = testReports.filter(report => {
        return (dateVal === '' || report.date === dateVal) &&
               (testVal === '' || report.test === testVal);
    });

    renderReports(filtered);
});

// Initial render
renderReports(testReports);
