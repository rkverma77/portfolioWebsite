import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import { FaLaptopCode, FaReact, FaNodeJs, FaPython, FaHtml5, FaCss3Alt, FaGitAlt, FaLinux } from 'react-icons/fa';
import { SiCplusplus, SiC, SiJavascript, SiTailwindcss, SiBootstrap, SiExpress, SiMongodb, SiPostgresql, SiMysql, SiNextdotjs } from 'react-icons/si';
import { BsDatabaseFill } from 'react-icons/bs';
import './Skills.css';

const getSkillIcon = (skillName) => {
  const iconMap = {
    "C++": <SiCplusplus color="#00599C" />,
    "C": <SiC color="#A8B9CC" />,
    "Python": <FaPython color="#3776AB" />,
    "JavaScript": <SiJavascript color="#F7DF1E" />,
    "React.js": <FaReact color="#61DAFB" />,
    "Next.js": <SiNextdotjs color="#ffffff" />,
    "Tailwind CSS": <SiTailwindcss color="#06B6D4" />,
    "Bootstrap": <SiBootstrap color="#7952B3" />,
    "HTML": <FaHtml5 color="#E34F26" />,
    "CSS": <FaCss3Alt color="#1572B6" />,
    "Node.js": <FaNodeJs color="#339933" />,
    "Express.js": <SiExpress color="#ffffff" />,
    "MongoDB": <SiMongodb color="#47A248" />,
    "PostgreSQL": <SiPostgresql color="#4169E1" />,
    "MySQL": <SiMysql color="#4479A1" />,
    "Git/GitHub": <FaGitAlt color="#F05032" />,
    "Linux": <FaLinux color="#FCC624" />
  };

  return iconMap[skillName] || <FaLaptopCode />;
};

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="skills">
      <h2 className="section-heading">
        <FaLaptopCode style={{ marginRight: '10px' }} />
        Skills & <span>Abilities</span>
      </h2>

      <motion.div 
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {skills.map((skill, index) => (
          <motion.div 
            key={index} 
            className="skill-card glass"
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <div className="skill-icon">
              {getSkillIcon(skill.name)}
            </div>
            <h4>{skill.name}</h4>
            <span className="skill-category">{skill.category}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
