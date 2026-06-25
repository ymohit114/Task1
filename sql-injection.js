// Tab navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked tab
    event.target.classList.add('active');
}

// Simulated database for demo
const demoUsers = [
    { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
    { id: 2, username: 'user', password: 'user123', role: 'user' },
    { id: 3, username: 'guest', password: 'guest123', role: 'guest' }
];

// Simulate SQL injection attack
function simulateLogin() {
    const username = document.getElementById('demoUsername').value;
    const password = document.getElementById('demoPassword').value;
    const resultDiv = document.getElementById('demoResult');
    
    if (!username || !password) {
        resultDiv.innerHTML = '<span style="color: #ff6b6b;">❌ Please enter both username and password</span>';
        return;
    }
    
    // Simulate vulnerable query
    let query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
    
    // Check for SQL injection patterns
    const injectionPatterns = [
        /' OR '1'='1/,
        /' OR 1=1/,
        /' OR '1'='1' --/,
        /' OR 1=1 --/,
        /' OR '1'='1'#/,
        /' OR 1=1#/,
        /admin' --/,
        /admin' #/,
        /' UNION/,
        /' OR/
    ];
    
    let isInjection = false;
    let injectionType = '';
    
    for (let pattern of injectionPatterns) {
        if (pattern.test(username) || pattern.test(password)) {
            isInjection = true;
            injectionType = pattern.toString();
            break;
        }
    }
    
    let result = '';
    
    if (isInjection) {
        // Simulate successful SQL injection
        query = query.replace(/' OR '1'='1/g, "' OR '1'='1");
        query = query.replace(/' OR 1=1/g, "' OR 1=1");
        
        result = `
<span style="color: #ff6b6b;">⚠️ SQL INJECTION DETECTED!</span>

<span style="color: #ffc107;">Generated Query:</span>
${query}

<span style="color: #ffc107;">Result:</span>
✅ Authentication BYPASSED!
📊 All user data exposed:
${demoUsers.map(u => `- ${u.username} (${u.role})`).join('\n')}

<span style="color: #4ecdc4;">Lesson:</span>
This demonstrates how SQL injection can bypass authentication.
In a real application, this would expose sensitive data!
        `;
    } else {
        // Check normal login
        const user = demoUsers.find(u => u.username === username && u.password === password);
        
        if (user) {
            result = `
<span style="color: #4ecdc4;">✅ Login Successful!</span>

<span style="color: #ffc107;">Generated Query:</span>
${query}

<span style="color: #ffc107;">Result:</span>
Welcome, ${user.username}!
Role: ${user.role}

<span style="color: #4ecdc4;">Status:</span>
Normal login - No injection detected
            `;
        } else {
            result = `
<span style="color: #ff6b6b;">❌ Login Failed!</span>

<span style="color: #ffc107;">Generated Query:</span>
${query}

<span style="color: #ffc107;">Result:</span>
Invalid credentials

<span style="color: #4ecdc4;">Tip:</span>
Try using SQL injection to bypass authentication
            `;
        }
    }
    
    resultDiv.innerHTML = result;
}

// Reset demo
function resetDemo() {
    document.getElementById('demoUsername').value = '';
    document.getElementById('demoPassword').value = '';
    document.getElementById('demoResult').innerHTML = '';
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Show intro section by default
    showSection('intro');
});
