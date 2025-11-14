function getUsers() {
  var usersJson = localStorage.getItem('users');
  if (usersJson) {
    return JSON.parse(usersJson);
  } else {
    return [];
  }
}

function saveUser(user) {
  var users = getUsers();
  var i;
  var emailExists = false;
  
  for (i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === user.email.toLowerCase()) {
      emailExists = true;
      break;
    }
  }
  
  if (emailExists) {
    return false;
  }
  
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
  return true;
}

function getCurrentUser() {
  var sessionUser = sessionStorage.getItem('currentUser');
  if (sessionUser) {
    return JSON.parse(sessionUser);
  }
  
  var rememberUser = localStorage.getItem('rememberedUser');
  if (rememberUser) {
    return JSON.parse(rememberUser);
  }
  
  return null;
}

function setCurrentUser(user, remember) {
  if (remember === undefined) {
    remember = false;
  }
  
  sessionStorage.setItem('currentUser', JSON.stringify(user));
  
  if (remember) {
    localStorage.setItem('rememberedUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('rememberedUser');
  }
}

function clearCurrentUser() {
  sessionStorage.removeItem('currentUser');
  localStorage.removeItem('rememberedUser');
}

function authenticateUser(email, password) {
  var users = getUsers();
  var i;
  var user;
  
  for (i = 0; i < users.length; i++) {
    user = users[i];
    if (user.email.toLowerCase() === email.toLowerCase() && user.password === password) {
      return user;
    }
  }
  
  return null;
}

function checkEmailExists(email) {
  var users = getUsers();
  var i;
  
  for (i = 0; i < users.length; i++) {
    if (users[i].email.toLowerCase() === email.toLowerCase()) {
      return true;
    }
  }
  
  return false;
}

function isValidEmail(email) {
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  var result = { valid: true, message: '' };
  
  if (password.length < 8) {
    result.valid = false;
    result.message = 'Password must be at least 8 characters long';
    return result;
  }
  
  var hasLetter = /[a-zA-Z]/.test(password);
  if (!hasLetter) {
    result.valid = false;
    result.message = 'Password must contain at least one letter';
    return result;
  }
  
  var hasNumber = /[0-9]/.test(password);
  if (!hasNumber) {
    result.valid = false;
    result.message = 'Password must contain at least one number';
    return result;
  }
  
  return result;
}

function validateName(name) {
  var result = { valid: true, message: '' };
  
  if (!name || name.trim().length < 2) {
    result.valid = false;
    result.message = 'Full name must be at least 2 characters long';
    return result;
  }
  
  return result;
}

function navigateTo(page) {
  window.location.href = page + '.html';
}

function showToast(message, type, duration) {
  if (type === undefined) {
    type = 'success';
  }
  if (duration === undefined) {
    duration = 3000;
  }
  
  var container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  var toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  
  var icon = '✓';
  if (type === 'error') {
    icon = '✕';
  }
  
  toast.innerHTML = '<span class="toast-icon">' + icon + '</span><span class="toast-message">' + message + '</span>';
  
  container.appendChild(toast);
  
  setTimeout(function() {
    toast.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(function() {
      toast.remove();
      if (container.children.length === 0) {
        container.remove();
      }
    }, 300);
  }, duration);
}

function showFieldError(input, message) {
  var parent = input.parentElement;
  var existingError = parent.querySelector('.error-message');
  if (existingError) {
    existingError.remove();
  }
  
  var existingSuccess = parent.querySelector('.success-message');
  if (existingSuccess) {
    existingSuccess.remove();
  }
  
  if (message) {
    var errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.setAttribute('role', 'alert');
    errorDiv.setAttribute('aria-live', 'polite');
    parent.appendChild(errorDiv);
    input.setAttribute('aria-invalid', 'true');
  } else {
    input.setAttribute('aria-invalid', 'false');
  }
}

function clearFieldError(input) {
  var parent = input.parentElement;
  var errorDiv = parent.querySelector('.error-message');
  if (errorDiv) {
    errorDiv.remove();
  }
  input.setAttribute('aria-invalid', 'false');
}

function togglePasswordVisibility(input, button) {
  var isPassword = input.type === 'password';
  if (isPassword) {
    input.type = 'text';
    button.textContent = '👁';
    button.setAttribute('aria-label', 'Hide password');
  } else {
    input.type = 'password';
    button.textContent = '👁';
    button.setAttribute('aria-label', 'Show password');
  }
}
