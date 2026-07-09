import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-slate-400 mt-4">
            Let's build something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <div>

            <h3 className="text-3xl font-bold mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-5 bg-slate-950 border border-slate-800 p-5 rounded-xl">

                <Mail className="text-cyan-400" size={30} />

                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-slate-400">
                    pounraj704@gmail.com
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5 bg-slate-950 border border-slate-800 p-5 rounded-xl">

                <Phone className="text-cyan-400" size={30} />

                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-slate-400">
                    +91 9344747086
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5 bg-slate-950 border border-slate-800 p-5 rounded-xl">

                <MapPin className="text-cyan-400" size={30} />

                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-slate-400">
                    Tenkasi, Tamil Nadu
                  </p>
                </div>

              </div>

            </div>

            {/* Social Icons */}

            <div className="flex gap-5 mt-10">

             <a
  href="https://github.com/poun2005/portfolio-website"
  className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition"
>
  <FaGithub size={22} />
</a>

<a
  href="https://www.linkedin.com/in/pounraj-s-270323280/"
  className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition"
>
  <FaLinkedin size={22} />
</a>
            </div>

          </div>

          {/* Right Side */}

          <form className="bg-slate-950 border border-slate-800 rounded-3xl p-8">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full mb-5 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full mb-5 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 resize-none"
            ></textarea>

            <button
              className="mt-6 bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition"
            >
              <Send size={18} />
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;