import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const experiences = [
  {
    id: 1,
    role: "Software Engineer Intern",
    company: "R4C Tech",
    period: "2024 - Present",
    description: [
      "Developing mentor-mentorship platform with user matching and real-time messaging features",
      "Implementing progress tracking dashboard for enhanced user experience"
    ]
  },
  {
    id: 2,
    role: "React Native Developer Intern",
    company: "VisaMobotech",
    period: "2023 - 2024",
    description: [
      "Developed mobile application for mutual fund tracking using React Native and Redux",
      "Created reusable UI components and integrated RESTful APIs for real-time financial data"
    ]
  },
  {
    id: 3,
    role: "Software Engineer Intern",
    company: "OptaCloud",
    period: "2023",
    description: [
      "Developed comprehensive 'Hire Expert' and 'Become Expert' platform",
      "Optimized API integration, improving load times by 25%"
    ]
  }
];

const ExperienceCard = ({ experience, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`mb-12 flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
    >
      <div className="w-full md:w-1/2">
        <div className="bg-[#112240] p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">{experience.role}</h3>
            <span className="text-sm text-[#64ffda]">{experience.period}</span>
          </div>
          <h4 className="text-lg text-[#64ffda] mb-4">{experience.company}</h4>
          <ul className="list-disc pl-5 text-gray-300">
            {experience.description.map((item, i) => (
              <li key={i} className="mb-2">{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-[#0a192f] text-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          <span className="text-[#64ffda]">02.</span> Work Experience
        </motion.h2>
        
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-[#233554] -ml-px"></div>
          
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;