const btn = document.getElementById('decrypt-btn');
const scene = document.getElementById('scene');
const beep = document.getElementById('beep-sound');

// Функция для проигрывания короткого звука
function playBeep() {
    // Сбрасываем звук в начало, чтобы можно было играть его часто
    beep.currentTime = 0; 
    beep.play().catch(() => {}); // Игнорим ошибки, если браузер блокирует
}

btn.addEventListener('click', () => {
    btn.style.display = 'none';
    document.getElementById('status-line').innerText = "[status] Accessing encrypted core...";

    const total = 200; // Сколько фраз вылетит

    for (let i = 0; i < total; i++) {
        setTimeout(() => {
            createParticle();
            // Играем звук на каждом 5-м или 10-м элементе, 
            // чтобы не оглушить пользователя (звуковая каша)
            if (i % 5 === 0) playBeep(); 
        }, i * 20); // Интервал появления
    }
});

function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.innerText = 'I love you';

    // Математика сердца
    const t = Math.random() * 2 * Math.PI;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

    const size = 15; // Множитель размера
    p.style.setProperty('--x', `${x * size}px`);
    p.style.setProperty('--y', `${y * size}px`);

    p.style.animation = `flyOut 2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards`;

    scene.appendChild(p);
}