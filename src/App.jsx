// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import Numbers from './component/Example'
// import WeatherContext from './component/Weather'
// import Portfolio from './component/portfolio'
// import Navbar from './component/Navbar'


// function App() {
//   return (


//      <Navbar/>
//   );
// }

// export default App;
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import About from "./component/About";
import Skills from "./component/Skills";
import Projects from "./component/Projects";
import Education from "./component/Education";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import FloatingWhatsapp from "./component/FloatingWhatsapp";

function App() {
  return (
    <div className="bg-slate-950 text-white scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <FloatingWhatsapp/>
      <Footer />
    </div>
  );
}

export default App;