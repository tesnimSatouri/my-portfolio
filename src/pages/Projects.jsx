import ProjectCard from "../components/ProjectCard";
import "../styles/Projects.css";

const projectsData = [
    {
        title: "MindLens",
        description: "Python + AI smart journaling Django project.",
        link: "https://github.com/SheCodes-esprit/MindLens",
        tags: ["Python", "AI", "Django", "Smart Journaling"]
    },
    {
        title: "Waste-2-Product",
        description: "Laravel project for waste management containing AI features.",
        link: "https://github.com/SheCodes-Projects-Esprit/Waste-2-Product",
        tags: ["Laravel", "AI", "PHP"]
    },
    {
        title: "Sustainafood",
        description: "Platform for sustainable food developed with MERN stack. Integrated DevOps for deployment and AI features.",
        link: "https://github.com/FouzriChayma/SustainaFood",
        tags: ["MERN", "DevOps", "AI"]
    },
    {
        title: "FemiStore",
        description: "E-commerce platform with microservices architecture using Spring Boot, Express.js, Angular, and Docker.",
        link: "https://github.com/tesnimSatouri/FemiStore",
        tags: ["Microservices", "Spring Boot", "Angular", "Docker"]
    },
    {
        title: "DevOps Project",
        description: "Automated application deployment and management using CI/CD tools, Jenkins, Docker, and SonarQube.",
        link: "https://github.com/tesnimSatouri",
        tags: ["CI/CD", "Jenkins", "Docker", "SonarQube"]
    },
    {
        title: "HealthSwift",
        description: "Healthcare services management web application developed with Symfony and MySQL.",
        link: "https://github.com/tesnimSatouri",
        tags: ["Symfony", "MySQL", "PHP"]
    },
    {
        title: "PocketBiz",
        description: "Frontend project for startup aggregation, built with React and designed in Figma.",
        link: "https://github.com/FouzriChayma/IntegrationWeb4TWIN",
        tags: ["React", "Figma", "Frontend"]
    },
    {
        title: "Twin Store",
        description: "Online store developed with Angular and JSON Server.",
        link: "https://github.com/tesnimSatouri/TwinStoore",
        tags: ["Angular", "JSON Server"]
    },
    {
        title: "Django-EventProject",
        description: "A Django based event management project.",
        link: "https://github.com/tesnimSatouri/Django-EventProject",
        tags: ["Django", "Python"]
    },
    {
        title: "TaskManager",
        description: "A task management application.",
        link: "https://github.com/tesnimSatouri/TaskManager",
        tags: ["React", "Node.js"]
    }
];

function Projects() {
    return (
        <div className="container section fade-in">
            <h2 className="title">Academic & Professional Projects</h2>
            <div className="projects-grid">
                {projectsData.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        link={project.link}
                        tags={project.tags}
                    />
                ))}
            </div>
        </div>
    );
}

export default Projects;
