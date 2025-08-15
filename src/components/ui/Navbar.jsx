import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';
const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-2 bg-[#020c1b] shadow-lg' : 'py-4 bg-transparent'}`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#home" className="text-white text-xl font-bold">
          TN
        </a>
        
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              whileHover={{ 
                color: '#64ffda',
                y: -2
              }}
              className="text-white text-sm uppercase tracking-wider"
            >
              {item.name}
            </motion.a>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </motion.nav>
  );
};

export default Navbar;