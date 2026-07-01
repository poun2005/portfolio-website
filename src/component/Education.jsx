import { GraduationCap, Award } from "lucide-react";

const Education = () => {
  return (
    <section
      id="education"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Education & <span className="text-cyan-400">Certification</span>
          </h2>

          <p className="text-slate-400 mt-5">
            My academic background and professional learning journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Education Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition duration-300">

            <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6">
              <GraduationCap
                size={32}
                className="text-cyan-400"
              />
            </div>

            <h3 className="text-2xl font-bold">
              Bachelor of Computer Applications
            </h3>

            <p className="text-cyan-400 mt-3">
              JP College of Arts and Science
            </p>

            <p className="text-slate-400 mt-4">
              Ayikudi, Tamil Nadu
            </p>

            <p className="text-slate-500 mt-2">
              2022 - 2025
            </p>

            <p className="text-slate-400 mt-6 leading-7">
              Successfully completed BCA with a strong foundation in
              programming, web development, databases and software
              development concepts.
            </p>

          </div>

          {/* Certification Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 transition duration-300">

            <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6">
              <Award
                size={32}
                className="text-cyan-400"
              />
            </div>

            <h3 className="text-2xl font-bold">
              Full Stack Web Development
            </h3>

            <p className="text-cyan-400 mt-3">
              Qbatzclay
            </p>

            <p className="text-slate-400 mt-6 leading-7">
              Completed Full Stack Web Development training covering
              HTML, CSS, JavaScript, React.js, Node.js, Express.js,
              MySQL, REST APIs, Git and GitHub with hands-on project
              experience.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;