import '../styles/Skills.css';

function Skills() {

    const technologies = [
        { name: 'Python', icon: '🐍' },
        { name: 'Django', icon: '🌐' },
        { name: 'React', icon: '⚛️' },
        { name: 'JavaScript', icon: '🟨' },
        { name: 'HTML5', icon: '🌐' },
        { name: 'CSS3', icon: '🎨' },
        { name: 'MySQL', icon: '🗄️' },
        { name: 'FastAPI', icon: '⚡' },
    ];

    return (
        <section className="skills reveal" id="skills">

            <div className="skills-container">

                <div className="skills-track">

                    {[...technologies, ...technologies].map((tech, index) => (

                        <div className="skill-item" key={index}>

                            <span className="skill-icon">
                                {tech.icon}
                            </span>

                            <span className="skill-name">
                                {tech.name}
                            </span>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Skills;