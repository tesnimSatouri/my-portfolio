import cvFr from "../assets/TesnimSatouri2026CVVF.pdf";
import cvEn from "../assets/TesnimSatouriCV2026.pdf";
import "../styles/About.css";

function About() {
    return (
        <div className="container section fade-in">
            <h2 className="title text-center">About Me</h2>

            <div className="about-intro glass-card">
                <p>
                           I am a Computer Engineering graduate from ESPRIT, 
                passionate about software engineering, full-stack development, 
                and building scalable digital solutions.
        
                With professional experience at BNP Paribas, I have contributed 
                to the development and evolution of enterprise applications, 
                working across front-end and back-end technologies while gaining 
                hands-on experience in software architecture, REST APIs, 
                and data management.
        
                My technical interests include Java, Spring Boot, Angular, 
                React, DevOps, and Artificial Intelligence. I enjoy tackling 
                technical challenges, continuously expanding my skills, 
                and turning ideas into practical solutions.
                </p>
                {/* <div className="cv-actions">
                    <a href={cvEn} download="Tesnim_Satouri_CV_EN.pdf" className="btn btn-primary">
                        Download CV (English)
                    </a>
                    <a href={cvFr} download="Tesnim_Satouri_CV_FR.pdf" className="btn btn-outline">
                        Télécharger CV (Français)
                    </a>
                </div> */}
            </div>

            <h3 className="section-subtitle">Experience</h3>
            <div className="experience-list">
                <div className="experience-card glass-card">
                    <div className="exp-header">
                        <h4>End-of-Studies Intern - Full Stack Development</h4>
                        <span className="exp-date">February 2026 – July 2026</span>
                    </div>
                    <h5 className="exp-company">BNP Paribas SA, Montreuil</h5>
                    <ul className="exp-tasks">
                        <li>Designing and developing web applications using Spring Boot and Angular.</li>
                        <li>Improving code quality and maintainability through code reviews.</li>
                        <li>Implementing data anonymization mechanisms for GDPR compliance.</li>
                        <li>Collaborating in an Agile environment using GitLab and PostgreSQL.</li>
                    </ul>
                </div>

                <div className="experience-card glass-card">
                    <div className="exp-header">
                        <h4>Full Stack Web and Mobile Development Intern</h4>
                        <span className="exp-date">July 2025 – September 2025</span>
                    </div>
                    <h5 className="exp-company">Catalyze, Tunisia</h5>
                    <p>Developed the FitLife app, a mobile/web platform for personalized nutrition and workout plans using React Native and MERN Stack.</p>
                </div>

                <div className="experience-card glass-card">
                    <div className="exp-header">
                        <h4>Web Development Intern</h4>
                        <span className="exp-date">July 2024 – August 2024</span>
                    </div>
                    <h5 className="exp-company">IVSANE CyberPark, Djerba Houmt Souk, Tunisia</h5>
                    <p>Developed a school management application using React.js and Spring Boot.</p>
                </div>

                <div className="experience-card glass-card">
                    <div className="exp-header">
                        <h4>Full Stack Web and Mobile Development Intern</h4>
                        <span className="exp-date">January 2023 – May 2023</span>
                    </div>
                    <h5 className="exp-company">Groupe Scolaire International Les Nouvelles Générations, Djerba, Tunisia</h5>
                    <p>Built a system for tracking student attendance, including a mobile app and dashboard, using Flutter, React.js, and Spring Boot.</p>
                </div>
            </div>

            <h3 className="section-subtitle">Education</h3>
            <div className="education-list">
                <div className="edu-item">
                    <div className="edu-header">
                        <h4>Computer Engineering</h4>
                        <span className="edu-date">September 2023 – October 2026</span>
                    </div>
                    <p>Ecole Supérieure Privée d'Ingénierie et de Technologie (ESPRIT), Tunis, Tunisia</p>
                </div>
                <div className="edu-item">
                    <div className="edu-header">
                        <h4>Bachelors in Management Informatics, Business Intelligence</h4>
                        <span className="edu-date">September 2020 – June 2023</span>
                    </div>
                    <p>Institut Supérieur d'Informatique de Mahdia, Tunisia (Graduated with High Honors)</p>
                </div>
            </div>

            <h3 className="section-subtitle">Technical Skills</h3>
            <div className="skills-container">
                <div className="skill-category">
                    <h4>Web/Mobile</h4>
                    <div className="tags">
                        {["Angular", "React.js", "Next.js", "Node.js", "Express.js", "Spring Boot", "Symfony", "Laravel", "Django", "Flutter", "Tailwind CSS"].map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                </div>
                <div className="skill-category">
                    <h4>Languages</h4>
                    <div className="tags">
                        {["Java", "Python", "C", "JavaScript"].map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                </div>
                <div className="skill-category">
                    <h4>Databases & Cloud</h4>
                    <div className="tags">
                        {["MySQL", "MongoDB", "Firebase", "Docker", "Jenkins", "AWS"].map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                </div>
                <div className="skill-category">
                    <h4>AI/ML</h4>
                    <div className="tags">
                        {["Python", "Scikit-learn", "Prophet"].map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                </div>
            </div>

            <h3 className="section-subtitle">Volunteering</h3>
            <div className="experience-list">
                <div className="experience-card glass-card small-card">
                    <h4>OGTA Team Leader</h4>
                    <p>AIESEC Ruspina, Monastir, Tunisia (Oct 2020 – Mar 2021)</p>
                </div>
                <div className="experience-card glass-card small-card">
                    <h4>Member</h4>
                    <p>IEEE ISIMA Student Branch, ISI Mahdia, Tunisia (Mar 2022 – Sep 2023)</p>
                </div>
            </div>
        </div>
    );
}

export default About;
