const emailInput = document.getElementById('email');
        const subscribeBtn = document.getElementById('subscribeBtn');
        const errorMessage = document.getElementById('errorMessage');
        const signupForm = document.getElementById('signupForm');
        const finalScreen = document.getElementById('finalScreen');
        const userEmailSpan = document.getElementById('userEmail');
        const thanksBtn = document.getElementById('thanksBtn');
        const emailForm = document.getElementById('emailForm');

        // Email validation
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Real-time validation
        emailInput.addEventListener('input', () => {
            const email = emailInput.value.trim();
            
            if (email === '') {
                emailInput.classList.remove('error');
                errorMessage.classList.remove('show');
                subscribeBtn.classList.remove('moved-down');
                signupForm.classList.remove('expanded');
            } else if (!isValidEmail(email)) {
                emailInput.classList.add('error');
                errorMessage.classList.add('show');
                subscribeBtn.classList.add('moved-down');
                signupForm.classList.add('expanded');
            } else {
                emailInput.classList.remove('error');
                errorMessage.classList.remove('show');
                subscribeBtn.classList.remove('moved-down');
                signupForm.classList.remove('expanded');
            }
        });

        // Handle form submission
        emailForm.addEventListener('submit', (e) => {
            e.preventDefault();
        });

        subscribeBtn.addEventListener('click', () => {
            const email = emailInput.value.trim();
            
            if (!email) {
                emailInput.classList.add('error');
                errorMessage.classList.add('show');
                return;
            }
            
            if (!isValidEmail(email)) {
                emailInput.classList.add('error');
                errorMessage.classList.add('show');
                return;
            }

            // Successful subscription - show transition
            console.log('Subscribed:', email);
            
            // Fade out signup form
            signupForm.classList.add('fade-out');
            
            // After animation, hide signup and show final screen
            setTimeout(() => {
                signupForm.style.display = 'none';
                userEmailSpan.textContent = email;
                finalScreen.classList.add('show');
            }, 500);
        });

        // Thanks button - reload page
        thanksBtn.addEventListener('click', () => {
            location.reload();
        });