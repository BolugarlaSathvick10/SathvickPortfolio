import {
  FaCode,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaLaptopCode,
  FaNodeJs,
  FaReact,
  FaServer,
  FaWind,
  FaCss3Alt,
  FaScrewdriverWrench,
} from 'react-icons/fa6';

export const skillCategories = [
  {
    title: 'Languages',
    icon: FaJava,
    items: [
      { name: 'Java', icon: FaJava, level: 90 },
      { name: 'C++', icon: FaCode, level: 80 },
      { name: 'JavaScript', icon: FaJs, level: 88 },
    ],
  },
  {
    title: 'Frontend',
    icon: FaReact,
    items: [
      { name: 'HTML', icon: FaHtml5, level: 95 },
      { name: 'CSS', icon: FaCss3Alt, level: 90 },
      { name: 'React.js', icon: FaReact, level: 86 },
      { name: 'Tailwind CSS', icon: FaWind, level: 92 },
    ],
  },
  {
    title: 'Backend',
    icon: FaNodeJs,
    items: [
      { name: 'Node.js', icon: FaNodeJs, level: 84 },
      { name: 'Express.js', icon: FaServer, level: 82 },
    ],
  },
  {
    title: 'Database',
    icon: FaDatabase,
    items: [
      { name: 'MySQL', icon: FaDatabase, level: 85 },
      { name: 'Neon DB', icon: FaDatabase, level: 78 },
    ],
  },
  {
    title: 'Tools',
    icon: FaScrewdriverWrench,
    items: [
      { name: 'Git', icon: FaGitAlt, level: 90 },
      { name: 'GitHub', icon: FaGithub, level: 88 },
      { name: 'VS Code', icon: FaLaptopCode, level: 95 },
    ],
  },
];