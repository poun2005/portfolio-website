import { ArrowRight, Download, Code2, Database, Laptop } from "lucide-react";
import Poun from "../assets/poun.jpeg"

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-[140px] top-20 -left-20"></div>
      <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-[140px] bottom-10 -right-20"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-cyan-400 text-lg font-semibold mb-4">
             Hello, I'm
          </p>

          <h1 className=" mt-13 text-5xl md:text-7xl font-black leading-tight">
            Pounraj
          </h1>

          <h2 className="text-2xl md:text-3xl mt-6 text-slate-300 font-semibold">
            Frontend Developer
          </h2>

          <p className="mt-8 text-slate-400 leading-8 max-w-xl">
            Motivated Frontend Developer with strong knowledge in React,
            JavaScript, Tailwind CSS, Node.js, Express.js and MySQL.
            Passionate about building responsive, user-friendly web applications
            and continuously learning modern technologies.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="#projects"
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black px-7 py-3 rounded-full font-bold transition"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="/Poun_resume.pdf"
              className="flex items-center gap-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-7 py-3 rounded-full font-bold transition"
            >
              <Download size={18} />
              Resume
            </a>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-4 mt-12">

            <div className="bg-slate-900 border border-slate-800 px-5 py-3 rounded-xl flex items-center gap-3">
              <Laptop className="text-cyan-400" />
              <span>React.js</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 px-5 py-3 rounded-xl flex items-center gap-3">
              <Code2 className="text-cyan-400" />
              <span>Tailwind CSS</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 px-5 py-3 rounded-xl flex items-center gap-3">
              <Database className="text-cyan-400" />
              <span>Node & MySQL</span>
            </div>

          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-cyan-500 blur-3xl opacity-20"></div>

            <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full border-4 border-cyan-500 overflow-hidden bg-slate-900 flex items-center justify-center">

              {/* Replace this with your image later */}
              <img
                src={Poun}
                alt="Pounraj"
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;