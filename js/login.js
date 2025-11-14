function togglePassword(inputId) {
  var input = document.getElementById(inputId);
  var button = input.nextElementSibling;
  togglePasswordVisibility(input, button);
}

document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('loginForm');
  var submitBtn = document.getElementById('submitBtn');
  var emailInput = document.getElementById('email');
  var passwordInput = document.getElementById('password');
  var rememberMeCheckbox = document.getElementById('rememberMe');
  
  var currentUser = getCurrentUser();
  if (currentUser) {
    navigateTo('home');
    return;
  }
  
  var rememberedEmail = localStorage.getItem('rememberedEmail');
  if (rememberedEmail) {
    emailInput.value = rememberedEmail;
    rememberMeCheckbox.checked = true;
  }
  
  emailInput.addEventListener('blur', function() {
    validateEmail();
  });
  
  passwordInput.addEventListener('blur', function() {
    validatePassword();
  });
  
  emailInput.addEventListener('input', function() {
    if (this.value.trim() !== '') {
      clearFieldError(this);
    }
  });
  
  passwordInput.addEventListener('input', function() {
    if (this.value.trim() !== '') {
      clearFieldError(this);
    }
  });
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var isEmailValid = validateEmail();
    var isPasswordValid = validatePassword();
    
    if (!isEmailValid || !isPasswordValid) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    var email = emailInput.value.trim().toLowerCase();
    var password = passwordInput.value;
    var rememberMe = rememberMeCheckbox.checked;
    
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-loading');
    
    var users = getUsers();
    
    if (!users || users.length === 0) {
      setTimeout(function() {
        showFieldError(emailInput, 'No users found');
        showToast('No registered users found. Please sign up first.', 'error');
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-loading');
      }, 500);
      return;
    }
    
    var emailExists = checkEmailExists(email);
    
    if (!emailExists) {
      setTimeout(function() {
        showFieldError(emailInput, 'Email not found');
        showToast('Email not found', 'error');
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-loading');
      }, 500);
      return;
    }
    
    var user = authenticateUser(email, password);
    
    setTimeout(function() {
      if (user) {
        if (rememberMe) {
          localStorage.setItem('rememberedEmail', email);
        } else {
          localStorage.removeItem('rememberedEmail');
        }
        
        setCurrentUser({ name: user.name, email: user.email }, rememberMe);
        showToast('Welcome back, ' + user.name + '!', 'success');
        
        setTimeout(function() {
          navigateTo('home');
        }, 1000);
      } else {
        showFieldError(passwordInput, 'Incorrect password');
        showToast('Incorrect password', 'error');
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-loading');
      }
    }, 500);
  });
  
  function validateEmail() {
    var email = emailInput.value.trim();
    
    if (!email) {
      showFieldError(emailInput, 'Email is required');
      return false;
    }
    
    if (!isValidEmail(email)) {
      showFieldError(emailInput, 'Please enter a valid email address');
      return false;
    }
    
    clearFieldError(emailInput);
    return true;
  }
  
  function validatePassword() {
    var password = passwordInput.value;
    
    if (!password) {
      showFieldError(passwordInput, 'Password is required');
      return false;
    }
    
    clearFieldError(passwordInput);
    return true;
  }
});
