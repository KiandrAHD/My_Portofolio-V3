// Cursor Glow
const glow = document.getElementById("cursorGlow");
document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});

// Settings Panel Toggle
const gearBtn = document.getElementById("gearBtn");
const settingsPanel = document.getElementById("settingsPanel");
gearBtn.addEventListener("click", () => {
    settingsPanel.classList.toggle("active");
});

// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });
});

// Toggle Theme & Neon
const themeToggle = document.getElementById("themeToggle");
const neonToggle = document.getElementById("neonToggle");

themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
        document.body.classList.add("light");
        neonToggle.checked = false;
        document.body.classList.remove("neon-on");
    } else {
        document.body.classList.remove("light");
    }
});

neonToggle.addEventListener("change", () => {
    if (neonToggle.checked) {
        document.body.classList.add("neon-on");
        themeToggle.checked = false;
        document.body.classList.remove("light");
    } else {
        document.body.classList.remove("neon-on");
    }
});

// Skill Animation
const progressBars = document.querySelectorAll(".progress-fill");
function animateSkills() {
    progressBars.forEach(bar => {
        const value = bar.getAttribute("data-progress");
        bar.style.width = value + "%";
    });
}
window.addEventListener("load", animateSkills);