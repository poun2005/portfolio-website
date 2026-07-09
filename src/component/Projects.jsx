import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Bus Ticket Booking Website",
    description:
      "A complete Full Stack web application for searching bus routes, selecting seats, user authentication and booking tickets with database integration.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
    ],

    github: "https://github.com/poun2005/portfolio-website",
    demo: "#",
  },

  {
    title: "Static Portfolio Website",

    description:
      "A responsive portfolio website designed to showcase skills, projects and contact information using modern frontend technologies.",

    technologies: [
      "HTML5",
      "CSS3",
      "Tailwind",
    ],

    github:"https://github.com/poun2005/portfolio-website",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Some of the projects I have built during my Full Stack
            Development learning journey.
          </p>

        </div>

        {/* Project Cards */}

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden hover:border-cyan-400 hover:-translate-y-3 transition-all duration-300"
            >
              {/* Image Placeholder */}

              <div className="h-56 bg-gradient-to-br from-cyan-500 via-blue-600 to-slate-900 flex items-center justify-center">

                <h3 className="text-3xl font-bold text-white text-center px-5">
                  {project.title}
                </h3>

              </div>

              {/* Content */}

              <div className="p-8">

                <p className="text-slate-400 leading-7">
                  {project.description}
                </p>

                {/* Technologies */}

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-cyan-500/10 border border-cyan-500 text-cyan-400 px-4 py-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {/* Buttons */}

                <div className="flex gap-4 mt-8">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-slate-800 hover:bg-cyan-500 hover:text-black px-5 py-3 rounded-xl transition font-semibold"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>

                  {/* <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-3 rounded-xl transition font-semibold"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a> */}

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;