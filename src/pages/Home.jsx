import Hero from "../components/Hero";
// import "../styles/Home.css"; // Not needed if Hero handles it or we update it later for other sections

function Home() {
    return (
        <div className="home-container">
            <Hero />
            {/* Future sections like Featured Projects can go here */}
        </div>
    );
}

export default Home;
