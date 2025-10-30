document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let username = document.getElementById('username').value.trim();
    let password = document.getElementById('password').value.trim();
    let errors = [];

    if (username.length < 4) {
        errors.push('Username must be at least 4 characters');
    }
    if (password.length < 6) {
        errors.push('Password must be at least 6 characters');
    }
    if (errors.length > 0) {
        alert(errors.join('\n'));
    } else {
        alert('Login successful!');
        // Add login logic here (e.g., send to server)
    }
});
