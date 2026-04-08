const frasesBonitas = [
    "feliz compleaños maii💎", "pasala muy bien en tu dia☀️", "se le quiere muchisimo☁️", 
    "que todos sus sueños se cumplan✨", "nunca se rinda❤️", "TE MERECES LO MEJOR🌹",
    "eres muy importante🌟", "te deseo un dia increible🌙", "que la vida te sonria siempre 🎉", 
    "eres la mejor del mundo🌌", "nunca dejes de sonreir maii😄", "vea siempre shingeki jajaja🕊️",
    "disfruta al maximo maii🥳", "la manquita favorita 🥇", "la mejor☺️", 
    "super hermosa ✨", "que los cumplas feliz✨"
];

const btnSi = document.getElementById('btnSi');
const btnNo = document.getElementById('btnNo');
const contenedorPregunta = document.getElementById('contenedor-pregunta');
const contenedorGalaxia = document.getElementById('contenedor-galaxia');
const musica = document.getElementById('musica-universo');
const listaPalabras = [];

btnNo.addEventListener('mouseover', () => {
    btnNo.style.position = 'absolute';
    btnNo.style.left = Math.random() * 80 + 'vw';
    btnNo.style.top = Math.random() * 80 + 'vh';
});

btnSi.addEventListener('click', () => {
    // Iniciar música
    if(musica) musica.play().catch(e => console.log("Audio bloqueado inicialmente"));

    contenedorPregunta.classList.add('oculto');
    contenedorGalaxia.classList.remove('oculto');
    
    // 1. Estrellas parpadeantes
    const estCont = document.getElementById('estrellas');
    for(let i=0; i<150; i++) {
        const s = document.createElement('div');
        const size = Math.random() * 3 + 'px';
        s.style.position = 'absolute';
        s.style.width = size; s.style.height = size;
        s.style.background = 'white';
        s.style.borderRadius = '50%';
        s.style.left = Math.random() * 100 + 'vw';
        s.style.top = Math.random() * 100 + 'vh';
        s.style.opacity = Math.random();
        s.animate([{ opacity: 0.3 }, { opacity: 1 }, { opacity: 0.3 }], {
            duration: 2000 + Math.random() * 3000,
            iterations: Infinity
        });
        estCont.appendChild(s);
    }

    // 2. Crear frases con aparición suave (Corregido: frasesBonitas)
    frasesBonitas.forEach((texto, index) => {
        setTimeout(() => {
            const el = document.createElement('div');
            el.className = 'palabra-flotante';
            el.innerText = texto;
            el.style.opacity = "0";

            const d = {
                x: Math.random() * (window.innerWidth - 200),
                y: Math.random() * (window.innerHeight - 100),
                vx: (Math.random() - 0.5) * 1.2,
                vy: (Math.random() - 0.5) * 1.2,
                presionado: false
            };
            el.datos = d;

            const start = () => { d.presionado = true; el.style.zIndex = 2000; };
            const end = () => { d.presionado = false; el.style.zIndex = 1100; };
            const move = (e) => {
                if(!d.presionado) return;
                const pos = e.touches ? e.touches[0] : e;
                d.x = pos.clientX - (el.offsetWidth / 2);
                d.y = pos.clientY - (el.offsetHeight / 2);
            };

            el.addEventListener('mousedown', start);
            window.addEventListener('mouseup', end);
            window.addEventListener('mousemove', move);
            el.addEventListener('touchstart', start);
            window.addEventListener('touchend', end);
            window.addEventListener('touchmove', move);

            contenedorGalaxia.appendChild(el);
            listaPalabras.push(el);
            setTimeout(() => el.style.opacity = "1", 50);
        }, index * 200);
    });

    animar();
});

function animar() {
    listaPalabras.forEach(el => {
        const d = el.datos;
        if (!d.presionado) {
            d.x += d.vx;
            d.y += d.vy;
            if (d.x < 0 || d.x > window.innerWidth - el.clientWidth) d.vx *= -1;
            if (d.y < 0 || d.y > window.innerHeight - el.clientHeight) d.vy *= -1;
        }
        el.style.transform = `translate(${d.x}px, ${d.y}px)`;
    });
    requestAnimationFrame(animar);
}