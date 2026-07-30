import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HeroImage from "./components/HeroImage";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <HeroImage />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
};

export default App;
