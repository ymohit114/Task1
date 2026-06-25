// User database (demo purposes)
const users = [
    { email: 'admin@example.com', password: 'admin123', role: 'admin', name: 'Admin User' },
    { email: 'user@example.com', password: 'user123', role: 'user', name: 'Normal User' }
];

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Basic validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Password validation (minimum 6 characters)
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    
    // Check credentials against user database
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Store user info in session storage
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        
        // If remember me is checked, save email
        if (remember) {
            localStorage.setItem('rememberedEmail', email);
        } else {
            localStorage.removeItem('rememberedEmail');
        }
        
        // Redirect to homepage immediately
        window.location.replace('homepage.html');
    } else {
        alert('Invalid email or password. Try:\nAdmin: admin@example.com / admin123\nUser: user@example.com / user123');
    }
});

// Check for remembered email on page load
window.addEventListener('load', function() {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('remember').checked = true;
    }
});
