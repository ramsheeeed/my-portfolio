import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import '../styles/Projects.css';

import weGuardImage from '../assets/projects/weguard-project.png';
import cleanovaImage from '../assets/projects/cleanova-project.png';

function Projects() {

    const projects = [
        {
            number: '01',
            name: 'WE-GUARD',
            category: 'AI & Safety Platform',
            image: weGuardImage,
            description:
                'An intelligent safety platform designed to detect suspicious activities and support personal safety through AI-powered analysis.',
            technologies: ['Python', 'Django', 'AI', 'MySQL'],
            link: 'https://github.com/ramsheeeed/we-guard'
        },
        {
            number: '02',
            name: 'TRUSTCHECK API',
            category: 'Backend & Cybersecurity',
            image: null,
            description:
                'A REST API that analyzes suspicious URLs and messages, evaluates potential threats and generates risk scores.',
            technologies: ['Python', 'Django REST', 'JWT', 'MySQL'],
            link: 'https://github.com/ramsheeeed/Trustcheck-api'
        },
        {
            number: '03',
            name: 'CLEANOVA',
            category: 'Full Stack Web Application',
            image: cleanovaImage,
            description:
                'A laundry management application that helps customers place orders and track laundry services online.',
            technologies: ['Python', 'Django', 'MySQL', 'HTML', 'CSS'],
            link: 'https://github.com/ramsheeeed/cleanova-laundry-management'
        }
    ];

    return (
        <section className="projects reveal" id="projects">

            <div className="projects-container">

                <div className="projects-heading">
                    <span>MY RECENT WORK</span>

                    <h2>
                        Featured Projects<span>.</span>
                    </h2>

                    <p>
                        A selection of projects I've built
                        while exploring technology and solving problems.
                    </p>
                </div>

                <div className="projects-grid">

                    {projects.map((project) => (

                        <div className="project-card" key={project.number}>

                            {project.image ? (
                                <div className="project-image">
                                    <img
                                        src={project.image}
                                        alt={`${project.name} screenshot`}
                                    />
                                </div>
                            ) : (
                                <div className="project-image project-no-image">
                                    <span>API PROJECT</span>
                                </div>
                            )}

                            <div className="project-content">

                                <div className="project-top">
                                    <span>{project.number}</span>
                                    <span className="project-arrow">↗</span>
                                </div>

                                <p className="project-category">
                                    {project.category}
                                </p>

                                <h3>{project.name}</h3>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                <div className="project-tech">
                                    {project.technologies.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link"
                                >
                                    <FaGithub size={18} />
                                    View on GitHub
                                    <ExternalLink size={15} />
                                </a>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Projects;