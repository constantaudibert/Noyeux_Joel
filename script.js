document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submit-btn');
    const passwordInput = document.getElementById('password-input');
    const introSection = document.getElementById('intro-section');
    const celebrationSection = document.getElementById('celebration-section');
    const errorMsg = document.getElementById('error-msg');
    const audio = document.getElementById('hkm-audio');

    // Images
    const mainCar = document.querySelector('.main-car');
    const gmkImg = document.getElementById('gmk-img');

    // Confetti Setup
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    // Check Password
    function checkPassword() {
        const password = passwordInput.value.toLowerCase().trim();
        if (password === 'ducoup') {
            triggerReveal();
        } else {
            showError();
        }
    }

    submitBtn.addEventListener('click', checkPassword);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPassword();
    });

    function showError() {
        errorMsg.textContent = "Ce n'est pas le bon mot de passe !";
        errorMsg.style.opacity = '1';
        setTimeout(() => {
            errorMsg.style.opacity = '0';
        }, 2000);

        // Shake animation
        const giftBox = document.querySelector('.gift-container');
        giftBox.style.transform = "translateX(-10px)";
        setTimeout(() => giftBox.style.transform = "translateX(10px)", 50);
        setTimeout(() => giftBox.style.transform = "translateX(-10px)", 100);
        setTimeout(() => giftBox.style.transform = "translateX(10px)", 150);
        setTimeout(() => giftBox.style.transform = "translateX(0)", 200);
    }

    function triggerReveal() {
        // 1. Hide Intro / Gift
        introSection.classList.add('fade-out');

        // 2. Show Celebration Setup
        setTimeout(() => {
            introSection.style.display = 'none';
            celebrationSection.classList.remove('hidden');
            celebrationSection.style.display = 'flex'; // Restore flex layou

            // Trigger Main Car
            setTimeout(() => {
                mainCar.classList.add('visible');
            }, 100);

            // Trigger GMK Avis and Audio after 2 seconds
            setTimeout(() => {
                // Play Audio here
                audio.play().catch(e => console.log("Audio play failed (user interaction needed?):", e));

                gmkImg.classList.remove('hidden');
                // Force reflow
                void gmkImg.offsetWidth;
                gmkImg.classList.add('visible');
            }, 2000);

        }, 800); // Wait for fade out

        // 3. Confetti
        startConfetti();
    }

    // --- Lightweight Confetti Engine ---
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.size = Math.random() * 10 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = (Math.random() - 0.5) * 2;
            this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 10;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    function startConfetti() {
        for (let i = 0; i < 150; i++) {
            particles.push(new Particle());
        }
        animateConfetti();
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateConfetti);
    }

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});
