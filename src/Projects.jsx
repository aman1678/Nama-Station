import Card from './Card.jsx'
import gravSimPic from './assets/gravSim.png'
import driewPic from './assets/driew.png'
import cowbowApocPic from './assets/cowbowApoc.png'
import namaStation from './assets/namaStation.png'
import { FaGithub } from 'react-icons/fa'

function Project() {
    return(
        <section id="projects" className="section projects-section">
            <div className="section-heading projects-heading">
                <div>
                    <p className="eyebrow"><span></span> Selected work</p>
                    <h2>Projects</h2>
                </div>
                <h3>More on <a href="https://github.com/aman1678" target="_blank" rel="noreferrer">GitHub <FaGithub/></a></h3>
            </div>
            <div className="project-cards">
                <a href="https://github.com/ibrahimahmd/Newtonian-Two-Body-Problem-Simulation" target="_blank" rel="noreferrer">
                    <Card 
                        title="Gravitational Simulation Engine" 
                        description="Stack: Python, NumPy, Pygame" 
                        image={gravSimPic}
                    />
                </a>
                <a href="https://github.com/aman1678/Driew" target="_blank" rel="noreferrer">
                    <Card 
                        title="Driew: A Pakistani drama review platform" 
                        description="Stack: Python, Flask, TypeScript, React, Node.js, Vercel, SQLite"
                        image={driewPic}
                    />
                </a>
                <a href="https://github.com/aman1678/Cowboy-Apocalypse" target="_blank" rel="noreferrer">
                    <Card 
                        title="Cowboy Apocalypse" 
                        description="Stack: Python, Pygame"
                        image={cowbowApocPic}
                    />
                </a>
                <a href="https://github.com/aman1678/Nama-Station" target="_blank" rel="noreferrer">
                    <Card 
                        title="This Page: Nama Station!" 
                        description="Stack: React, JavaScript, Vercel"
                        image={namaStation}
                    />
                </a>
            </div>
        </section>
    );
}

export default Project