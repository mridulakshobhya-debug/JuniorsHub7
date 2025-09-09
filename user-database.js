// User Database System for JuniorsHub
class UserDatabase {
  constructor() {
    this.users = this.loadUsers();
  }

  // Load users from localStorage
  loadUsers() {
    const stored = localStorage.getItem('juniorshub_users');
    return stored ? JSON.parse(stored) : [];
  }

  // Save users to localStorage
  saveUsers() {
    localStorage.setItem('juniorshub_users', JSON.stringify(this.users));
  }

  // Create a new user
  createUser(name, email, password) {
    const user = {
      id: Date.now().toString(),
      name: name,
      email: email,
      password: password, // In real app, this would be hashed
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      progress: {},
      isActive: true
    };
    
    this.users.push(user);
    this.saveUsers();
    return user;
  }

  // Find user by email
  findUserByEmail(email) {
    this.users = this.loadUsers(); // Always reload from localStorage
    return this.users.find(user => user.email === email);
  }

  // Authenticate user
  authenticateUser(email, password) {
    this.users = this.loadUsers(); // Always reload from localStorage
    const user = this.findUserByEmail(email);
    if (user && user.password === password && user.isActive) {
      user.lastLogin = new Date().toISOString();
      this.saveUsers();
      // Store the logged-in user
      localStorage.setItem('loggedInUser', JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email
      }));
      this.saveUsers();
      return user;
    }
    return null;
  }

  // Get current user
  getCurrentUser() {
    this.users = this.loadUsers(); // Always reload from localStorage
    const userId = localStorage.getItem('juniorshub_current_user_id');
    if (userId) {
      return this.users.find(user => user.id === userId);
    }
    return null;
  }

  // Set current user
  setCurrentUser(user) {
    localStorage.setItem('juniorshub_current_user_id', user.id);
    localStorage.setItem('juniorshub_current_user_name', user.name);
    localStorage.setItem('juniorshub_logged_in', '1');
  }

  // Logout current user
  logout() {
    localStorage.removeItem('juniorshub_current_user_id');
    localStorage.removeItem('juniorshub_current_user_name');
    localStorage.removeItem('juniorshub_logged_in');
  }

  // Check if user is logged in
  isLoggedIn() {
    return localStorage.getItem('juniorshub_logged_in') === '1';
  }

  // Update user progress
  updateProgress(moduleId, progress) {
    const user = this.getCurrentUser();
    if (user) {
      user.progress[moduleId] = progress;
      this.saveUsers();
    }
  }

  // Get user progress
  getProgress() {
    const user = this.getCurrentUser();
    return user ? user.progress : {};
  }

  // Get all users (for admin purposes)
  getAllUsers() {
    return this.users;
  }

  // Deactivate user
  deactivateUser(userId) {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      user.isActive = false;
      this.saveUsers();
    }
  }
}

// Initialize global user database
window.userDB = new UserDatabase();

// Utility functions for easy access
window.loginUser = function(email, password) {
  const user = window.userDB.authenticateUser(email, password);
  if (user) {
    window.userDB.setCurrentUser(user);
    return user;
  }
  return null;
};

window.logoutUser = function() {
  window.userDB.logout();
  // Refresh the page to update the navbar
  window.location.reload();
};

window.getCurrentUser = function() {
  return window.userDB.getCurrentUser();
};

window.isUserLoggedIn = function() {
  return window.userDB.isLoggedIn();
};

window.registerUser = function(name, email, password) {
  // Check if user already exists
  if (window.userDB.findUserByEmail(email)) {
    return { success: false, message: 'User already exists' };
  }
  
  const user = window.userDB.createUser(name, email, password);
  window.userDB.setCurrentUser(user);
  return { success: true, user: user };
};
