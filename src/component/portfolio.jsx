
// import React from "react";
// import { motion } from "framer-motion";
// import {
//   Github,
//   Linkedin,
//   Mail,
//   MapPin,
//   Phone,
//   Download,
//   Code2,
//   Database,
//   Server,
//   Palette,
// } from "lucide-react";

// export default function Portfolio() {
//   const skills = [
//     "React.js",
//     "JavaScript",
//     "HTML",
//     "CSS",
//     "Bootstrap",
//     "Tailwind CSS",
//     "Node.js",
//     "MySQL",
//   ];

//   const projects = [
//     {
//       title: "Responsive Dashboard UI",
//       desc: "React and Tailwind based responsive dashboard with sidebar, cards, tables, and clean layout.",
//       tech: "React, Tailwind CSS",
//     },
//     {
//       title: "Node.js API with MySQL",
//       desc: "Backend API using Node.js and Express with MySQL database connection and CRUD flow.",
//       tech: "Node.js, Express, MySQL",
//     },
//     {
//       title: "Portfolio Website",
//       desc: "Modern animated portfolio website to show skills, education, projects, and contact details.",
//       tech: "React, Tailwind CSS, Framer Motion",
//     },
//   ];

//   const fadeUp = {
//     hidden: { opacity: 0, y: 35 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
//       <div className="fixed inset-0 -z-10">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl" />
//         <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
//       </div>

//       <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
//         <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
//           <h1 className="text-xl font-bold tracking-wide">
//             Pounraj<span className="text-blue-400">.</span>
//           </h1>
//           <div className="hidden md:flex items-center gap-7 text-sm text-slate-300">
//             <a href="#home" className="hover:text-blue-400">Home</a>
//             <a href="#about" className="hover:text-blue-400">About</a>
//             <a href="#skills" className="hover:text-blue-400">Skills</a>
//             <a href="#projects" className="hover:text-blue-400">Projects</a>
//             <a href="#contact" className="hover:text-blue-400">Contact</a>
//           </div>
//           <a
//             href="#contact"
//             className="rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold hover:bg-blue-600 transition"
//           >
//             Hire Me
//           </a>
//         </div>
//       </nav>

//       <section id="home" className="max-w-6xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
//         <motion.div initial="hidden" animate="show" variants={fadeUp}>
//           <p className="text-blue-400 font-semibold mb-3">Hi, I am</p>
//           <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
//             Pounraj
//             <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
//               Full Stack Developer
//             </span>
//           </h2>
//           <p className="mt-6 text-slate-300 text-base md:text-lg leading-8 max-w-xl">
//             I am a BCA graduate from JP College, Ayikudi. I am from Athisayapuram. I build responsive web applications using React.js, Tailwind CSS, Node.js and MySQL.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-4">
//             <a href="#projects" className="rounded-full bg-blue-500 px-6 py-3 font-semibold hover:bg-blue-600 transition shadow-lg shadow-blue-500/20">
//               View Projects
//             </a>
//             <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition flex items-center gap-2">
//               <Mail size={18} /> Contact Me
//             </a>
//           </div>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
//           animate={{ opacity: 1, scale: 1, rotate: 0 }}
//           transition={{ duration: 0.7 }}
//           className="relative"
//         >
//           <div className="w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1 shadow-2xl shadow-blue-500/20">
//             <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-7xl md:text-8xl font-extrabold">
//               P
//             </div>
//           </div>
//           <motion.div
//             animate={{ y: [0, -12, 0] }}
//             transition={{ repeat: Infinity, duration: 3 }}
//             className="absolute -bottom-4 left-4 md:left-12 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl"
//           >
//             <p className="text-sm text-slate-300">Available for</p>
//             <p className="font-bold text-blue-300">Frontend / Full Stack Role</p>
//           </motion.div>
//         </motion.div>
//       </section>

//       <section id="about" className="max-w-6xl mx-auto px-5 py-16">
//         <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="grid md:grid-cols-3 gap-6">
//           <div className="md:col-span-2 rounded-3xl bg-white/5 border border-white/10 p-7">
//             <h3 className="text-2xl font-bold mb-4">About Me</h3>
//             <p className="text-slate-300 leading-8">
//               I am a passionate Full Stack Developer with knowledge in frontend and backend technologies. I like creating clean UI, responsive layouts, API integration, and database connected applications.
//             </p>
//           </div>
//           <div className="rounded-3xl bg-white/5 border border-white/10 p-7 space-y-4">
//             <div className="flex items-center gap-3 text-slate-300"><MapPin size={18} className="text-blue-400" /> Athisayapuram</div>
//             <div className="flex items-center gap-3 text-slate-300"><Code2 size={18} className="text-blue-400" /> Full Stack Developer</div>
//             <div className="flex items-center gap-3 text-slate-300"><Download size={18} className="text-blue-400" /> Resume Available</div>
//           </div>
//         </motion.div>
//       </section>

//       <section id="skills" className="max-w-6xl mx-auto px-5 py-16">
//         <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
//           <h3 className="text-3xl font-bold mb-8">Skills</h3>
//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//             {skills.map((skill) => (
//               <motion.div
//                 key={skill}
//                 whileHover={{ scale: 1.05, y: -5 }}
//                 className="rounded-2xl bg-white/5 border border-white/10 p-5 text-center font-semibold hover:border-blue-400/60 transition"
//               >
//                 {skill}
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </section>

