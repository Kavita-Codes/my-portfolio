const projects = [
    {
        title: "AI-Powered Resume Analyzer & Interview Prep Platform",
        img: "assets/project1.png",
        description: "Built an AI-powered platform that analyzes resumes against job descriptions and generates ATS scores, skill gap analysis, and personalized feedback. It also generates technical and behavioral interview questions using Gemini API and provides personalized interview preparation plans.",
        techStack: "React.js, Node.js, Express.js, MongoDB, Gemini API, PDF Parser, Puppeteer",
        github: "https://github.com/Kavita-Codes/GenAI",
        demo: "https://genai-x4nk.onrender.com/"
    },
    {
        title: "Job Portal Platform",
        img: "assets/project2.png",
        description: "Built a responsive Job Portal with separate Recruiter and Candidate dashboards, authentication, job posting, applications, and user management. Implemented resume upload, advanced job search, filtering, pagination, and role-based access using JWT authentication.",
        techStack: "Node.js, Express.js, MongoDB, JWT, Cloudinary, Multer",
        github: "https://github.com/Kavita-Codes/JobSearch",
        demo: "https://jobsearch-z1py.onrender.com/"
    },
    {
        title: "Banking Management System",
        img: "assets/project3.png",
        description: "Developed a secure Banking Management System for account creation and transaction management with authentication and authorization. Built APIs for deposits, withdrawals, fund transfers, and balance inquiries with input validation and error handling.",
        techStack: "Node.js, Express.js, MongoDB, JWT, Bcrypt, RESTful APIs",
        github: "https://github.com/Kavita-Codes/Bank-Project",
        demo: "https://github.com/Kavita-Codes/Bank-Project"
    }
];

const projectsGrid = document.getElementById("projectsGrid");

projects.forEach((project) => {
    projectsGrid.innerHTML += `
        <div class="project-card">
            <img src="${project.img}" alt="${project.title}" class="project-img">
            <div class="project-body">
                <h3 class="project-name">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <p class="project-tech"><span class="tech-label">Tech Stack:</span> <span class="tech-list">${project.techStack}</span></p>
                <div class="project-links">
                    <a href="${project.github}" class="project-btn btn-github" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="${project.demo}" class="project-btn btn-demo" target="_blank" rel="noopener noreferrer">Demo</a>
                </div>
            </div>
        </div>
    `;
});