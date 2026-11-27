
const starLayers = document.querySelectorAll(".stars");

starLayers.forEach((layer) => {
    for (let i = 0; i < 120; i++) {
        const star = document.createElement("span");

        star.classList.add("star");

        // Tamanho aleatório
        const size = Math.random() * 2.5 + 0.5;

        // Posição aleatória
        const x = Math.random() * 100;
        const y = Math.random() * 100;

        // Tempo de animação aleatório
        const duration = Math.random() * 4 + 2;
        const delay = Math.random() * 5;

        // Intensidade do brilho
        const opacity = Math.random() * 0.7 + 0.3;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${x}%`;
        star.style.top = `${y}%`;

        star.style.setProperty("--duration", `${duration}s`);
        star.style.setProperty("--delay", `${delay}s`);
        star.style.setProperty("--opacity", opacity);

        // Algumas estrelas terão brilho extra
        if (Math.random() > 0.88) {
            star.classList.add("glow");
        }

        layer.appendChild(star);
    }
});

// TRANSIÇÃO ENTRE AS TELAS

const startButton = document.getElementById("start-button");
const intro = document.getElementById("intro");
const universe = document.getElementById("universe");

startButton.addEventListener("click", () => {
    intro.classList.add("fade-out");

    setTimeout(() => {
        intro.classList.add("hidden");
        intro.classList.remove("fade-out");

        universe.classList.remove("hidden");
        universe.classList.add("fade-in");
    }, 800);

    setTimeout(() => {
        universe.classList.remove("fade-in");
    }, 1600);
});
// TRANSIÇÃO PARA AS LEMBRANÇAS
const exploreButton = document.getElementById("explore-button");
const memories = document.getElementById("memories");
const sunflower = document.getElementById("sunflower");
// PARTICULAS DOURADAS
const goldenParticles = document.querySelector(".golden-particles");

for (let i = 0; i < 25; i++) {
    const particle = document.createElement("span");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (5 + Math.random() * 6) + "s";
    particle.style.animationDelay = Math.random() * 7 + "s";

    const size = 2 + Math.random() * 3;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    goldenParticles.appendChild(particle);
}

exploreButton.addEventListener("click", () => {
    universe.classList.add("fade-out");

    setTimeout(() => {
        universe.classList.add("hidden");
        universe.classList.remove("fade-out");

        memories.classList.remove("hidden");
        memories.classList.add("fade-in");
    }, 800);

    setTimeout(() => {
        memories.classList.remove("fade-in");
    }, 1600);
});
// PARTICULAS DA SEGUNDA TELA
const universeParticles = document.querySelector(".universe-particles");

for (let i = 0; i < 25; i++) {
    const particle = document.createElement("span");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (5 + Math.random() * 6) + "s";
    particle.style.animationDelay = Math.random() * 7 + "s";

    const size = 2 + Math.random() * 3;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    universeParticles.appendChild(particle);
}
// ESTRELAS DAS LEMBRANÇAS
const memoryOne = document.getElementById("memory-one");
const memoryTwo = document.getElementById("memory-two");
const memoryThree = document.querySelector(".star-three");
const memoryFour = document.getElementById("memory-four");
const memoryFive = document.getElementById("memory-five");

const memoryModal = document.getElementById("memory-modal");
const memoryTitle = document.getElementById("memory-title");
const memoryText = document.getElementById("memory-text");
const memoryImage = document.getElementById("memory-image");
const closeMemory = document.getElementById("close-memory");
console.log("memoryOne:", memoryOne);
console.log("memoryTwo:", memoryTwo);
console.log("memoryModal:", memoryModal);
console.log("memoryTitle:", memoryTitle);
console.log("memoryText:", memoryText);
console.log("memoryImage:", memoryImage);
console.log("closeMemory:", closeMemory);

// PRIMEIRA ESTRELA
memoryOne.addEventListener("click", () => {
    memoryTitle.textContent = "O Grande Dia";
    memoryText.textContent = "Você foi a resposta mais linda de Deus pras minhas orações.";
    memoryImage.src = "imagens/momento1.jpeg";

    memoryModal.classList.remove("hidden");
});

// SEGUNDA ESTRELA
memoryTwo.addEventListener("click", () => {
    memoryTitle.textContent = "Foto Bonita é raro";
    memoryText.textContent = "Dois Malucos #casal22docentro rs.";
    memoryImage.src = "imagens/momento2.jpeg";

    memoryModal.classList.remove("hidden");
});
// TERCEIRA ESTRELA
memoryThree.addEventListener("click", () => {
    memoryTitle.textContent = "Amo voce Jeannie";
    memoryText.textContent = "Pode parecer cliche, mas eu quero q seja a gente pra sempre .";
    memoryImage.src = "imagens/momento3.jpeg";
    memoryModal.classList.remove("hidden");
});
// QUARTA ESTRELA
memoryFour.addEventListener("click", () => {
    memoryTitle.textContent = "MIDIAAAA";
    memoryText.textContent = "Amo voce de todo meu coraçao, prometo sempre melhorar por nós.";
    memoryImage.src = "imagens/momento4.jpeg";
    memoryModal.classList.remove("hidden");
});
// QUINTA ESTRELA
memoryFive.addEventListener("click", () => {
    memoryTitle.textContent = "Até criança é 2 maluco";
    memoryText.textContent = "Uma pena eu ter achado voce tarde, mas eu prometo nunca soltar voce, espero nunca magoar voce, VOCE É A BENÇAO QUE DEUS ME DEU.";
    memoryImage.src = "imagens/momento5.jpeg";
    memoryModal.classList.remove("hidden");
});
/// FECHAR JANELA
closeMemory.addEventListener("click", () => {
    memoryModal.classList.add("hidden");

    if (memoryTitle.textContent === "Até criança é 2 maluco") {
        setTimeout(() => {
            showFinalScreen();
        }, 500);
    }
});
// FINAL DO UNIVERSO
function showFinalScreen() {
    memories.classList.add("fade-out");

    setTimeout(() => {
        memories.classList.add("hidden");
        memories.classList.remove("fade-out");
        sunflower.classList.remove("hidden");
        const finalContent = document.querySelector(".final-animate");

finalContent.classList.remove("show");

void finalContent.offsetWidth;

finalContent.classList.add("show");

        const photo = document.querySelector(".sunflower-image");
        const message = document.querySelector(".sunflower-message");

        photo.style.animation = "none";
        message.style.animation = "none";

        void photo.offsetWidth;

        photo.style.animation = "";
        message.style.animation = "";
    }, 800);
}