function playSong() {
    const song = document.getElementById("song");
    song.play();
}

function showSurprise() {
    const message = document.getElementById("hiddenMessage");
    message.style.display = "block";
}
/* ============================= */
/* TYPING ANIMATION */
/* ============================= */

const text = " heyy 💖";
let index = 0;

function typingEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typingEffect, 120);
    }
}

window.onload = typingEffect;
/* ============================= */
/* SCROLL ANIMATION */
/* ============================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    const trigger = window.innerHeight / 1.2;

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < trigger) {
            section.classList.add("show");
        }
    });
});
function unlock() {
    const pass = document.getElementById("password").value;
    if (pass === "hername") { // 🔴 CHANGE PASSWORD HERE
        document.getElementById("lockScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        document.getElementById("error").innerText = "Wrong password 💔";
    }
}
setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💞";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}, 800);
function playSong() {
    const song = document.getElementById("song");
    song.volume = 0;
    song.play();

    let vol = 0;
    const fade = setInterval(() => {
        if (vol < 1) {
            vol += 0.05;
            song.volume = vol;
        } else {
            clearInterval(fade);
        }
    }, 200);
}