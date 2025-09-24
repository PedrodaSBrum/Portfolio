// Modo claro e modo escuro
const button = document.getElementById("toggleButton");
const body = document.body;
const icon = document.getElementById("icon");
const DarkMode = "assets/dark-mode.png";
const LightMode = "assets/sun.png";

// Verifica se já tem preferência salva
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  icon.src = LightMode;
  icon.alt = "Light Mode Icon";
} else {
  icon.src = DarkMode;
  icon.alt = "Dark Mode Icon";
}

button.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    icon.src = LightMode;
    icon.alt = "Light Mode Icon";
    localStorage.setItem("theme", "dark");
  } else {
    icon.src = DarkMode;
    icon.alt = "Dark Mode Icon";
    localStorage.setItem("theme", "light");
  }
});

function mode() {
  document.body.classList.toggle("lightMode");
}
// Texto que aparece digitado
const texts = ["FrontEnd", "BackEnd", "FullStack Developer."];

const typingElement = document.getElementById("typing");
const typingSpeed = 150;
const pauseBetweenTexts = 1000;

let textIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < texts[textIndex].length) {
    typingElement.textContent += texts[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, pauseBetweenTexts);
  }
}

function erase() {
  if (charIndex > 0) {
    typingElement.textContent = texts[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, typingSpeed / 2);
  } else {
    textIndex++;

    if (textIndex >= texts.length) {
      textIndex = 0;
    }

    setTimeout(type, typingSpeed);
  }
}
type();
// Tradução
const toggleBtn = document.getElementById("menu-toggle");
const closeBtn = document.getElementById("close-btn");
const sidebar = document.getElementById("sidebar");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.add("active");
});
closeBtn.addEventListener("click", () => {
  sidebar.classList.remove("active");
});
