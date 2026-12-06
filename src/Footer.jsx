import {FaInstagram, FaLinkedin, FaGithub} from 'react-icons/fa'

function Footer() {
    return(
        <footer>
            <div className="social-med">
                <div className="social-med-links">
                    <a id="instagram" href="https://www.instagram.com/amen_ahead/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram/></a>
                    <a id="github" href="https://github.com/aman1678" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/></a>
                    <a id="linkedin" href="https://www.linkedin.com/in/amanahmed212/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a>
                </div>
            </div>
            <p>&copy; {new Date().getFullYear()} Aman Ahmed · Nama Station</p>
        </footer>
    );
}

export default Footer