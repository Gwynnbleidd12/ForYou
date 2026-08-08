// Sorular
const questions = [
    {
        text: "Bugün günlerden ne, biliyor musun? 🤔",
        yesBtn: "Evet, Biliyorum!",
        noBtn: "Hiiç Haberim Yok 👀"
    },
    {
        text: "Peki dünyadaki en özel insanın doğum günü olduğunu? 🥺✨",
        yesBtn: "Tabii ki Biliyorum! 💖",
        noBtn: "Aaa Gerçekten mi?"
    },
    {
        text: "Sana özel hazırladığım bu sürprize hazır mısın? 🚀🎸",
        yesBtn: "Çok Hazırım! 😍",
        noBtn: "Bilemedim ki... 🙈"
    }
];

let currentQuestion = 0;

// Soru Geçişleri
function handleAnswer(isYes) {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        const q = questions[currentQuestion];
        document.getElementById("question-text").innerText = q.text;
        document.getElementById("btn-yes").innerText = q.yesBtn;
        document.getElementById("btn-no").innerText = q.noBtn;
    } else {
        startSurprise();
    }
}

// Sürprizi Başlatma
function startSurprise() {
    document.getElementById("intro-section").classList.add("hidden");
    document.getElementById("celebration-section").classList.remove("hidden");

    // Müzik Başlat
    const music = document.getElementById("bg-music");
    if (music) {
        music.play().catch(e => console.log("Müzik çalma izni bekleniyor:", e));
    }

    // Kalp Konfetileri
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff416c', '#ff4b2b', '#ffffff']
    });
}

// Son Sürpriz (Video Gösterimi)
function showFinalSurprise() {
    document.getElementById("final-section").classList.remove("hidden");
    document.getElementById("final-section").scrollIntoView({ behavior: 'smooth' });
}

// Arka Plan Kalp Üretici
function createFloatingHearts() {
    const container = document.getElementById("hearts-bg");
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("div");
        heart.className = "floating-heart";
        heart.innerText = "❤️";
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        heart.style.fontSize = `${Math.random() * 15 + 15}px`;
        container.appendChild(heart);
    }
}

createFloatingHearts();