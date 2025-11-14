document.addEventListener('DOMContentLoaded', function() {
  var user = getCurrentUser();
  
  if (!user) {
    showToast('Please login to access this page', 'error');
    setTimeout(function() {
      navigateTo('login');
    }, 1000);
    return;
  }
  
  var welcomeMessage = document.getElementById('welcomeMessage');
  var userEmail = document.getElementById('userEmail');
  
  if (welcomeMessage) {
    welcomeMessage.textContent = 'Welcome, ' + user.name + '!';
  }
  
  if (userEmail) {
    userEmail.textContent = user.email;
  }
  
  var logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      clearCurrentUser();
      
      showToast('You have been logged out successfully', 'success');
      
      setTimeout(function() {
        navigateTo('login');
      }, 1000);
    });
  }
});
