import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Certificates from "@/sections/Certificates";
import Resume from "@/sections/Resume";
import Achievements from "@/sections/Achievements";
import Experience from "@/sections/Experience";
import Hackathons from "@/sections/Hackathons";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-glow-cyan/30 overflow-hidden pt-24 lg:pt-28">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Resume />
      <Achievements />
      <Experience />
      <Hackathons />
      <Contact />
      <Footer />
    </main>
  );
}
