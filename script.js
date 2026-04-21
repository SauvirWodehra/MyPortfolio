// Hamburger menu functionality
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active'); // Close menu on mobile

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Dynamic content injection function
// Assuming we extract the resume data later and place it here as a JavaScript object.
function renderPortfolio(data) {
    // Basic Info
    document.querySelectorAll('.hero-content h1 span').forEach(el => el.textContent = data.name);
    document.querySelectorAll('.hero-content h2 span').forEach(el => el.textContent = data.title);
    
    // About
    document.getElementById('about-text').textContent = data.about;

    // Skills
    const skillsList = document.getElementById('skills-list');
    skillsList.innerHTML = '';
    data.skills.forEach(category => {
        let tagsHtml = category.items.map(skill => `<span>${skill}</span>`).join('');
        let catHtml = `
            <div class="skill-category">
                <h3>${category.name}</h3>
                <div class="skill-tags">${tagsHtml}</div>
            </div>`;
        skillsList.insertAdjacentHTML('beforeend', catHtml);
    });

    // Experience
    const experienceList = document.getElementById('experience-list');
    experienceList.innerHTML = '';
    data.experience.forEach(exp => {
        let expHtml = `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h3>${exp.role}</h3>
                    <h4>${exp.company} | ${exp.duration}</h4>
                    <p>${exp.description}</p>
                </div>
            </div>`;
        experienceList.insertAdjacentHTML('beforeend', expHtml);
    });

    // Projects
    const projectsList = document.getElementById('projects-list');
    projectsList.innerHTML = '';
    data.projects.forEach(proj => {
        let projHtml = `
            <div class="project-card">
                <div class="project-info">
                    <h3>${proj.name}</h3>
                    <p>${proj.description}</p>
                    <div class="project-links">
                        ${proj.github ? `<a href="${proj.github}" class="btn-small"><i class="fab fa-github"></i> GitHub</a>` : ''}
                        ${proj.demo ? `<a href="${proj.demo}" class="btn-small"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
                    </div>
                </div>
            </div>`;
        projectsList.insertAdjacentHTML('beforeend', projHtml);
    });
}

// Placeholder Data - This will be replaced once you provide your resume input
const sampleData = {
    name: "John Doe",
    title: "Full Stack Developer",
    about: "I am a passionate software engineer with a knack for building robust and scalable web applications. Eager to solve challenging problems and continuously learn new technologies.",
    skills: [
        { name: "Frontend", items: ["HTML/CSS", "JavaScript", "React"] },
        { name: "Backend", items: ["Node.js", "Express", "Python", "Java"] },
        { name: "Tools & Databases", items: ["Git", "Docker", "MongoDB", "SQL"] }
    ],
    experience: [
        {
            role: "Software Engineer",
            company: "Tech Corp",
            duration: "2021 - Present",
            description: "Developed and maintained full-stack applications using React and Node.js. Improved application performance by 30%."
        },
        {
            role: "Junior Web Developer",
            company: "Web Solutions",
            duration: "2019 - 2021",
            description: "Assisted in building responsive user interfaces and integrating RESTful APIs."
        }
    ],
    projects: [
        {
            name: "E-commerce Platform",
            description: "A fully functional e-commerce platform built with MERN stack featuring user authentication and payment integration.",
            github: "#",
            demo: "#"
        },
        {
            name: "Task Management App",
            description: "A drag-and-drop task management tool built with React and Firebase.",
            github: "#",
            demo: "#"
        }
    ]
};

// Initialize with sample data for now
document.addEventListener("DOMContentLoaded", () => {
    // Uncomment this line to test the dynamic rendering with placeholder data
    // renderPortfolio(sampleData); 
});