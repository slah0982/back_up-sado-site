function myRequest(data, url, method) {
    return new Promise((resolve, reject) => {
        fetch(url, {
            method: method,
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json'
            }
        }).then((res) => {
            return res.json()
        })
        .then(res => resolve(res))
        .catch(err => {
            reject(err)
        })
    })
}

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Password toggle functionality (for new design)
    const passwordInput = document.getElementById('password');
    const passwordIcon = document.getElementById('passwordIcon');
    
    // This is defined in login.ejs inline, but we keep it here as backup
    if (!window.togglePassword && passwordInput && passwordIcon) {
        window.togglePassword = function() {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                passwordIcon.classList.remove('fa-eye');
                passwordIcon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                passwordIcon.classList.remove('fa-eye-slash');
                passwordIcon.classList.add('fa-eye');
            }
        }
    }

    // Get form elements
    const loginForm = document.querySelector('.login-form');
    const usernameInput = document.querySelector('input[name="username"]');
    const passwordInputField = document.querySelector('input[name="password"]');
    const submitBtn = document.querySelector('button[type="submit"]');
    const formGroups = document.querySelectorAll('.form-group');
    const errorMessages = document.querySelectorAll('.error-message');

    // Check if elements exist (compatibility with both old and new design)
    if (!loginForm) {
        console.error('Login form not found');
        return;
    }

    // Handle form submission
    if (loginForm && submitBtn) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const data = {
                username: usernameInput ? usernameInput.value : '',
                password: passwordInputField ? passwordInputField.value : ''
            }

            // Clear previous errors
            formGroups.forEach(group => group.classList.remove('error'));
            errorMessages.forEach(msg => msg.style.display = 'none');

            // Validate inputs
            if (!data.username || !data.password) {
                if (!data.username && usernameInput) {
                    usernameInput.closest('.form-group').classList.add('error');
                    const errMsg = usernameInput.closest('.form-group').querySelector('.error-message');
                    if (errMsg) errMsg.style.display = 'block';
                }
                if (!data.password && passwordInputField) {
                    passwordInputField.closest('.form-group').classList.add('error');
                    const errMsg = passwordInputField.closest('.form-group').querySelector('.error-message');
                    if (errMsg) errMsg.style.display = 'block';
                }
                return;
            }

            // Disable submit button during request
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>جاري التحميل...</span><i class="fa-solid fa-spinner fa-spin"></i>';
            }

            try {
                const res = await myRequest(data, '/admin/login', 'POST');
                
                if (res === 0) {
                    // Username error
                    if (usernameInput) {
                        const usernameGroup = usernameInput.closest('.form-group');
                        usernameGroup.classList.add('error');
                        const errMsg = usernameGroup.querySelector('.error-message');
                        if (errMsg) {
                            errMsg.textContent = 'اسم المستخدم غير صحيح';
                            errMsg.style.display = 'block';
                        }
                        usernameInput.style.borderColor = '#f56565';
                    }
                } else if (res === 1) {
                    // Password error
                    if (passwordInputField) {
                        const passwordGroup = passwordInputField.closest('.form-group');
                        passwordGroup.classList.add('error');
                        const errMsg = passwordGroup.querySelector('.error-message');
                        if (errMsg) {
                            errMsg.textContent = 'كلمة المرور غير صحيحة';
                            errMsg.style.display = 'block';
                        }
                        passwordInputField.style.borderColor = '#f56565';
                    }
                } else {
                    // Success - reload page
                    window.location.reload();
                }
            } catch (err) {
                console.error('Login error:', err);
                alert('حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى.');
            } finally {
                // Re-enable submit button
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>تسجيل الدخول</span><i class="fa-solid fa-arrow-left"></i>';
                }
            }
        });
    }

    // Clear errors on input
    if (usernameInput) {
        usernameInput.addEventListener('input', function() {
            const group = this.closest('.form-group');
            if (group) {
                group.classList.remove('error');
                const errMsg = group.querySelector('.error-message');
                if (errMsg) errMsg.style.display = 'none';
                this.style.borderColor = '';
            }
        });
    }

    if (passwordInputField) {
        passwordInputField.addEventListener('input', function() {
            const group = this.closest('.form-group');
            if (group) {
                group.classList.remove('error');
                const errMsg = group.querySelector('.error-message');
                if (errMsg) errMsg.style.display = 'none';
                this.style.borderColor = '';
            }
        });
    }
});