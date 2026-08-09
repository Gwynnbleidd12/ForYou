// Sorular ve Olumsuz Butona Basıldığında Çıkacak Mesajlar
const questions = [
    {
        text: "Bugün günlerden ne, biliyor musun? 🤔",
        yesBtn: "Evet, Biliyorum!",
        noBtn: "Hiiç Haberim Yok 👀",
        warnings: [
            "Emin misin? Bence çok iyi biliyorsun... 🤨",
            "Hala hatırlamadın mı yani? Tekrar düşün! 🙈",
            "Son kararın mı? Kaçışın yok, 'Evet'e basacaksın! 😄"
        ]
    },
    {
        text: "Peki dünyadaki en özel insanın doğum günü olduğunu? 🥺✨",
        yesBtn: "Tabii ki Biliyorum! 💖",
        noBtn: "Aaa Gerçekten mi?",
        warnings: [
            "Emin misin? Bence dünyadaki en özel insan sensin! ❤️",
            "Cidden bilmiyor gibi mi yapacaksın? 🥺",
            "Pek inandırıcı gelmedi, hadi 'Tabii ki Biliyorum'a bas! ✨"
        ]
    },
    {
        text: "Peki seni gerçekten çok sevdiğimi biliyor musun? 🥺👉👈",
        yesBtn: "Biliyorum, ben de seni çok seviyorum! ❤️",
        noBtn: "Bilmem ki... 🫣",
        warnings: [
            "Nasıl bilmezsin ya? Çok ama çok seviyorum! 🥺",
            "Tekrar düşün bak, kalbim kırılır... 💔",
            "Bence gayet iyi biliyorsun, uzatma da 'Biliyorum'a bas! 🥰"
        ]
    },
    {
        text: "Would you join me in death? 🌹🖤",
        yesBtn: "Yes, always! 🖤",
        noBtn: "No way... ☠️",
        warnings: [
            "There is no escape... 🗡️",
            "Are you sure? Choose wisely... 🖤",
            "You have no choice, say YES! 🌹"
        ]
    }
];

let currentQuestion = 0;
let warningIndex = 0;

// Doğru veya Yanlış Cevap Mantığı
function handleAnswer(isYes) {
    const currentQ = questions[currentQuestion];

    if (isYes) {
        currentQuestion++;
        warningIndex = 0;

        if (currentQuestion < questions.length) {
            const nextQ = questions[currentQuestion];
            document.getElementById("question-text").innerText = nextQ.text;
            document.getElementById("btn-yes").innerText = nextQ.yesBtn;
            document.getElementById("btn-no").innerText = nextQ.noBtn;
        } else {
            startSurprise();
        }
    } else {
        if (warningIndex < currentQ.warnings.length) {
            document.getElementById("question-text").innerText = currentQ.warnings[warningIndex];
            warningIndex++;
        } else {
            document.getElementById("question-text").innerText = "Diğer butona basmaktan başka çaren yok! 😉❤️";
        }
    }
}

// Sürprizi Başlatma
function startSurprise() {
    document.getElementById("intro-section").classList.add("hidden");
    document.getElementById("celebration-section").classList.remove("hidden");

    const music = document.getElementById("bg-music");
    if (music) {
        music.play().catch(e => console.log("Müzik çalma izni bekleniyor:", e));
    }

    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ff416c', '#ff4b2b', '#ffffff', '#8b0000']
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
    if (!container) return;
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

// Video Başlatıldığında Arka Plan Müziğini Durdurma
document.addEventListener("DOMContentLoaded", () => {
    const video = document.querySelector("#final-section video");
    const bgMusic = document.getElementById("bg-music");

    if (video && bgMusic) {
        video.addEventListener("play", () => {
            bgMusic.pause();
        });

        video.addEventListener("pause", () => {
            bgMusic.play().catch(e => console.log("Müzik tekrar başlatılamadı:", e));
        });
    }

    // Kullanıcının ekrandaki ilk etkileşiminde müziği başlatır
    function startMusicOnFirstClick() {
        const music = document.getElementById("bg-music");
        if (music) {
            music.play().then(() => {
                // Müzik başladıktan sonra dinleyiciyi kaldır
                document.removeEventListener("click", startMusicOnFirstClick);
                document.removeEventListener("touchstart", startMusicOnFirstClick);
            }).catch(e => console.log("Otomatik çalma engellendi:", e));
        }
    }

    document.addEventListener("click", startMusicOnFirstClick);
    document.addEventListener("touchstart", startMusicOnFirstClick);
});
