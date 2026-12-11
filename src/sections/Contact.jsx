import {
    Mail,
    MapPin,
    ArrowUpRight
} from 'lucide-react';

import {
    FaGithub,
    FaLinkedin,
    FaWhatsapp
} from 'react-icons/fa';

import '../styles/Contact.css';

function Contact() {

    return (
        <section className="contact reveal" id="contact">

            <div className="contact-container">

                {/* Heading */}

                <div className="contact-heading">

                    <span>LET'S CONNECT</span>

                    <h2>
                        Have a Project in Mind?<br />
                        <span>Let's Talk.</span>
                    </h2>

                    <p>
                        I'm always interested in discussing new projects,
                        creative ideas and opportunities.
                        Feel free to reach out.
                    </p>

                </div>


                {/* Contact Content */}

                <div className="contact-content">

                    {/* Contact Information */}

                    <div className="contact-info">

                        {/* Email */}

                        <a
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=ramsheedcpd8350@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-item"
                        >

                            <div className="contact-icon">
                                <Mail />
                            </div>

                            <div>
                                <h4>Email Me</h4>
                                <p>ramsheedcpd8350@gmail.com</p>
                            </div>

                            <ArrowUpRight className="contact-arrow" />

                        </a>


                        {/* Location */}

                        <div className="contact-item">

                            <div className="contact-icon">
                                <MapPin />
                            </div>

                            <div>
                                <h4>Location</h4>
                                <p>Kerala, India</p>
                            </div>

                        </div>

                    </div>


                    {/* Social Links */}

                    <div className="contact-social">

                        <h3>Connect With Me</h3>

                        <div className="social-links">

                            {/* GitHub */}

                            <a
                                href="https://github.com/ramsheeeed"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <FaGithub />
                            </a>


                            {/* LinkedIn */}

                            <a
                                href="https://www.linkedin.com/in/ramshi"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>


                            {/* WhatsApp */}

                            <a
                                href="https://wa.me/919747442256"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                            >
                                <FaWhatsapp />
                            </a>

                        </div>

                    </div>


                    {/* Say Hello Button */}

                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=ramsheedcpd8350@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-button"
                    >
                        Say Hello
                        <ArrowUpRight />
                    </a>

                </div>

            </div>

        </section>
    );
}

export default Contact;