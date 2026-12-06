import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

function Form() {
    
    const formRef = useRef();
    const [isSending, setIsSending] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const SERVICE_ID = "service_xo6r34k";
    const TEMPLATE_ID = "template_cy4cphl";
    const PUBLIC_API_KEY = "Xlh11EC7pVP72RfuC";

    const sendEmail = (event) => {
        event.preventDefault();
        setIsSending(true);

        emailjs
           .sendForm(
              SERVICE_ID,
              TEMPLATE_ID,
              formRef.current,
              PUBLIC_API_KEY
           )
           .then(
              () => {
                setStatusMessage("Message sent Successfully!");
                setIsSending(false);
                formRef.current.reset();

              },
              (error) => {
                console.error("Failed to send message: ", error);
                setStatusMessage("Failed to send message. Please try again.");
                setIsSending(false);
              }
           );
    };
    return(
        <div className="contact-form">
            <form ref={formRef} onSubmit={sendEmail}>
                <div className="form-field">
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" name="name" placeholder="Your name" required/>
                </div>
                <div className="form-field">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" placeholder="you@example.com" required/>
                </div>
                <div className="form-field message-field">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="5" placeholder="What would you like to discuss?" required/>
                </div>

                <button type="submit" disabled={isSending}>
                    {isSending ? "Sending..." : "Send Message"}
                </button>

                {statusMessage && <p>{statusMessage}</p>}
            </form>
        </div>
    );
}

function Contact() {
    return(
        <section id="contact" className="section contact-section">
            <div className="contact-body">
                <div className="section-heading">
                    <p className="eyebrow"><span></span> Contact</p>
                    <h2>Let's build something.</h2>
                </div>
                <p className="contact-intro">Have a question, opportunity, or idea? Send a message and I'll get back to you.</p>
                <Form/>
            </div>    
        </section>    
    );
}

export default Contact