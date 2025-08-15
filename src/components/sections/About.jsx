import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiDownload } from 'react-icons/fi';

const About = () => {
  const skills = [
    'MERN Stack',
    'React Native',
    'JavaScript',
    'Python',
    'Node.js',
    'MongoDB',
    'PostgreSQL',
    'Docker',
    'GraphQL',
    'REST APIs'
  ];

  return (
    <section id="about" className="py-20 bg-[#0a192f] text-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16"
        >
          <span className="text-[#64ffda]">01.</span> About Me
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full md:w-1/3 flex justify-center"
          >
            <div className="relative w-64 h-64 rounded-full border-4 border-[#64ffda] overflow-hidden">
              <Image 
                src="/assets/profile.jpg"  
                alt="Tejas Navale"
                width={256}  // Required
                height={256} // Required
                className="hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full md:w-2/3"
          >
            <p className="text-lg mb-6 text-gray-300">
              Recent Information Technology graduate with expertise in MERN stack and React Native development. 
              Demonstrated skills through internships and projects in web application development, 
              API integration, and database optimization.
            </p>

            <p className="text-lg mb-8 text-gray-300">
              Passionate about building efficient, scalable applications with intuitive user interfaces. 
              Currently focused on expanding my knowledge in machine learning and cybersecurity.
            </p>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-[#64ffda]">Skills</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-[#112240] rounded-full text-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.a
              href="/assets/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-6 py-3 border border-[#64ffda] text-[#64ffda] rounded-md hover:bg-[#64ffda20] transition"
            >
              <FiDownload className="mr-2" />
              Download Resume
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;