//       <section className="max-w-6xl mx-auto px-5 py-16">
//         <div className="grid md:grid-cols-3 gap-6">
//           <motion.div whileHover={{ y: -8 }} className="rounded-3xl bg-white/5 border border-white/10 p-7">
//             <Palette className="text-blue-400 mb-4" size={34} />
//             <h4 className="text-xl font-bold mb-2">Frontend</h4>
//             <p className="text-slate-300">Responsive UI with React, HTML, CSS, Bootstrap and Tailwind CSS.</p>
//           </motion.div>
//           <motion.div whileHover={{ y: -8 }} className="rounded-3xl bg-white/5 border border-white/10 p-7">
//             <Server className="text-blue-400 mb-4" size={34} />
//             <h4 className="text-xl font-bold mb-2">Backend</h4>
//             <p className="text-slate-300">Node.js API development using Express and clean backend logic.</p>
//           </motion.div>
//           <motion.div whileHover={{ y: -8 }} className="rounded-3xl bg-white/5 border border-white/10 p-7">
//             <Database className="text-blue-400 mb-4" size={34} />
//             <h4 className="text-xl font-bold mb-2">Database</h4>
//             <p className="text-slate-300">MySQL database design, queries, and API database connection.</p>
//           </motion.div>
//         </div>
//       </section>

//       <section id="projects" className="max-w-6xl mx-auto px-5 py-16">
//         <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
//           <h3 className="text-3xl font-bold mb-8">Projects</h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             {projects.map((project) => (
//               <motion.div
//                 key={project.title}
//                 whileHover={{ y: -8 }}
//                 className="rounded-3xl bg-white/5 border border-white/10 p-6 hover:border-blue-400/60 transition"
//               >
//                 <h4 className="text-xl font-bold mb-3">{project.title}</h4>
//                 <p className="text-slate-300 leading-7 mb-4">{project.desc}</p>
//                 <span className="inline-block rounded-full bg-blue-500/10 text-blue-300 px-4 py-2 text-sm">
//                   {project.tech}
//                 </span>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </section>

//       <section className="max-w-6xl mx-auto px-5 py-16">
//         <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-8">
//           <h3 className="text-3xl font-bold mb-4">Education</h3>
//           <p className="text-xl font-semibold">BCA - Bachelor of Computer Applications</p>
//           <p className="text-slate-300 mt-2">JP College, Ayikudi</p>
//         </motion.div>
//       </section>

//       <section id="contact" className="max-w-6xl mx-auto px-5 py-16 pb-24">
//         <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="rounded-3xl bg-white/5 border border-white/10 p-8 text-center">
//           <h3 className="text-3xl font-bold mb-4">Contact Me</h3>
//           <p className="text-slate-300 mb-8">Interested to work together? Contact me for frontend or full stack development opportunities.</p>
//           <div className="flex flex-wrap justify-center gap-4">
//             <a href="mailto:yourmail@gmail.com" className="rounded-full bg-blue-500 px-6 py-3 font-semibold hover:bg-blue-600 transition flex items-center gap-2">
//               <Mail size={18} /> Email
//             </a>
//             <a href="tel:+910000000000" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition flex items-center gap-2">
//               <Phone size={18} /> Phone
//             </a>
//             <a href="#" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition flex items-center gap-2">
//               <Github size={18} /> GitHub
//             </a>
//             <a href="#" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition flex items-center gap-2">
//               <Linkedin size={18} /> LinkedIn
//             </a>
//           </div>
//         </motion.div>
//       </section>
//     </div>
//   );
// }

import React from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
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
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <nav className="sticky top-0 z-50 bg-slate-950/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">
            Pounraj<span className="text-blue-400">.</span>
          </h1>

          <div className="hidden md:flex gap-7 text-sm text-slate-300">
            <a href="#home" className="hover:text-blue-400">Home</a>
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#skills" className="hover:text-blue-400">Skills</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </div>

          <a href="#contact" className="rounded-full bg-blue-500 px-5 py-2 text-sm text-white hover:bg-blue-300 font-semibold">
            Hire Me
          </a>
        </div>
      </nav>

      <section id="home" className="max-w-6xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <p className="text-blue-400 font-semibold mb-3">Hi, I am</p>

          <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Pounraj
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Full Stack Developer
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
          <div className="w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-7xl md:text-8xl font-extrabold">
              P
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

      <section id="about" className="max-w-6xl mx-auto px-5 py-16">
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

      <section id="skills" className="max-w-6xl mx-auto px-5 py-16">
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

      <section className="max-w-6xl mx-auto px-5 py-16">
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

      <section id="projects" className="max-w-6xl mx-auto px-5 py-16">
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

      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-8">
          <h3 className="text-3xl font-bold mb-4">Education</h3>
          <p className="text-xl font-semibold">BCA - Bachelor of Computer Applications</p>
          <p className="text-slate-300 mt-2">JP College, Ayikudi</p>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-5 py-16 pb-24">
        <div className="rounded-3xl bg-white/5 border border-white/10 p-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Contact Me</h3>

          <p className="text-slate-300 mb-8">
            Interested to work together? Contact me for frontend or full stack development opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:yourmail@gmail.com" className="rounded-full bg-blue-500 px-6 py-3 font-semibold flex gap-2">
              ✉️ Email
            </a>

            {/* <a href="tel:+910000000000" className="rounded-full border border-white/20 px-6 py-3 font-semibold flex gap-2">
              📞 Phone
            </a> */}

            <a
              href="https://wa.me/919344747086"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold flex gap-2"
            >
              💬 WhatsApp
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