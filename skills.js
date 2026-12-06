const skills = [
    { name: "React", img: "assets/react.webp" },
    { name: "Next.js", img: "assets/next.png" },
    { name: "JavaScript", img: "assets/js.png" },
    { name: "HTML5", img: "assets/html.png" },
    { name: "CSS3", img: "assets/css.webp" },
    { name: "Tailwind CSS", img: "assets/tailwind.png" },
    { name: "Redux", img: "assets/redux.jpg" },
    { name: "Node.js", img: "assets/node.webp" },
    { name: "Express.js", img: "assets/express.png" },
    { name: "MongoDB", img: "assets/mongodb.png" },
    { name: "Vercel", img: "assets/vercel.png" },
    { name: "Firebase", img: "assets/firebase.png" },
];

const skillsGrid = document.getElementById("skillsGrid");

skills.forEach((skill) => {
    skillsGrid.innerHTML += `
        <div class="skill-card">
            <img src="${skill.img}" alt="${skill.name}" class="skill-img">
            <span class="skill-name">${skill.name}</span>
        </div>
    `;
});