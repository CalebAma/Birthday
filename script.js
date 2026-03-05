document.addEventListener('DOMContentLoaded', () => {
    // Initial celebration confetti
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);

    const surpriseBtn = document.getElementById('surprise-btn');
    const messageSection = document.getElementById('message-section');
    const gallerySection = document.getElementById('gallery-section');
    const hero = document.getElementById('hero');

    surpriseBtn.addEventListener('click', () => {
        // Fire confetti from button
        const rect = surpriseBtn.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = (rect.top + rect.height / 2) / window.innerHeight;

        confetti({
            particleCount: 100,
            spread: 70,
            origin: { x, y },
            colors: ['#ff8fa3', '#ffb3c6', '#ffc2d1']
        });

        // Hide button and show message and gallery
        surpriseBtn.style.display = 'none';
        messageSection.classList.remove('hidden');
        gallerySection.classList.remove('hidden');

        // Trigger reflow to restart animation
        void messageSection.offsetWidth;
        void gallerySection.offsetWidth;

        messageSection.classList.add('visible');
        gallerySection.classList.add('visible');
    });

    const flame = document.getElementById('flame');
    const cakeInstruction = document.getElementById('cake-instruction');
    let candleBlown = false;

    // Support both click and touch interactions for the flame
    const blowCandle = () => {
        if (!candleBlown) {
            candleBlown = true;
            flame.classList.add('out');
            cakeInstruction.textContent = 'Yay! Make a wish! 🌟';

            // Grand finale confetti
            setTimeout(() => {
                var end = Date.now() + (5 * 1000);

                var colors = ['#ff8fa3', '#ffb3c6', '#ffc2d1', '#ffffff'];

                (function frame() {
                    confetti({
                        particleCount: 5,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0 },
                        colors: colors
                    });
                    confetti({
                        particleCount: 5,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1 },
                        colors: colors
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                }());
            }, 500);
        }
    };

    flame.addEventListener('click', blowCandle);
    flame.addEventListener('touchstart', blowCandle);
});
