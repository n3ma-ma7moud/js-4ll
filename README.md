# Smart Login - Front-End Authentication System

A complete, polished front-end web application that implements a full authentication system using vanilla HTML, CSS, and JavaScript. Features registration, login, protected routes, and session management—all running client-side with localStorage.

## 🚀 Quick Start

1. **Open the application**: Simply open `index.html` in your web browser (Chrome, Firefox, Edge, or Safari).
   - You can also use a local development server if preferred:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
   - Then navigate to `http://localhost:8000` in your browser.

2. **No installation required**: The app runs entirely client-side with no dependencies.

## 📁 Project Structure

```
frontend_js/
├── css/
│   └── styles.css          # Main stylesheet with theme variables
├── js/
│   ├── utils.js            # Shared utilities (validation, storage, navigation)
│   ├── register.js         # Registration page logic
│   ├── login.js            # Login page logic
│   └── home.js             # Home page logic
├── index.html              # Entry point (redirects to login/home)
├── login.html              # Login page
├── register.html           # Registration page
├── home.html               # Protected home page
├── 404.html                # 404/Unauthorized page
└── README.md               # This file
```

## 🎨 Features

### Pages
- **Registration Page**: Sign up with full name, email, and password
- **Login Page**: Sign in with email and password
- **Home Page**: Protected dashboard (only accessible after login)
- **404 Page**: Handles unauthorized access attempts

### Design & UX
- ✨ Modern gradient background with animated effects
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎭 Smooth animations and transitions
- ♿ Accessible forms with proper ARIA attributes
- 🎯 Inline error messages with visual feedback
- 🔔 Toast notifications for success/error states

### Functionality
- ✅ Client-side form validation
- 🔒 Password strength requirements
- 👁️ Show/hide password toggle
- 💾 Remember me functionality
- 🚫 Duplicate email prevention
- 🔐 Route protection (redirects unauthorized users)
- 📦 localStorage-based user storage
- 🎫 Session management with sessionStorage/localStorage

## 📋 Form Validation Rules

### Registration
- **Full Name**: Required, minimum 2 characters
- **Email**: Required, must match valid email format
- **Password**: Required, minimum 8 characters, at least one letter and one number
- **Confirm Password**: Must match the password exactly

### Login
- **Email**: Required, must match valid email format
- **Password**: Required

## 💾 Storage Keys

The application uses the following localStorage/sessionStorage keys:

- **`users`** (localStorage): Array of registered user objects
  ```javascript
  [
    {
      name: "John Doe",
      email: "john@example.com",
      password: "password123" // Plain text for demo only
    }
  ]
  ```

- **`currentUser`** (sessionStorage): Current logged-in user session
  ```javascript
  {
    name: "John Doe",
    email: "john@example.com"
  }
  ```

- **`rememberedUser`** (localStorage): User data when "Remember me" is checked
  ```javascript
  {
    name: "John Doe",
    email: "john@example.com"
  }
  ```

- **`rememberedEmail`** (localStorage): Email address for "Remember me" convenience

## 🔒 Security Notes

⚠️ **Important**: This is a demonstration project only. In a production environment:

1. **Passwords must be hashed** using a secure hashing algorithm (e.g., bcrypt, Argon2)
2. **Authentication must occur on a secure backend server**, not client-side
3. **Sensitive data should never be stored in localStorage** (use secure HTTP-only cookies)
4. **Implement proper CSRF protection** and rate limiting
5. **Use HTTPS** for all communications
6. **Implement proper session management** with secure tokens

The code includes comments noting these security considerations.

## 🧪 Test Plan

### Test Case 1: Register a New User
1. Open `index.html` or `register.html`
2. Fill in all fields:
   - Full Name: "John Doe"
   - Email: "john@example.com"
   - Password: "password123"
   - Confirm Password: "password123"
3. Click "Sign Up"
4. **Expected**: Success toast appears, redirects to login page

### Test Case 2: Register with Duplicate Email
1. Go to registration page
2. Try to register with an email that already exists
3. **Expected**: Error message "This email is already registered — try another."

### Test Case 3: Login with Invalid Credentials
1. Go to login page
2. Enter incorrect email or password
3. Click "Sign In"
4. **Expected**: Error message appears (either "Email not found" or "Incorrect password")

### Test Case 4: Login with Valid Credentials
1. Use the credentials from Test Case 1
2. Enter email and password
3. Optionally check "Remember me"
4. Click "Sign In"
5. **Expected**: Success toast, redirects to home page showing welcome message

### Test Case 5: Access Home Without Login
1. Clear localStorage and sessionStorage (or use incognito mode)
2. Try to navigate directly to `home.html`
3. **Expected**: Redirects to login page with error message

### Test Case 6: Logout
1. While logged in on home page
2. Click "Logout" button
3. **Expected**: Success toast, redirects to login page, session cleared

### Test Case 7: Remember Me Functionality
1. Login with "Remember me" checked
2. Close browser completely
3. Reopen browser and navigate to `index.html`
4. **Expected**: Automatically logged in and redirected to home

### Test Case 8: Form Validation
1. Try submitting forms with empty fields
2. Try invalid email formats
3. Try weak passwords (less than 8 chars, no letters, no numbers)
4. Try mismatched passwords
5. **Expected**: Inline error messages appear next to each invalid field

### Test Case 9: Responsive Design
1. Test on mobile device (or resize browser to mobile width)
2. Test on tablet size
3. Test on desktop
4. **Expected**: Layout adapts appropriately, forms remain usable

### Test Case 10: Password Visibility Toggle
1. On registration or login page
2. Enter a password
3. Click the eye icon next to password field
4. **Expected**: Password toggles between visible and hidden

## 🎯 Acceptance Criteria Checklist

- ✅ Registration validates all fields and prevents duplicate emails
- ✅ Successful registration redirects to Login automatically
- ✅ Login checks credentials and redirects to Home automatically
- ✅ Home page shows logged-in user's name
- ✅ Home page is not accessible when not logged in (redirects to login)
- ✅ Logout clears session and redirects to Login
- ✅ UI matches modern design standards with responsive layout
- ✅ Code is organized, commented, and includes README

## 🛠️ Technologies Used

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS variables, animations, and responsive design
- **Vanilla JavaScript**: No frameworks or dependencies
- **localStorage**: Client-side data persistence
- **sessionStorage**: Session management

## 📝 Code Comments

The codebase includes comprehensive inline comments explaining:
- Storage management functions
- Validation logic
- Navigation and routing
- Security considerations
- Accessibility features

## 🎨 Theme Customization

The app uses CSS variables for easy theme customization. Edit `css/styles.css` and modify the `:root` variables:

```css
:root {
  --primary-gradient-start: #667eea;
  --primary-gradient-end: #764ba2;
  /* ... more variables ... */
}
```

## 🐛 Troubleshooting

### App doesn't work after opening HTML file
- Ensure all files are in the same directory structure
- Check browser console for JavaScript errors
- Try using a local development server instead of `file://` protocol

### Data persists after clearing browser data
- localStorage and sessionStorage are separate storage mechanisms
- Clear both if you want to completely reset the app

### Redirects not working
- Check browser console for errors
- Ensure JavaScript is enabled in your browser

## 📄 License

This is a demonstration project for educational purposes.

## 👨‍💻 Development Notes

- All passwords are stored in plain text for demonstration purposes only
- No backend server required - everything runs client-side
- Suitable for learning authentication flows and client-side validation
- Not suitable for production use without proper security measures

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**

