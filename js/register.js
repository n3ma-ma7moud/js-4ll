function togglePassword(inputId) {
  var input = document.getElementById(inputId);
  var button = input.nextElementSibling;
  togglePasswordVisibility(input, button);
}

document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('registerForm');
  var submitBtn = document.getElementById('submitBtn');
  var fullNameInput = document.getElementById('fullName');
  var emailInput = document.getElementById('email');
  var passwordInput = document.getElementById('password');
  var confirmPasswordInput = document.getElementById('confirmPassword');
  
  fullNameInput.addEventListener('blur', function() {
    validateFullName();
  });
  
  emailInput.addEventListener('blur', function() {
    validateEmail();
  });
  
  passwordInput.addEventListener('blur', function() {
    validatePasswordField();
  });
  
  confirmPasswordInput.addEventListener('blur', function() {
    validateConfirmPassword();
  });
  
  fullNameInput.addEventListener('input', function() {
    if (this.value.trim() !== '') {
      clearFieldError(this);
    }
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
  
  confirmPasswordInput.addEventListener('input', function() {
    if (this.value.trim() !== '') {
      clearFieldError(this);
    }
  });
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var isNameValid = validateFullName();
    var isEmailValid = validateEmail();
    var isPasswordValid = validatePasswordField();
    var isConfirmValid = validateConfirmPassword();
    
    if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmValid) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }
    
    var fullName = fullNameInput.value.trim();
    var email = emailInput.value.trim().toLowerCase();
    var password = passwordInput.value;
    
    var users = getUsers();
    var emailExists = checkEmailExists(email);
    
    if (emailExists) {
      showFieldError(emailInput, 'This email is already registered — try another.');
      showToast('This email is already registered', 'error');
      return;
    }
    
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-loading');
    
    var newUser = {
      name: fullName,
      email: email,
      password: password
    };
    
    var success = saveUser(newUser);
    
    if (success) {
      setCurrentUser({ name: newUser.name, email: newUser.email }, false);
      
      showToast('Welcome, ' + newUser.name + '! Registration successful.', 'success', 4000);
      
      setTimeout(function() {
        navigateTo('home');
      }, 1500);
    } else {
      showFieldError(emailInput, 'This email is already registered — try another.');
      showToast('Registration failed. Email already exists.', 'error');
      submitBtn.disabled = false;
      submitBtn.classList.remove('btn-loading');
    }
  });
  
  function validateFullName() {
    var name = fullNameInput.value.trim();
    var validation = validateName(name);
    
    if (!validation.valid) {
      showFieldError(fullNameInput, validation.message);
      return false;
    }
    
    clearFieldError(fullNameInput);
    return true;
  }
  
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
  
  function validatePasswordField() {
    var password = passwordInput.value;
    
    if (!password) {
      showFieldError(passwordInput, 'Password is required');
      return false;
    }
    
    var validation = validatePassword(password);
    if (!validation.valid) {
      showFieldError(passwordInput, validation.message);
      return false;
    }
    
    clearFieldError(passwordInput);
    
    if (confirmPasswordInput.value) {
      validateConfirmPassword();
    }
    
    return true;
  }
  
  function validateConfirmPassword() {
    var password = passwordInput.value;
    var confirmPassword = confirmPasswordInput.value;
    
    if (!confirmPassword) {
      showFieldError(confirmPasswordInput, 'Please confirm your password');
      return false;
    }
    
    if (password !== confirmPassword) {
      showFieldError(confirmPasswordInput, 'Passwords do not match');
      return false;
    }
    
    clearFieldError(confirmPasswordInput);
    return true;
  }
});
