import Hero from "@/components/hero/Hero";
import MetroLine from "@/components/MetroLine";
import Services from "@/components/sections/Services";
import Manifesto from "@/components/sections/Manifesto";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Tools from "@/components/sections/Tools";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main id="contenido">
      {/* Todo lo que está dentro de este contenedor puede tener estaciones [data-station];
          MetroLine las une en orden de aparición. */}
      <div className="relative">
        <MetroLine />
        <Hero />
        <Services />
        <Manifesto />
        <Projects />
        <Process />
        <div className="h-[clamp(80px,12vh,140px)]" />
      </div>
      <Tools />
      <Contact />
      <Footer />
    </main>
  );
}
