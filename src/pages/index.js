import Head from 'next/head';
import { useState } from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import Education from '../components/sections/Education';
import Contact from '../components/sections/Contact';
import Navbar from '../components/ui/Navbar';
import Layout from '../components/ui/Layout';

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <Head>
        <title>Tejas Navale | Full Stack Developer</title>
        <meta name="description" content="Tejas Navale's Portfolio - Full Stack Developer" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </Layout>
    </div>
  );
}