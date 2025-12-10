import "../styles/ProjectCard.css";

function ProjectCard({ title, description, link, tags }) {
    return (
        <div className="project-card glass-card">
            <div className="card-content">
                <h3 className="project-title">{title}</h3>
                <p className="project-description">{description || "No description provided."}</p>
                {tags && (
                    <div className="tags">
                        {tags.map((tag, idx) => (
                            <span key={idx} className="tag">{tag}</span>
                        ))}
                    </div>
                )}
            </div>
            <div className="card-footer">
                <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
                    View Project &rarr;
                </a>
            </div>
        </div>
    );
}

export default ProjectCard;
