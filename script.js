document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirmPassword').value;
    const errorMsg = document.getElementById('regError');

    if (password.length < 6) {
        errorMsg.textContent = "❌ Password is too short!";
        return;
    }

    if (password !== confirm) {
        errorMsg.textContent = "❌ Passwords do not match!";
        return;
    }

    errorMsg.style.color = "#4ade80";
    errorMsg.textContent = "✅ Registration successful!";
    this.reset();
});

function openDetails() {
    alert("Full Course Curriculum, Instructor Bio, and Duration: 12 Weeks. Proceeding to Enrollment...");
}