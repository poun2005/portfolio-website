import { Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white py-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Left */}

          <div>

            <h2 className="text-2xl font-bold">
              <span className="text-cyan-400">P</span>ounraj
            </h2>

            <p className="text-slate-400 mt-2">
              Full Stack Developer
            </p>

          </div>

          {/* Center */}

          <div className="flex gap-6 text-slate-400">

            <a href="#home" className="hover:text-cyan-400 transition">
              Home
            </a>

            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-cyan-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>

          </div>

          {/* Right */}

          <button
            onClick={scrollTop}
            className="w-12 h-12 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black flex items-center justify-center transition"
          >
            <ArrowUp size={22} />
          </button>

        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center">

          <p className="text-slate-400 flex justify-center items-center gap-2 flex-wrap">
            © {new Date().getFullYear()} Pounraj. Made with
            <Heart
              size={18}
              className="text-red-500 fill-red-500"
            />
            using React & Tailwind CSS.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;