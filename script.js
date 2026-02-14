// --- CONFIGURATION ---
const SECRET_CODE = "Emery&Izzy"; 

// Chaque ligne a maintenant son texte et sa durée personnalisée (en ms)
const POEM_DATA = [
    { text: "Mon amour,", duration: 2000 },
    { text: "Depuis que tu es entré dans ma vie,", duration: 2500 },
    { text: "Chaque jour est une aventure,", duration: 2600 },
    { text: "L'espoir d'être aimé à nouveau refait surface,", duration: 3000 },
    { text: "Ton sourire est mon soleil,", duration: 2100 },
    { text: "Ta voix est ma mélodie préférée,", duration: 2300 },
    { text: "Une journée sans toi est pire que les quatres (4) saisons,", duration: 3600 },
    { text: "Enfin je peux dire que j'ai trouvé l'amour vrai ,", duration: 3000 },
    { text: "L'amour pur et sincère,", duration: 2500 },
    { text: "Je voulais te dire à quel point je t'aime,", duration: 2800 },
    { text: "Je crois en toi,", duration: 2000 },
    { text: "Merci d'être toi,", duration: 2100 },
    { text: "Merci de faire de moi une femme comblée et heureuse,", duration: 4300 },
    { text: "Ta future femme Izzy. ❤️", duration: 4000 }
];

// ÉLÉMENTS DOM
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');
const page4 = document.getElementById('page4');
const page5 = document.getElementById('page5');

// Audio
const audioPoem = document.getElementById('audioPoem');
const audioFinal = document.getElementById('audioFinal');

// --- PAGE 1 ---
const introText = document.getElementById('introText');
const btnNext1 = document.getElementById('btnNext1');

introText.addEventListener('animationend', () => {
    btnNext1.classList.remove('hidden');
    btnNext1.classList.add('visible-btn');
});

btnNext1.addEventListener('click', () => {
    switchPage(page1, page2);
    const video = document.getElementById('mainVideo');
    video.play(); 
});

// --- PAGE 2 ---
const video = document.getElementById('mainVideo');
const videoWrapper = document.getElementById('videoWrapper');
const btnSecret = document.getElementById('btnSecret');

video.addEventListener('ended', () => {
    videoWrapper.classList.add('hidden'); // La vidéo disparaît
    btnSecret.classList.remove('hidden');
    btnSecret.classList.add('visible-btn');
});

btnSecret.addEventListener('click', () => {
    switchPage(page2, page3);
});

// --- PAGE 3 ---
const btnUnlock = document.getElementById('btnUnlock');
const secretInput = document.getElementById('secretInput');
const errorMsg = document.getElementById('errorMsg');

btnUnlock.addEventListener('click', checkCode);
secretInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkCode();
});

function checkCode() {
    if (secretInput.value.trim() === SECRET_CODE) {
        switchPage(page3, page4);
        setTimeout(startPoemAnimation, 1200);
    } else {
        errorMsg.classList.remove('hidden');
        secretInput.style.borderColor = "red";
        secretInput.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ], { duration: 300 });
    }
}

// --- PAGE 4 (Karaoke avec vitesses variables) ---
const poemContainer = document.getElementById('poemContainer');
const btnFinal = document.getElementById('btnFinal');

function startPoemAnimation() {
    poemContainer.innerHTML = ''; 
    audioPoem.play().catch(e => console.log("Audio bloqué"));

    // Création des lignes à partir des données
    POEM_DATA.forEach((item) => {
        const p = document.createElement('div');
        p.classList.add('poem-line');
        p.textContent = item.text;
        poemContainer.appendChild(p);
    });

    const lines = document.querySelectorAll('.poem-line');
    let currentIndex = 0;
    
    function updateKaraoke() {
        if (currentIndex < lines.length) {
            lines.forEach(l => l.classList.remove('active-line'));
            const activeLine = lines[currentIndex];
            activeLine.classList.add('active-line');
            
            // Centrage
            const lineHeight = activeLine.offsetHeight;
            const offset = -(currentIndex * lineHeight + (lineHeight / 2));
            poemContainer.style.transform = `translateY(${offset}px)`;
            
            // On récupère la durée spécifique de cette ligne dans POEM_DATA
            const currentDuration = POEM_DATA[currentIndex].duration;
            
            currentIndex++;
            
            // On utilise la durée spécifique au lieu d'un nombre fixe
            setTimeout(updateKaraoke, currentDuration); 
        } else {
            btnFinal.classList.remove('hidden');
            btnFinal.classList.add('visible-btn');
        }
    }
    setTimeout(updateKaraoke, 500);
}

btnFinal.addEventListener('click', () => {
    audioPoem.pause();
    switchPage(page4, page5);
    startMatrixRain();
});

// --- PAGE 5 ---
function startMatrixRain() {
    audioFinal.play().catch(e => console.log("Audio bloqué"));

    const container = document.getElementById('finalTextContainer');
    const emojis = ["❤️", "💖", "😍", "🥰", "💕", "Izzy & Emery"];
    
    setInterval(() => {
        const el = document.createElement('div');
        el.classList.add('falling-text');
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = (Math.random() * 3 + 2) + 's'; 
        el.style.fontSize = (Math.random() * 20 + 20) + 'px';
        
        if (Math.random() > 0.5) {
            el.textContent = "Izzy & Emery";
            el.style.color = "#ffb703"; 
        } else {
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        }

        container.appendChild(el);

        setTimeout(() => {
            el.remove();
        }, 5000);
    }, 200);
}

// --- UTILITAIRE ---
function switchPage(from, to) {
    from.classList.remove('active-section');
    from.classList.add('hidden-section');
    
    setTimeout(() => {
        from.style.display = 'none';
        to.style.display = 'flex'; 
        to.classList.remove('hidden-section');
        to.classList.add('active-section');
    }, 1000);
}