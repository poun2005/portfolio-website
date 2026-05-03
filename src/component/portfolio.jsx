import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./Portfolio.css";


export default function Portfolio() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const roles = ["Full Stack Developer", "Frontend Developer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const name = "Pounraj";

  const colors = [
    "text-blue-400",
    "text-purple-400",
    "text-pink-400",
    "text-green-400",
    "text-yellow-400",
    "text-cyan-400",
    "text-orange-400",
  ];



  const text = "Poun";

  const colorss = [
    "text-blue-400",
    "text-purple-400",
    "text-pink-400",
    "text-green-400",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const skills = [
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "Tailwind CSS",
    "Node.js",
    "MySQL",
  ];

  const projects = [
    {
      title: "Responsive Dashboard UI",
      desc: "React and Tailwind based responsive dashboard with sidebar, cards, tables, and clean layout.",
      tech: "React, Tailwind CSS",
    },
    {
      title: "Node.js API with MySQL",
      desc: "Backend API using Node.js and Express with MySQL database connection and CRUD flow.",
      tech: "Node.js, Express, MySQL",
    },
    {
      title: "Portfolio Website",
      desc: "Modern animated portfolio website to show skills, education, projects, and contact details.",
      tech: "React, Tailwind CSS, Framer Motion",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    // <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
    // <div
    //   onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
    //   className="relative min-h-screen bg-slate-950 text-white overflow-hidden bg-gradient-to-r"
    // >
    <div
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      className="relative min-h-screen text-white overflow-hidden bg-gradient-to-r from-blue-900 via-purple-900 to-slate-950 bg-[length:200%_200%] animate-[gradientMove_6s_ease_infinite]"
    >
      <div className="absolute inset-0  z-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:45px_45px] opacity-30"></div>

      <div className="absolute top-20 left-20 w-72 h-72   z-0bg-blue-500/20 rounded-full blur-3xl animate-[floatOne_7s_ease-in-out_infinite]"></div>

      <div className="absolute bottom-20 right-20 w-80 h-80  z-0 bg-purple-500/20 rounded-full blur-3xl animate-[floatTwo_9s_ease-in-out_infinite]"></div>
      <div
        className="pointer-events-none fixed z-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl transition-all duration-100"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
        }}
      ></div>
      {/* <nav className="sticky top-0 z-50 bg-slate-950/80 border-b border-white/10"> */}
      <nav className="relative z-10 sticky top-0 bg-slate-950/70">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold flex">
            {name.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: -20 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: [-20, 0, 0, -20],
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.15,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
                className={`inline-block ${colors[index % colors.length]}`}
              >
                {letter}
              </motion.span>
            ))}

            <motion.span
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 2,
                delay: name.length * 0.15,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="text-blue-400"
            >
              .
            </motion.span>
          </h1>


          {/* <div className="hidden md:flex gap-4 text-sm">
  {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
    <a
      key={item}
      href={`#${item.toLowerCase()}`}
      className="no-underline relative px-5 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 font-semibold backdrop-blur-md overflow-hidden group transition-all duration-300 hover:text-white hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] hover:-translate-y-1"
    >
      <span className="relative z-10">{item}</span>
    </a>
  ))}
</div> */}
          <div className="hidden md:flex items-center gap-3 text-sm">
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="no-underline w-28 text-center relative px-3 py-2 rounded-full bg-white/5 border border-white/20 text-blue-400 font-semibold backdrop-blur-md overflow-hidden group transition-all duration-300 hover:text-white hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] hover:-translate-y-1"
              >
                <span className="relative z-10">{item}</span>
              </a>
            ))}
          </div>

          {/* <a href="#contact" className="rounded-full bg-blue-500 px-5 py-2 text-sm text-white hover:bg-blue-300 font-semibold">
            Hire Me
          </a> */}

          {/* <a href="#contact" className="buttonview relative inline-block px-6 py-3 font-semibold text-white bg-blue-500 rounded-lg overflow-hidden group whitespace-nowrap">

          
            <span className="relative z-10">Hire Me</span>



          </a> */}

          <a
            href="#contact"
            className="buttonview relative inline-block px-6 py-3 font-semibold text-white bg-blue-500 rounded-lg overflow-hidden whitespace-nowrap"
          >
            <span className="relative z-10">Hire Me</span>

            {/* Drip elements */}
            <span className="drip"></span>
            <span className="drip delay-1"></span>
            <span className="drip delay-2"></span>
          </a>
        </div>
      </nav>

      <section id="home" className=" relative z-10 max-w-6xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <p className="text-blue-400 font-semibold mb-3">Hi, I am</p>

          {/* <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Pounraj
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Full Stack Developer
            </span>
          </h2> */}

          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Pounraj

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              {roles[roleIndex].split("").map((letter, index) => (
                <motion.span
                  key={`${roleIndex}-${index}`}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="inline-block"
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </span>
          </h2>

          <p className="mt-6 text-slate-300 text-base md:text-lg leading-8 max-w-xl">
            I am a BCA graduate from JP College, Ayikudi. I am from Athisayapuram.
            I build responsive web applications using React.js, Tailwind CSS, Node.js and MySQL.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-full bg-blue-500 px-6 py-3 font-semibold  text-white hover:bg-blue-300">
              View Projects
            </a>

            <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold flex items-center gap-2">
              <span>✉️</span> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* <div className="w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-7xl md:text-8xl font-extrabold">
              Poun
            </div>
          </div> */}
          <div className="w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-7xl md:text-8xl font-extrabold">

              {text.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    delay: index * 0.3,
                    duration: 0.4,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className={`inline-block ${colorss[index % colorss.length]}`}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute -bottom-4 left-4 md:left-12 bg-white/10 border border-white/10 rounded-2xl p-4"
          >
            <p className="text-sm text-slate-300">Available for</p>
            <p className="font-bold text-blue-300">Frontend / Full Stack Role</p>
          </motion.div>
        </motion.div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-5 py-16 relative z-10">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-3xl bg-white/5 border border-white/10 p-7">
            <h3 className="text-2xl font-bold mb-4">About Me</h3>
            <p className="text-slate-300 leading-8">
              I am a passionate Full Stack Developer with knowledge in frontend and backend technologies.
              I like creating clean UI, responsive layouts, API integration, and database connected applications.
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-7 space-y-4">
            <div className="flex gap-3 text-slate-300">📍 Athisayapuram</div>
            <div className="flex gap-3 text-slate-300">💻 Full Stack Developer</div>
            <div className="flex gap-3 text-slate-300">⬇️ Resume Available</div>
          </div>
        </motion.div>
      </section>

      <section id="skills" className="max-w-6xl mx-auto px-5 py-16 relative z-10">
        <h3 className="text-3xl font-bold mb-8">Skills</h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <motion.div
              key={skill}
              whileHover={{ scale: 1.05, y: -5 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-5 text-center font-semibold"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div whileHover={{ y: -8 }} className="rounded-3xl bg-white/5 border border-white/10 p-7">
            <span className="text-3xl">🎨</span>
            <h4 className="text-xl font-bold mt-4 mb-2">Frontend</h4>
            <p className="text-slate-300">Responsive UI with React, HTML, CSS, Bootstrap and Tailwind CSS.</p>
          </motion.div>

          <motion.div whileHover={{ y: -8 }} className="rounded-3xl bg-white/5 border border-white/10 p-7">
            <span className="text-3xl">🖥️</span>
            <h4 className="text-xl font-bold mt-4 mb-2">Backend</h4>
            <p className="text-slate-300">Node.js API development using Express and clean backend logic.</p>
          </motion.div>

          <motion.div whileHover={{ y: -8 }} className="rounded-3xl bg-white/5 border border-white/10 p-7">
            <span className="text-3xl">🗄️</span>
            <h4 className="text-xl font-bold mt-4 mb-2">Database</h4>
            <p className="text-slate-300">MySQL database design, queries, and API database connection.</p>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="max-w-6xl mx-auto px-5 py-16 relative z-10">
        <h3 className="text-3xl font-bold mb-8">Projects</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-white/5 border border-white/10 p-6"
            >
              <h4 className="text-xl font-bold mb-3">{project.title}</h4>
              <p className="text-slate-300 leading-7 mb-4">{project.desc}</p>
              <span className="inline-block rounded-full bg-blue-500/10 text-blue-300 px-4 py-2 text-sm">
                {project.tech}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16 relative z-10">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-8">
          <h3 className="text-3xl font-bold mb-4">Education</h3>
          <p className="text-xl font-semibold">BCA - Bachelor of Computer Applications</p>
          <p className="text-slate-300 mt-2">JP College, Ayikudi</p>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-5 py-16 pb-24 relative z-10">
        <div className="rounded-3xl bg-white/5 border border-white/10 p-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Contact Me</h3>

          <p className="text-slate-300 mb-8">
            Interested to work together? Contact me for frontend or full stack development opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919344747086"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold gap-2"
            >
              📞 Call
            </a>

            <a
              href="https://wa.me/919344747086"
              target="_blank"
              rel="noopener noreferrer"
              className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_0_12px_rgba(34,197,94,0.18)] hover:scale-110 transition"
            >
              <i className="bi bi-whatsapp text-white text-4xl"></i>
            </a>
            <a href="#" className="rounded-full border border-white/20 px-6 py-3 font-semibold">
              GitHub
            </a>

            <a href="#" className="rounded-full border border-white/20 px-6 py-3 font-semibold">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}