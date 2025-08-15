import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const education = [
  {
    id: 1,
    institution: "Pune Vidhyarthi Griha's College of Engineering, Pune",
    degree: "Bachelor of Engineering in Information Technology",
    period: "2023 – 2026",
    details: "CGPA: 9.0"
  },
  {
    id: 2,
    institution: "NDA Preparation & SSB-Bhopal",
    degree: "National Defence Academy Entrance Preparation",
    period: "2022 – 2023",
    details: "SSB Bhopal Interview"
  },
  {
    id: 3,
    institution: "Ajinkyatara Junior College of Science, Shikrapur",
    degree: "Higher Secondary Certificate (HSC)",
    period: "2019 – 2021",
    details: "92.33%"
  },
  {
    id: 4,
    institution: "Vidhyadham Prashala, Shikrapur",
    degree: "Secondary School Certificate (SSC)",
    period: "2017 – 2019",
    details: "91%"
  }
];

const EducationCard = ({ edu, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="mb-8"
    >
      <div className="bg-[#112240] p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold text-white">{edu.institution}</h3>
          <span className="text-sm text-[#64ffda]">{edu.period}</span>
        </div>
        <h4 className="text-lg text-[#64ffda] mb-2">{edu.degree}</h4>
        <p className="text-gray-300">{edu.details}</p>
      </div>
    </motion.div>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-20 bg-[#0a192f] text-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          <span className="text-[#64ffda]">04.</span> Education
        </motion.h2>
        
        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <EducationCard key={edu.id} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;