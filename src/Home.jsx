
function Home() {
    return(
        <section id="home" className="hero">
            <div className="hero-copy">
                <p className="eyebrow"><span></span> Welcome, traveler</p>
                <h1>Building thoughtful software at the edge of <em>curiosity.</em></h1>
                <p className="hero-description">
                    I'm Aman Ahmed, a physics graduate and software developer focused on
                    full-stack applications, numerical simulations, and solving difficult problems.
                </p>
                <div className="hero-actions">
                    <a className="button button-primary" href="#projects">Explore projects</a>
                    <a className="button button-secondary" href="#contact">Get in touch</a>
                </div>
            </div>
            <div className="hero-orbit" aria-hidden="true">
                <div className="orbit-ring orbit-ring-one"></div>
                <div className="orbit-ring orbit-ring-two"></div>
                <div className="orbit-core">A</div>
                <div className="orbit-dot orbit-dot-one"></div>
                <div className="orbit-dot orbit-dot-two"></div>
            </div>
        </section>
    );
}

export default Home