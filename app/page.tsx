import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Technologies from "@/components/Technologies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionProgress from "@/components/SectionProgress";
import ScrollSparks from "@/components/ScrollSparks";
import SectionEntrance from "@/components/SectionEntrance";
import SmoothScroll from "@/components/SmoothScroll";
import BackgroundOrnaments from "@/components/BackgroundOrnaments";

export default function Home() {
  return (
    <main className="site-canvas relative isolate overflow-hidden text-white">
      <SmoothScroll />
      <Navbar />
      <SectionProgress />
      <ScrollSparks />
      <SectionEntrance />
      <BackgroundOrnaments />
      <div className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Services />
        <Process />
        <Technologies />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
