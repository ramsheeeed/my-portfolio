import {
    FaGithub,
    FaLinkedin,
    FaWhatsapp
} from 'react-icons/fa';

import { ArrowUpRight } from 'lucide-react';

import '../styles/Footer.css';

function Footer() {

    return (
        <footer className="footer">

            <div className="footer-container">

                {/* Footer Top */}

                <div className="footer-top">

                    <div className="footer-brand">

                        <a href="#home" className="footer-logo">
                            MR<span>.</span>
                        </a>

                        <p>
                            Building meaningful digital experiences
                            with code and creativity.
                        </p>

                    </div>


                    {/* Footer Navigation */}

                    <div className="footer-nav">

                        <h4>Quick Links</h4>

                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                        <a href="#skills">Skills</a>
                        <a href="#projects">Projects</a>
                        <a href="#contact">Contact</a>

                    </div>


                    {/* Social Links */}

                    <div className="footer-connect">

                        <h4>Connect With Me</h4>

                        <div className="footer-socials">

                            <a
                                href="https://github.com/ramsheeeed"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/ramshi"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>

                            <a
                                href="https://wa.me/919747442256"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="WhatsApp"
                            >
                                <FaWhatsapp />
                            </a>

                        </div>

                        <a
                            href="mailto:ramsheedcpd8350@gmail.com"
                            className="footer-email"
                        >
                            ramsheedcpd8350@gmail.com
                            <ArrowUpRight size={15} />
                        </a>

                    </div>

                </div>


                {/* Footer Bottom */}

                <div className="footer-bottom">

                    <p>
                        © 2026 Mohammed Ramsheed C.
                        All Rights Reserved.
                    </p>

                    <a href="#home">
                        Back to Top ↑
                    </a>

                </div>

            </div>

        </footer>
    );
}

export default Footer;