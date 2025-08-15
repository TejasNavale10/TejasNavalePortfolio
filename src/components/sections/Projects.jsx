import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: "AI-Powered Study Assistant",
    description: "NLP-based web application generating personalized quiz questions from lecture notes, serving 200+ students",
    tech: ["Django", "Python", "NLP", "PostgreSQL", "Docker"],
    github: "#",
    demo: "#",
    featured: true
  },
  {
    id: 2,
    title: "Dark Web Scraping System",
    description: "Engineered secure local environment for cybersecurity research with comprehensive security protocols",
    tech: ["Python", "Tor", "BeautifulSoup", "MongoDB", "GraphQL"],
    github: "#",
    demo: "#"
  },
  {
    id: 3,
    title: "Doctor Appointment Booking System",
    description: "Full-stack healthcare application with JWT authentication and Razorpay payment gateway integration",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "#",
    demo: "#"
  }
];

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className={`bg-[#112240] rounded-lg overflow-hidden shadow-lg ${project.featured ? 'md:col-span-2' : ''}`}
    >
      <div className="h-full flex flex-col">
        <div className="p-6 flex-grow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">{project.title}</h3>
            <div className="flex space-x-4">
              <a href={project.github} className="text-gray-400 hover:text-[#64ffda] transition">
                <FiGithub size={20} />
              </a>
              <a href={project.demo} className="text-gray-400 hover:text-[#64ffda] transition">
                <FiExternalLink size={20} />
              </a>
            </div>
          </div>
          
          <p className="text-gray-300 mb-6">{project.description}</p>
          
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, i) => (
              <span key={i} className="text-xs text-[#64ffda] bg-[#112240] px-3 py-1 rounded-full border border-[#64ffda]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[#0a192f] text-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          <span className="text-[#64ffda]">03.</span> Featured Projects
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;