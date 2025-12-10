import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <p>© {new Date().getFullYear()} Tesnim Satouri. All rights reserved.</p>
                <div className="social-links">
                    <a href="https://github.com/tesnimSatouri" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
