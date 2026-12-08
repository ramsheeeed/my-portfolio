import { useState, useEffect } from 'react';

import { Menu, X } from 'lucide-react';

import {
    FaGithub,
    FaLinkedin,
    FaWhatsapp
} from 'react-icons/fa';

import logo from '../assets/logo.png';

import '../styles/Navbar.css';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {

        const sections = document.querySelectorAll(
            '#home, #skills, #about, #projects, #contact'
        );

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }

                });

            },
            {
                threshold: 0.4
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });

        return () => observer.disconnect();

    }, []);

    return (
        <nav className="navbar">

            <div className="nav-container">

                {/* LOGO */}

                <a
                    href="#home"
                    className="nav-logo"
                    onClick={() => setMenuOpen(false)}
                >
                    <img
                        src={logo}
                        alt="DMR Logo"
                        className="nav-logo-image"
                    />
                </a>


                {/* NAVIGATION LINKS */}

                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>

                    <a
                        href="#home"
                        className={activeSection === 'home' ? 'active-link' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </a>

                    <a
                        href="#skills"
                        className={activeSection === 'skills' ? 'active-link' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Skills
                    </a>

                    <a
                        href="#about"
                        className={activeSection === 'about' ? 'active-link' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        About
                    </a>

                    <a
                        href="#projects"
                        className={activeSection === 'projects' ? 'active-link' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Portfolio
                    </a>

                    <a
                        href="#contact"
                        className={activeSection === 'contact' ? 'active-link' : ''}
                        onClick={() => setMenuOpen(false)}
                    >
                        Contact
                    </a>

                </div>


                {/* SOCIAL LINKS */}

                <div className="nav-socials">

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


                {/* MOBILE MENU */}

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

            </div>

        </nav>
    );
}

export default Navbar;