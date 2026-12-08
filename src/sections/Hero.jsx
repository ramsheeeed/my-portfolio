import { ArrowRight, Hand } from 'lucide-react';

import '../styles/Hero.css';

import profileImage from '../assets/profile.png';

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-container">

                {/* LEFT CONTENT */}

                <div className="hero-content">

                    <div className="hero-greeting">
                        Hey! <Hand size={20} />
                    </div>

                    <div className="hero-badges">

                        <span className="badge badge-blue">
                            Full Stack
                        </span>

                        <span className="badge badge-green">
                            AI Developer
                        </span>

                    </div>

                    <h1 className="hero-title">
                        I am <span className="name-first">Mohammed</span>
                        <br />
                        <span className="name-last">Ramsheed C</span>
                    </h1>

                    <h2 className="hero-typing">
                        Full Stack & AI Developer
                    </h2>

                    <p className="hero-description">
                        I'm a Full Stack Developer passionate about
                        building modern web applications and intelligent
                        solutions using Python, Django, React and AI.
                    </p>

                    {/* HERO BUTTONS */}

                    <div className="hero-buttons">

                        <a href="#contact" className="hero-button">
                            Get Started
                            <ArrowRight size={20} />
                        </a>

                        <a
                            href="/files/Mohammed_Ramsheed_CV.pdf"
                            download="Mohammed_Ramsheed_CV.pdf"
                            className="hero-button cv-button"
                        >
                            Download CV
                        </a>

                    </div>

                    {/* STATS */}

                    <div className="hero-stats">

                        <div className="stat-card">
                            <h3>3+</h3>
                            <p>Projects</p>
                        </div>

                        <div className="stat-card">
                            <h3>8+</h3>
                            <p>Technologies</p>
                        </div>

                    </div>

                </div>


                {/* RIGHT PROFILE IMAGE */}

                <div className="hero-image">

                    <div className="hero-image-wrapper">

                        <img
                            src={profileImage}
                            alt="Mohammed Ramsheed C - Full Stack Developer"
                            className="hero-profile-image"
                        />

                    </div>

                    <div className="floating-element element-one">
                        {"</>"}
                    </div>

                    <div className="floating-element element-two">
                        {"{}"}
                    </div>

                    <div className="floating-element element-three">
                        ✦
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;