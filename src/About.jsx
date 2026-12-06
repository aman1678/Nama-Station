import profilePic from './assets/pictureofAman.jpg'

function About() {
    return (
        <section id="about" className="section about-section">
            <div className="section-heading">
                <p className="eyebrow"><span></span> About</p>
                <h2>Science-minded.<br/>Build-focused.</h2>
            </div>
            <div className="about-grid">
                <div className="profile-frame">
                    <img src={profilePic} alt="Aman Ahmed" className="profile-img"/>
                    <div className="profile-caption">
                        <span>UC San Diego</span>
                        <strong>B.S. Physics · 2025</strong>
                    </div>
                </div>
                <div className="intro-body">
                    <p className="lead">
                        I'm Aman, a developer who enjoys turning complex ideas into useful,
                        approachable software.
                    </p>
                    <p>
                        I studied physics at UC San Diego, where a love of mathematical
                        reasoning grew into a love for computer science and problem-solving.
                    </p>
                    <p>
                        My work spans Python and TypeScript: from React and Flask applications
                        to NumPy-based orbital simulations and Pygame projects. I care about
                        clean implementations, measurable results, and learning why things work.
                    </p>
                    <p>
                        Away from the keyboard, you'll usually find me outside—walking, hiking,
                        playing basketball, or taking a moment to enjoy nature.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About