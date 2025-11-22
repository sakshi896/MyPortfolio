const canvas = document.getElementById('binaryCanvas');
const ctx = canvas.getContext('2d');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const binaryChars = "01";
const fontSize = 16;
const columns = Math.floor(canvas.width / fontSize);
const drops = Array(columns).fill(0);

function draw() {
    ctx.fillStyle = "rgba(15,23,42,0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(0,245,212,0.25)";
    ctx.font = fontSize + "px monospace";

    for(let i=0;i<drops.length;i++){
        const char = binaryChars[Math.floor(Math.random()*binaryChars.length)];
        ctx.fillText(char,i*fontSize,drops[i]*fontSize);
        if(drops[i]*fontSize > canvas.height && Math.random()>0.975) drops[i]=0;
        drops[i]++;
    }
}

setInterval(draw,50);
