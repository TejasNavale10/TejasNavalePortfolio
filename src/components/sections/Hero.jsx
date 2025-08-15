import { motion } from 'framer-motion';
import { FiGithub, FiMail, FiPhone, FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-[#0a192f] text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            TEJAS <span className="text-[#64ffda]">NAVALE</span>
          </h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Full Stack Developer | React Native Specialist
          </motion.p>
          
          <div className="flex justify-center space-x-6 mb-12">
            <motion.a 
              href="https://github.com/TejasNavale10"
              whileHover={{ y: -3 }}
              className="text-2xl hover:text-[#64ffda] transition"
            >
              <FiGithub />
            </motion.a>
            <motion.a 
              href="mailto:las.tejasnavale10@gmail.com"
              whileHover={{ y: -3 }}
              className="text-2xl hover:text-[#64ffda] transition"
            >
              <FiMail />
            </motion.a>
            <motion.a 
              href="tel:8600194737"
              whileHover={{ y: -3 }}
              className="text-2xl hover:text-[#64ffda] transition"
            >
              <FiPhone />
            </motion.a>
          </div>
          
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-20"
          >
            <FiArrowDown className="text-3xl mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;