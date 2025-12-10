import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import meImg from "../assets/Me.PNG";
import "../styles/Hero.css";

const useTypewriter = (text, speed = 100) => {
    const [displayText, setDisplayText] = useState("");

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayText((prev) => prev + text.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);

        return () => clearInterval(timer);
    }, [text, speed]);

    return displayText;
};

function Hero() {
    const typeWriterText = useTypewriter("Note: Coding Girl & Full Stack Engineer", 50);

    return (
        <section className="hero-section">
            <div className="floating-icons">
                <span className="icon-float delay-1">{"</>"}</span>
                <span className="icon-float delay-2">{"{ }"}</span>
                <span className="icon-float delay-3">{"#"}</span>
                <span className="icon-float delay-4">{"git"}</span>
            </div>

            <div className="container hero-container">
                <div className="hero-content fade-in">
                    <h2 className="greeting">Hello, I'm</h2>
                    <h1 className="hero-title">
                        Tesnim Satouri
                    </h1>
                    <h3 className="hero-subtitle text-gradient">
                        {typeWriterText}<span className="cursor">|</span>
                    </h3>
                    <p className="hero-description">
                        Passionate about creating innovative solutions with React, Node.js, and AI.
                        Turning ideas into reality, one line of code at a time.
                    </p>
                    <div className="cta-group">
                        <Link to="/projects" className="btn btn-primary">Check my Work</Link>
                        <Link to="/contact" className="btn btn-outline">Contact Me</Link>
                    </div>
                </div>
                <div className="hero-visual animate-float">
                    <div className="glow-circle"></div>
                    <div className="image-container glass-card">
                        <img src={meImg} alt="Tesnim Satouri" className="profile-image" />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
