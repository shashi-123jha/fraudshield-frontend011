// =====================================
// BACKEND BASE URL (IMPORTANT)
// =====================================
const BASE_URL = "https://fraudshield-backend-fzol.onrender.com"; 
// ⬆️ REPLACE THIS WITH YOUR REAL BACKEND URL

console.log("FraudShield Frontend Loaded");
console.log("Backend URL:", BASE_URL);

// =====================================
// GLOBAL TOKEN
// =====================================
let token = localStorage.getItem("token") || null;
console.log("Token on load:", token);


// =====================================
// SIGNUP FUNCTION
// =====================================
async function signup() {
    console.log("Signup function called");

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    const role = document.getElementById("signupRole").value;

    console.log("Signup values:", { name, email, password, role });

    if (!name || !email || !password) {
        showMessage("Please fill all fields", "orange");
        return;
    }

    try {
        console.log("Sending signup request to:", `${BASE_URL}/api/auth/signup`);
        const response = await fetch(`${BASE_URL}/api/auth/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password, role })
        });

        console.log("Signup response status:", response.status);
        const data = await response.json();
        console.log("Signup response data:", data);

        if (response.status === 201) {
            showMessage("Signup successful! Please login.", "limegreen");
        } else {
            showMessage(data.error || "Signup failed", "red");
        }

    } catch (error) {
        console.error("Signup error:", error);
        showMessage("Backend not reachable 🚨", "red");
    }
}


// =====================================
// LOGIN FUNCTION
// =====================================
async function login() {
    console.log("Login function called");

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    console.log("Login values:", { email, password });

    if (!email || !password) {
        showMessage("Enter email & password", "orange");
        return;
    }

    try {
        console.log("Sending login request to:", `${BASE_URL}/api/auth/login`);
        const response = await fetch(`${BASE_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        console.log("Login response status:", response.status);
        const data = await response.json();
        console.log("Login response data:", data);

        if (response.ok && data.token) {
            token = data.token;
            localStorage.setItem("token", token);
            console.log("Token saved:", token);
            showMessage("Login successful 🚀", "limegreen");
        } else {
            showMessage(data.error || "Invalid credentials", "red");
        }

    } catch (error) {
        console.error("Login error:", error);
        showMessage("Backend not reachable 🚨", "red");
    }
}


// =====================================
// FRAUD CHECK FUNCTION
// =================
async function checkFraud() {
    console.log("CheckFraud function called");
    console.log("Current token:", token);

    if (!token) {
        showMessage("Please login first", "orange");
        return;
    }

    const amount = document.getElementById("amount").value;
    const transaction_type = document.getElementById("type").value;
    const location = document.getElementById("location").value;
    const hour = document.getElementById("hour").value;
    const account_age_days = document.getElementById("account_age_days").value;

    console.log("Fraud check values:", { amount, transaction_type, location, hour, account_age_days });

    if (!amount || !transaction_type || !location || !hour || !account_age_days) {
        showMessage("Please fill all fields", "orange");
        return;
    }

    try {
        console.log("Sending fraud check request to:", `${BASE_URL}/predict`);
        const response = await fetch(`${BASE_URL}/predict`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                amount: parseFloat(amount),
                transaction_type: parseInt(transaction_type),
                location: parseInt(location),
                hour: parseInt(hour),
                account_age_days: parseInt(account_age_days)
            })
        });

        console.log("Fraud check response status:", response.status);
        const data = await response.json();
        console.log("Fraud check response data:", data);

        if (response.ok) {
            const output = document.getElementById("output");
            output.innerHTML = `
                <strong>${data.final_result}</strong><br>
                Risk Score: ${data.risk_score}%<br>
                Prediction: ${data.ml_prediction === 1 ? "Fraudulent" : "Legitimate"}
            `;
            showMessage(data.final_result, data.ml_prediction === 1 ? "red" : "limegreen");
        } else {
            showMessage(data.error || "Error checking fraud", "red");
        }

    } catch (error) {
        console.error("Fraud check error:", error);
        showMessage("Backend not reachable 🚨", "red");
    }
}

// =====================================
// LOGOUT FUNCTION
// =================
function logout() {
    console.log("Logout function called");
    token = null;
    localStorage.removeItem("token");
    document.getElementById("output").innerHTML = "";
    showMessage("Logged out successfully", "limegreen");
}

// =====================================
// SHOW MESSAGE FUNCTION
// =================
function showMessage(msg, color) {
    console.log(`[${color}] ${msg}`);
    alert(msg);
}

// =====================================
// TOGGLE MENU FUNCTION
// =================
function toggleMenu() {
    console.log("Toggle menu called");
    const navLinks = document.getElementById("navLinks");
    navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
}