import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skills = [
  { name: 'JavaScript', level: 90 },
  { name: 'React', level: 85 },
  { name: 'Node.js', level: 80 },
  { name: 'Python', level: 75 },
  { name: 'React Native', level: 70 },
  { name: 'MongoDB', level: 85 },
  { name: 'PostgreSQL', level: 80 },
  { name: 'Docker', level: 65 },
  { name: 'GraphQL', level: 70 },
  { name: 'Java', level: 80 },
  { name: 'C++', level: 65 },
  { name: 'HTML/CSS', level: 90 }
];

const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Native' },
  { name: 'Marathi', level: 'Native' }
];

const SkillBar = ({ name, level }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5
  });

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-gray-300">{name}</span>
        <span className="text-[#64ffda]">{level}%</span>
      </div>
      <div className="w-full bg-[#233554] rounded-full h-2">
        <motion.div
          ref={ref}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="h-2 rounded-full bg-[#64ffda]"
        />
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-[#0a192f] text-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          <span className="text-[#64ffda]">02.</span> Skills & Technologies
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-[#64ffda]">Technical Skills</h3>
            {skills.map((skill, index) => (
              <SkillBar key={index} name={skill.name} level={skill.level} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-[#64ffda]">Languages</h3>
            <div className="space-y-4">
              {languages.map((language, index) => (
                <div key={index} className="bg-[#112240] p-4 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">{language.name}</span>
                    <span className="text-[#64ffda]">{language.level}</span>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold mt-8 mb-6 text-[#64ffda]">Tools & Technologies</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                'Git', 'VS Code', 'Postman', 'Firebase', 
                'Google Cloud', 'REST APIs', 'Docker', 'GraphQL'
              ].map((tool, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  className="bg-[#112240] p-3 rounded text-center text-sm"
                >
                  {tool}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;