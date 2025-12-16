// Sample static users
const users = [
    { id: 'ramya', pwd: '123456' },
    { id: 'john', pwd: 'password' },
    { id: 'admin', pwd: 'admin123' }
];

function login() {
    const userid = document.getElementById('userid').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorDiv = document.getElementById('error');

    // Validation
    if (!userid || !password) {
        errorDiv.textContent = "UserId and Password are mandatory!";
        return;
    }

    // Find the user by ID
    const user = users.find(u => u.id === userid);

    if (!user) {
        errorDiv.textContent = "ID not valid";
    } else if (user.pwd !== password) {
        errorDiv.textContent = "Password not valid";
    } else {
        alert("Login successful! Redirecting to Home Page...");
        window.location.href = "Homepg.html"; // Redirect on successful login
    }
}

// Register redirect
function register() {
    alert("Redirecting to Registration Form...");
    window.location.href = "Passenger_reg.html"; 
}
