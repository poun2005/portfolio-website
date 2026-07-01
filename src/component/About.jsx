import { User, MapPin, GraduationCap, Briefcase } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Get to know more about my background, education and passion for
            web development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>

            <h3 className="text-3xl font-bold mb-6">
              Full Stack Developer
            </h3>

            <p className="text-slate-400 leading-8">
              I'm <span className="text-cyan-400 font-semibold">Pounraj</span>,
              a passionate Full Stack Developer with a strong foundation in
              React.js, JavaScript, Tailwind CSS, Node.js, Express.js and
              MySQL.
            </p>

            <p className="text-slate-400 leading-8 mt-6">
              I enjoy building modern, responsive and user-friendly web
              applications. My goal is to join a professional development team,
              improve my technical skills and contribute to real-world projects.
            </p>

          </div>

          {/* Right */}
          <div className="grid sm:grid-cols-2 gap-6">

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400 transition">

              <User className="text-cyan-400 mb-4" size={35} />

              <h3 className="text-xl font-semibold mb-2">
                Name
              </h3>

              <p className="text-slate-400">
                Pounraj
              </p>

            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400 transition">

              <MapPin className="text-cyan-400 mb-4" size={35} />

              <h3 className="text-xl font-semibold mb-2">
                Location
              </h3>

              <p className="text-slate-400">
                Tenkasi, Tamil Nadu
              </p>

            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400 transition">

              <GraduationCap
                className="text-cyan-400 mb-4"
                size={35}
              />

              <h3 className="text-xl font-semibold mb-2">
                Education
              </h3>

              <p className="text-slate-400">
                Bachelor of Computer Applications
              </p>

            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400 transition">

              <Briefcase
                className="text-cyan-400 mb-4"
                size={35}
              />

              <h3 className="text-xl font-semibold mb-2">
                Experience
              </h3>

              <p className="text-slate-400">
                Fresher
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;