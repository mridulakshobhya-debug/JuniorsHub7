// Check login status on page load
document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
});

function checkLoginStatus() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    const joinBtn = document.getElementById('joinBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    console.log('[DEBUG] Checking login status:', loggedInUser);
    
    if (loggedInUser) {
        if (joinBtn) {
            joinBtn.style.display = 'none';
            console.log('[DEBUG] Hiding join button');
        }
        if (logoutBtn) {
            logoutBtn.style.display = 'inline-block';
            console.log('[DEBUG] Showing logout button');
        }
    } else {
        if (joinBtn) {
            joinBtn.style.display = 'inline-block';
            console.log('[DEBUG] Showing join button');
        }
        if (logoutBtn) {
            logoutBtn.style.display = 'none';
            console.log('[DEBUG] Hiding logout button');
        }
    }
}

function logout() {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userProgress');
    window.location.href = 'index.html';
}

// Add logout handler
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
});
