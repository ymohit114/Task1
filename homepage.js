// Check if user is logged in
function checkAuth() {
    const user = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (!user) {
        // Redirect to login if not authenticated
        window.location.href = 'index.html';
        return null;
    }
    
    return user;
}

// Display user information
function displayUserInfo(user) {
    document.getElementById('userInfo').textContent = `Logged in as: ${user.name}`;
    document.getElementById('welcomeTitle').textContent = `Welcome, ${user.name}!`;
    
    const roleBadge = document.getElementById('roleBadge');
    roleBadge.textContent = user.role.toUpperCase();
    roleBadge.className = `role-badge ${user.role}`;
    
    const welcomeMessage = document.getElementById('welcomeMessage');
    const features = document.getElementById('features');
    
    if (user.role === 'admin') {
        welcomeMessage.textContent = 'You have full administrative access to manage the system.';
        features.innerHTML = `
            <div class="feature-item admin-only">
                <h3>👥 User Management</h3>
                <p>Create, edit, and delete users</p>
            </div>
            <div class="feature-item admin-only">
                <h3>⚙️ System Settings</h3>
                <p>Configure system parameters</p>
            </div>
            <div class="feature-item admin-only">
                <h3>📊 Analytics</h3>
                <p>View detailed analytics and reports</p>
            </div>
            <div class="feature-item admin-only">
                <h3>🔒 Security</h3>
                <p>Manage security settings</p>
            </div>
        `;
    } else {
        welcomeMessage.textContent = 'You have standard user access to view and interact with content.';
        features.innerHTML = `
            <div class="feature-item user-only">
                <h3>📁 My Files</h3>
                <p>Access your personal files</p>
            </div>
            <div class="feature-item user-only">
                <h3>📝 Profile</h3>
                <p>Update your profile information</p>
            </div>
            <div class="feature-item user-only">
                <h3>🔔 Notifications</h3>
                <p>View your notifications</p>
            </div>
            <div class="feature-item user-only">
                <h3>❓ Help Center</h3>
                <p>Get help and support</p>
            </div>
        `;
    }
}

// Logout function
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize page
window.addEventListener('load', function() {
    const user = checkAuth();
    if (user) {
        displayUserInfo(user);
    }
});
