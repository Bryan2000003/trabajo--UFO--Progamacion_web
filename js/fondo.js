/**
 * ================== codigo generado por IA (queria q se viera GOOOOOOD. PSD es el fondo)===============
 */

/* --- fondo.js --- Animación de estrellas para el fondo de pantalla --- */
const canvas = document.getElementById('starsCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const numStars = 140; 
const stars = [];

for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        speedY: Math.random() * 1.2 + 0.3, 
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random(),
        fadeSpeed: Math.random() * 0.02 + 0.01
    });
}

function animateStars() {
    ctx.fillStyle = 'rgba(5, 5, 16, 0.3)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        star.y += star.speedY;
        star.x += star.speedX;

        star.opacity += star.fadeSpeed;
        if (star.opacity <= 0.2 || star.opacity >= 1) {
            star.fadeSpeed = -star.fadeSpeed;
        }

        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
        
        if (star.x > canvas.width) star.x = 0;
        if (star.x < 0) star.x = canvas.width;
    });

    requestAnimationFrame(animateStars);
}

// Iniciar animación automáticamente al cargar el script
animateStars();