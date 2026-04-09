const audio = document.getElementById("audio");

function playMusic() {
    audio.play();
}

function pauseMusic() {
    audio.pause();
}

// ================= SALJU =================
const snowContainer = document.querySelector(".snow-container");

function createSnowflake() {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");

    // posisi horizontal random
    snowflake.style.left = Math.random() * window.innerWidth + "px";

    // ukuran random (depth)
    const size = Math.random() * 8 + 2;
    snowflake.style.width = size + "px";
    snowflake.style.height = size + "px";

    // kecepatan random
    const duration = Math.random() * 6 + 4;
    snowflake.style.animationDuration = duration + "s";

    snowContainer.appendChild(snowflake);

    // hapus setelah selesai
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

// terus menerus
setInterval(createSnowflake, 50);