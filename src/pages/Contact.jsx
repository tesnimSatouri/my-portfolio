import "../styles/Contact.css";

function Contact() {
    return (
        <div className="container section fade-in">
            <h2 className="title">Get In Touch</h2>
            <div className="contact-container text-center">
                <div className="contact-info glass-card" style={{ padding: "3rem", margin: "0 auto", maxWidth: "800px" }}>
                    <p className="contact-text">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
                        I'll try my best to get back to you!
                    </p>
                    <div className="contact-details">
                        <p><strong>Email:</strong> <a href="mailto:tesnim.satouri@esprit.tn">tesnim.satouri@esprit.tn</a></p>
                        <p><strong>Phone:</strong> +216 52007944</p>
                        <p><strong>Location:</strong> Tunis, Tunisia</p>
                    </div>

                    <div className="social-links-large" style={{ justifyContent: "center" }}>
                        <a href="https://www.linkedin.com/in/tesnim-satouri-a27b081ba/" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                            LinkedIn
                        </a>
                        <a href="https://github.com/tesnimSatouri" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
