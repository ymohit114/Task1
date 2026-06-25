// User database (demo purposes)
const users = [
    { email: 'admin@example.com', password: 'admin123', role: 'admin', name: 'Admin User' },
    { email: 'user@example.com', password: 'user123', role: 'user', name: 'Normal User' }
];

// SQL Injection detection patterns
const sqlInjectionPatterns = [
    /' OR '1'='1/,
    /' OR 1=1/,
    /' OR '1'='1' --/,
    /' OR 1=1 --/,
    /' OR '1'='1'#/,
    /' OR 1=1#/,
    /admin' --/,
    /admin' #/,
    /' UNION/,
    /' OR/,
    /; DROP/,
    /; DELETE/,
    /--/,
    /#/,
    /\/\*/,
    /\*\//
];

// Check for SQL injection
function checkSQLInjection(input) {
    for (let pattern of sqlInjectionPatterns) {
        if (pattern.test(input)) {
            return true;
        }
    }
    return false;
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Check for SQL injection
    const emailInjection = checkSQLInjection(email);
    const passwordInjection = checkSQLInjection(password);
    
    if (emailInjection || passwordInjection) {
        // Simulate vulnerable SQL query
        const vulnerableQuery = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
        
        const injectionResult = `
═══════════════════════════════════════════════════
⚠️  SQL INJECTION DETECTED! ⚠️
═══════════════════════════════════════════════════

🔍 Vulnerable Query Generated:
${vulnerableQuery}

📊 Query Result (Simulated):
✅ Authentication BYPASSED via SQL Injection!

👥 Exposed User Data:
${users.map(u => `• ${u.email} | ${u.name} | ${u.role.toUpperCase()}`).join('\n')}

💡 Lesson:
This demonstrates how SQL injection can bypass authentication.
In a real application, attackers could:
• Steal all user credentials
• Access sensitive data
• Modify or delete data
• Gain administrative control

🔒 Prevention:
• Use parameterized queries (prepared statements)
• Validate and sanitize all user input
• Use ORM frameworks
• Implement proper error handling

═══════════════════════════════════════════════════
        `;
        
        alert(injectionResult);
        
        // For demo purposes, allow login with injection
        const adminUser = users.find(u => u.role === 'admin');
        sessionStorage.setItem('currentUser', JSON.stringify(adminUser));
        
        if (remember) {
            localStorage.setItem('rememberedEmail', email);
        } else {
            localStorage.removeItem('rememberedEmail');
        }
        
        window.location.replace('homepage.html');
        return;
    }
    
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
        alert('Invalid email or password. Try:\nAdmin: admin@example.com / admin123\nUser: user@example.com / user123\n\n💡 Try SQL Injection:\nEmail: admin@example.com\nPassword: \' OR \'1\'=\'1');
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
