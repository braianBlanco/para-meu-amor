const canvas = document.getElementById('heart');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const particles = [];

// --- SUA PLAYLIST REAL (UNIDA AO CÓDIGO) ---
const musicas = ["y-te-vi.mp3","michael.mp3", "anavitoria.mp3"];
let musicaAtual = 0;
const player = document.getElementById("bg-music");
const source = document.getElementById("music-source");

class Particle {
    constructor(isSmall = false, centerX = null, centerY = null) {
        this.isSmall = isSmall;
        this.centerX = centerX || canvas.width / 2;
        this.centerY = centerY || canvas.height / 2;
        this.reset();
    }
    reset() {
        this.t = Math.random() * Math.PI * 2;
        this.r = Math.random() * 1.5 + 0.5;
        this.x = 16 * Math.pow(Math.sin(this.t), 3);
        this.y = -(13 * Math.cos(this.t) - 5 * Math.cos(2 * this.t) - 2 * Math.cos(3 * this.t) - Math.cos(4 * this.t));
        this.scale = this.isSmall ? (Math.random() * 5 + 7) : (Math.random() * 16 + 22);
        this.opacity = Math.random();
        this.blinkSpeed = 0.01 + Math.random() * 0.02;
    }
    draw() {
        ctx.fillStyle = `rgba(255, ${this.isSmall ? 182 : 64}, ${this.isSmall ? 193 : 129}, ${this.opacity})`;
        ctx.shadowBlur = this.isSmall ? 5 : 15;
        ctx.shadowColor = "#ff2871";
        ctx.beginPath();
        ctx.arc(this.centerX + this.x * this.scale, this.centerY + this.y * this.scale, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
    update() {
        this.opacity += this.blinkSpeed;
        if (this.opacity > 1 || this.opacity < 0) this.blinkSpeed *= -1;
        if (!this.isSmall) this.scale += Math.sin(Date.now() * 0.002) * 0.03;
    }
}

// 1. Coração Central (1100 partículas)
for (let i = 0; i < 1100; i++) particles.push(new Particle());

// 2. Os 4 Corações das Pontas (DE VOLTA)
const padding = 120;
const corners = [
    {x: padding, y: padding}, 
    {x: canvas.width - padding, y: padding}, 
    {x: padding, y: canvas.height - padding}, 
    {x: canvas.width - padding, y: canvas.height - padding}
];
corners.forEach(pos => {
    for (let i = 0; i < 150; i++) particles.push(new Particle(true, pos.x, pos.y));
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();

// --- LÓGICA DA MÚSICA ---
function toggleMusic() {
    const icon = document.getElementById("music-icon");
    if (player.paused) { player.play(); icon.innerHTML = "❤️"; }
    else { player.pause(); icon.innerHTML = "🎵"; }
}

player.onended = function() {
    musicaAtual = (musicaAtual + 1) % musicas.length;
    source.src = musicas[musicaAtual];
    player.load(); player.play();
};

// --- CONTADOR (27/09/2024) ---
const dataInicio = new Date("2024-09-27T00:00:00");
function atualizarContador() {
    const diff = new Date() - dataInicio;
    const dias = Math.floor(diff / 86400000);
    const horas = Math.floor((diff / 3600000) % 24);
    const minutos = Math.floor((diff / 60000) % 60);
    const segundos = Math.floor((diff / 1000) % 60);
    document.getElementById("timer").innerHTML = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}
setInterval(atualizarContador, 1000);

// --- BALÕES E RASTRO DO MOUSE (FLORES) ---
const msgs = ["Cariño mío 😻", "¡Te amo! 💖", "Mi vida ✨", "Mi Reina 👑", "Para siempre 💞", "Te amo! 🌷"];
setInterval(() => {
    const balao = document.createElement('div');
    balao.classList.add('mensagem-balao');
    balao.textContent = msgs[Math.floor(Math.random() * msgs.length)];
    balao.style.left = `${Math.random() * 80 + 10}%`;
    document.querySelector('.fundo-amor').appendChild(balao);
    setTimeout(() => balao.remove(), 10000);
}, 1200);

window.addEventListener('mousemove', (e) => {
    const span = document.createElement('span');
    span.innerHTML = "🌸";
    span.style.cssText = `position:fixed; left:${e.clientX}px; top:${e.clientY}px; pointer-events:none; z-index:1000; transition:all 0.8s;`;
    document.body.appendChild(span);
    setTimeout(() => { span.style.transform = "translateY(-50px)"; span.style.opacity = "0"; }, 10);
    setTimeout(() => span.remove(), 800);
});