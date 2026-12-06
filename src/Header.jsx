function Header() {
    return(
        <header className="header">
            <a className="brand" href="#home" aria-label="Nama Station home">
                <span className="brand-mark" aria-hidden="true">N</span>
                <span>Nama Station</span>
            </a>
            <nav aria-label="Main navigation">
                <ul className="navigation-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#resume">Resume</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header