import resume from './assets/AmanAhmedResumeTestEng.pdf'
function Resume() {
    return(
        <section id="resume" className="section resume-section">
            <div className="resume-pdf">
                <div className="resume-heading">
                    <div className="section-heading">
                        <p className="eyebrow"><span></span> Experience</p>
                        <h2>Resume</h2>
                    </div>
                    <a className="button button-secondary" href={resume} download>Download PDF</a>
                </div>
                <iframe
                src= {resume}
                width="100%"
                height="100%"
                title="Resume"
                />
            </div>
        </section>
    )
}

export default Resume