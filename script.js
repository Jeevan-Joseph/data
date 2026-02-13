document.addEventListener("DOMContentLoaded", function () {

    /* ================= PASSWORD ================= */

    const password = "7";

    window.checkPassword = function () {
        const input = document.getElementById("passwordInput").value;

        if (input === password) {
            safeNextScreen(2);

            const music = document.getElementById("bgMusic");
            if (music) music.play();

            startTypewriter();
        } else {
            alert("Wrong password 😜");
        }
    };

    /* ================= SAFE SCREEN SWITCH ================= */

    function safeNextScreen(id) {
        document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));

        const next =
            document.getElementById("screen" + id) ||
            document.getElementById(id);

        if (next) next.classList.add("active");
    }


    window.nextScreen = safeNextScreen;

    window.nextScreenLove = function () {
        document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));

        const love = document.getElementById("screenLove");
        if (love) love.classList.add("active");
    };

    /* ================= TYPEWRITER ================= */

    const message =
        "Aiswarya ❤️ These 7 months with you have been magical. You are my peace, my happiness, my forever. I love you always and forever. — Jeevan 💖";

    let i = 0;

    function startTypewriter() {
        const el = document.querySelector(".typewriter");
        if (!el) return;

        el.innerHTML = "";

        const interval = setInterval(() => {
            if (i < message.length) {
                el.innerHTML += message[i];
                i++;
            } else {
                clearInterval(interval);
            }
        }, 50);
    }

    /* ================= MOVING NO BUTTON ================= */

    window.moveButton = function () {
        const btn = document.getElementById("noBtn");
        if (!btn) return;

        btn.style.position = "absolute";
        btn.style.left = Math.random() * window.innerWidth + "px";
        btn.style.top = Math.random() * window.innerHeight + "px";
    };

    window.yesAnswer = function () {

        // Move to final screen
        nextScreen("Final");

        // Play music
        const music = document.getElementById("bgMusic");
        if (music) {
            music.currentTime = 0;
            music.play();
        }

        // Big heart explosion
        for (let i = 0; i < 40; i++) {
            let heart = document.createElement("div");
            heart.innerHTML = "💖";
            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.top = Math.random() * 100 + "vh";
            heart.style.fontSize = Math.random() * 30 + 20 + "px";
            heart.style.animation = "floatUp 5s linear";
            heart.style.zIndex = "5";
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 5000);
        }

        // Screen glow effect
        document.body.style.background =
            "radial-gradient(circle, #ff4e8b 0%, #000000 80%)";
    };


    /* ================= STARS BACKGROUND ================= */

    const canvas = document.getElementById("stars");

    if (canvas) {
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let stars = [];

        for (let s = 0; s < 100; s++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2
            });
        }

        function drawStars() {
            ctx.fillStyle = "#000814";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "white";
            stars.forEach(star => {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            requestAnimationFrame(drawStars);
        }

        drawStars();
    }

    /* ================= FLOATING HEARTS ================= */

    for (let h = 0; h < 20; h++) {
        let heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.fontSize = Math.random() * 15 + 10 + "px";
        heart.style.opacity = "0.6";
        heart.style.animation = "floatUp 15s linear infinite";
        heart.style.zIndex = "1";
        document.body.appendChild(heart);
    }

/* ================= MEMORY SLIDER ================= */

const slider = document.getElementById("slider");
const memories = document.querySelectorAll(".memory");

if (slider && memories.length > 0) {

    let currentIndex = 0;

    function showMemory(index) {
        memories.forEach(m => m.classList.remove("activeMemory"));

        if (!memories[index]) return;

        memories[index].classList.add("activeMemory");

        // Correct scroll calculation
        const memoryHeight = slider.clientHeight;

        slider.scrollTo({
            top: memoryHeight * index,
            behavior: "smooth"
        });

        // Pause all videos first
        memories.forEach(m => {
            const vid = m.querySelector("video");
            if (vid) vid.pause();
        });

        // Play current video
        const video = memories[index].querySelector("video");
        if (video) video.play();
    }

    function autoSlide() {
        currentIndex++;
        if (currentIndex >= memories.length) {
            currentIndex = 0;
        }
        showMemory(currentIndex);
    }

    setInterval(autoSlide, 5000);

    showMemory(0);

    /* DOUBLE TAP HEART BURST */

    memories.forEach(memory => {
        let lastTap = 0;

        memory.addEventListener("click", function (e) {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;

            if (tapLength < 300 && tapLength > 0) {
                createHeart(e, memory);
            }

            lastTap = currentTime;
        });
    });

    function createHeart(e, memory) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.classList.add("heart-burst");

        heart.style.left = e.offsetX + "px";
        heart.style.top = e.offsetY + "px";

        memory.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}
});
