import {
  FileCode,
  Palette,
  Braces,
  Atom,
  Wind,
  Layers3,
  Server,
  Database,
  GitBranch,
  Boxes,
  MonitorSmartphone,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const skills = [
  {
    name: "HTML5",
    icon: <FileCode size={40} className="text-orange-400" />,
  },
  {
    name: "CSS3",
    icon: <Palette size={40} className="text-blue-400" />,
  },
  {
    name: "JavaScript",
    icon: <Braces size={40} className="text-yellow-400" />,
  },
  {
    name: "React.js",
    icon: <Atom size={40} className="text-cyan-400" />,
  },
  {
    name: "Tailwind CSS",
    icon: <Wind size={40} className="text-sky-400" />,
  },
  {
    name: "Bootstrap",
    icon: <Layers3 size={40} className="text-purple-400" />,
  },
  {
    name: "Node.js",
    icon: <Server size={40} className="text-green-400" />,
  },
  {
    name: "Express.js",
    icon: <Boxes size={40} className="text-gray-300" />,
  },
  {
    name: "MySQL",
    icon: <Database size={40} className="text-blue-500" />,
  },
  {
    name: "Git",
    icon: <GitBranch size={40} className="text-red-400" />,
  },
 {
  name: "GitHub",
  icon: <FaGithub size={40} className="text-white" />,
},
  {
    name: "Responsive Design",
    icon: (
      <MonitorSmartphone
        size={40}
        className="text-cyan-400"
      />
    ),
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Here are the technologies and tools I use to build
            modern, responsive and high-performance web applications.
          </p>

        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-slate-900 border border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center hover:border-cyan-400 hover:-translate-y-3 transition-all duration-300 cursor-pointer"
            >
              <div className="mb-5 group-hover:scale-125 transition duration-300">
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold text-center">
                {skill.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;