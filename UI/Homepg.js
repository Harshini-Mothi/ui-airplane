// Sample data for trips
const tripsData = {
    upcoming: [
        { flight: "Air India 101", origin: "Chennai", destination: "Bangalore", date: "2025-12-20", price: "$100" },
        { flight: "Indigo 202", origin: "Chennai", destination: "Bangalore", date: "2025-12-22", price: "$120" },
        { flight: "SpiceJet 303", origin: "Chennai", destination: "Bangalore", date: "2025-12-25", price: "$110" }
    ],
    cancelled: [
        { flight: "GoAir 404", origin: "Mumbai", destination: "Delhi", date: "2025-11-15", price: "$90" },
        { flight: "Indigo 505", origin: "Bangalore", destination: "Chennai", date: "2025-11-18", price: "$95" },
        { flight: "Air India 606", origin: "Delhi", destination: "Mumbai", date: "2025-11-20", price: "$100" }
    ],
    completed: [
        { flight: "SpiceJet 707", origin: "Chennai", destination: "Mumbai", date: "2025-10-10", price: "$105" },
        { flight: "Indigo 808", origin: "Bangalore", destination: "Delhi", date: "2025-10-12", price: "$115" },
        { flight: "Air India 909", origin: "Delhi", destination: "Chennai", date: "2025-10-15", price: "$120" }
    ]
};

// Function to display trips in the table
function showTrips(type) {
    const tbody = document.querySelector("#tripsTable tbody");
    tbody.innerHTML = ""; // Clear existing rows

    tripsData[type].forEach(trip => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${trip.flight}</td>
            <td>${trip.origin}</td>
            <td>${trip.destination}</td>
            <td>${trip.date}</td>
            <td>${trip.price}</td>
        `;
        tbody.appendChild(row);
    });
}

// Optional: Handle search form submission
document.getElementById("searchForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Search functionality is under development!");
});
