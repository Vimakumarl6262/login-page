document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const emailInput = document.getElementById('email');

    // 1. Password Visibility Toggle
    togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle Icon
        const icon = togglePassword.querySelector('i');
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
    });

    // 2. Real-time Email Validation (RegEx)
    emailInput.addEventListener('input', (e) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const errorSpan = e.target.parentElement.querySelector('.error-msg');
        
        if (!emailRegex.test(e.target.value) && e.target.value !== "") {
            errorSpan.classList.remove('hidden');
        } else {
            errorSpan.classList.add('hidden');
        }
    });

    // 3. Form Submission Handling
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        
        // Advanced: UI Loading State
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch animate-spin mr-2"></i> Authenticating...`;

        // Simulate API Call
        setTimeout(() => {
            console.log('Login attempt with:', {
                email: emailInput.value,
                password: passwordInput.value
            });
            
            // Revert State
            submitBtn.disabled = false;
            submitBtn.innerText = originalText;
            alert('Login Successful! (Simulation)');
        }, 2000);
    });
});