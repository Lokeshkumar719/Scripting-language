const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');

// --- REGISTRATION LOGIC ---
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        // We stop the refresh so we can save data first
        e.preventDefault();

        const user = document.getElementById('username').value;
        const email = document.getElementById('signupEmail').value;
        const pass = document.getElementById('signupPassword').value;
        const confirmPass = document.getElementById('confirmPassword').value;

        const emailErr = document.getElementById('sEmailError');
        const passErr = document.getElementById('sPassError');
        const confirmErr = document.getElementById('confirmError');

        // Clear previous errors
        emailErr.innerText = "";
        passErr.innerText = "";
        confirmErr.innerText = "";

        // Validations
        if (pass.length < 6) {
            passErr.innerText = "Password must be at least 6 characters";
            return;
        }

        if (pass !== confirmPass) {
            confirmErr.innerText = "Passwords do not match";
            return;
        }

        // SAVE DATA (This is what was missing)
        const userData = { username: user, password: pass };
        localStorage.setItem(email, JSON.stringify(userData));

        alert("Registration Successful!");
        window.location.href = "index.html"; 
    });
}

// --- LOGIN LOGIC ---
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;
        const emailErr = document.getElementById('emailError');
        const passErr = document.getElementById('passError');

        emailErr.innerText = "";
        passErr.innerText = "";

        // GET DATA (Authentication)
        const storedData = localStorage.getItem(email);

        if (!storedData) {
            emailErr.innerText = "User not found. Please sign up.";
        } else {
            const user = JSON.parse(storedData);
            if (user.password === pass) {
                alert("Login Successful! Welcome, " + user.username);
            } else {
                passErr.innerText = "Incorrect password.";
            }
        }
    });
}