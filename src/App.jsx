
import { useState, useEffect } from 'react';

import { ArrowUp } from 'lucide-react';

import Navbar from './components/Navbar';

import Hero from './sections/Hero';
import Skills from './sections/Skills';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

import useScrollReveal from './hooks/useScrollReveal';

import './App.css';

function App() {

    useScrollReveal();

    const [showTopButton, setShowTopButton] = useState(false);

    useEffect(() => {

        const handleScroll = () => {
            setShowTopButton(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };

    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <Skills />
                <About />
                <Projects />
                <Contact />
            </main>

            <Footer />

            <button
                className={`back-to-top ${showTopButton ? 'show' : ''}`}
                onClick={scrollToTop}
                aria-label="Back to top"
            >
                <ArrowUp size={22} />
            </button>

        </>
    );
}

export default App;
