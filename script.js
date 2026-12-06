
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const isLightTheme = savedTheme === "light";

if (isLightTheme) {
    document.documentElement.dataset.theme = "light";
}

themeToggle.setAttribute("aria-label", `Switch to ${isLightTheme ? "dark" : "light"} theme`);
themeToggle.innerHTML = `<i class="bx bx-${isLightTheme ? "moon" : "sun"}" aria-hidden="true"></i>`;

themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
    themeToggle.innerHTML = `<i class="bx bx-${isLight ? "moon" : "sun"}" aria-hidden="true"></i>`;
});

const menuToggle = document.querySelector("#menu-toggle");

document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.checked = false;
    });
});



const words = [
    "Full Stack Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Software Engineer"
];

const typingText = document.querySelector(".sub-role");

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;
let erasingDelay = 100;
let nextWordDelay = 1000;

const type = () =>{
    const currentWord = words[wordIndex];

    if(!isDeleting){
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if(charIndex === currentWord.length){
            isDeleting = true;
            setTimeout(type, nextWordDelay);
        }else{
            setTimeout(type, typingDelay);
        }
    }else{
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if(charIndex === 0){
            isDeleting = false;
            wordIndex = (wordIndex + 1) %
            words.length;
            setTimeout(type, 500)
        }else{
            setTimeout(type, erasingDelay);
        }
    }
}


document.addEventListener('DOMContentLoaded', ()=>{
    if(words?.length) type();
})