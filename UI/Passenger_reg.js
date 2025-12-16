document.getElementById('registerBtn').addEventListener('click', function() {
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const dob = document.getElementById('dob').value;
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const acknowledgment = document.getElementById('acknowledgment');

    acknowledgment.innerHTML = ''; // clear previous messages

    // Validation
    if (!firstName || !lastName || !dob || !email || !address || !contact) {
        acknowledgment.innerHTML = '<p id="error">All fields are mandatory.</p>';
        return;
    }

    const minDate = new Date('1924-01-01');
    if (new Date(dob) <= minDate) {
        acknowledgment.innerHTML = '<p id="error">Choose a date greater than 1/1/1924</p>';
        return;
    }

    const contactRegex = /^\d{10}$/;
    if (!contactRegex.test(contact)) {
        acknowledgment.innerHTML = '<p id="error">Enter a valid contact number</p>';
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        acknowledgment.innerHTML = '<p id="error">Enter a valid mail id</p>';
        return;
    }

    // Generate Passenger ID and Password
    const passengerId = 'P' + Math.floor(1000 + Math.random() * 9000);
    const password = firstName.substring(0,4) + '@123';

    acknowledgment.innerHTML = `
        <p id="success">Passenger Registration is successful.</p>
        <p>Passenger ID: ${passengerId}</p>
        <p>Password: ${password}</p>
    `;
});

document.getElementById('resetBtn').addEventListener('click', function() {
    const confirmReset = confirm("Is it Okay to reset the fields?");
    if(confirmReset) {
        document.getElementById('passengerForm').reset();
        document.getElementById('acknowledgment').innerHTML = '';
    }
});
