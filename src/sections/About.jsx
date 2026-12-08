import '../styles/About.css';

function About() {
    return (
        <section className="about reveal" id="about">

            <div className="about-container">

                <div className="about-heading">
                    <span>GET TO KNOW ME</span>
                    <h2>About Me<span>.</span></h2>
                </div>

                <div className="about-content">

                    <div className="about-text">
                        <h3>
                            Building Digital Experiences
                            with Code & Creativity.
                        </h3>

                        <p>
                            I'm Mohammed Ramsheed C, a Full Stack
                            and AI Developer passionate about
                            creating modern web applications
                            and intelligent digital solutions.
                        </p>

                        <p>
                            My development journey started with
                            Python. Today, I'm exploring Django,
                            React, REST APIs and Artificial
                            Intelligence to build meaningful
                            real-world projects.
                        </p>

                        <a href="#projects" className="about-button">
                            Explore My Work →
                        </a>
                    </div>

                    <div className="about-cards">

                        <div className="about-card">
                            <h3>01</h3>
                            <h4>Full Stack Development</h4>
                            <p>Building modern web applications.</p>
                        </div>

                        <div className="about-card">
                            <h3>02</h3>
                            <h4>AI & Innovation</h4>
                            <p>Exploring intelligent solutions.</p>
                        </div>

                        <div className="about-card">
                            <h3>03</h3>
                            <h4>Problem Solving</h4>
                            <p>Turning ideas into practical projects.</p>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default About;