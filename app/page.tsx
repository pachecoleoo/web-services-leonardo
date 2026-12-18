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
import { siteDescription, siteName, siteUrl } from "@/lib/seo";

export default function Home() {
  const structuredData = siteUrl
    ? {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: siteName,
        url: siteUrl,
        description: siteDescription,
        areaServed: { "@type": "Country", name: "Argentina" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios digitales",
          itemListElement: [
            { "@type": "OfferCatalog", name: "Diseño y desarrollo de sitios web" },
            { "@type": "OfferCatalog", name: "Desarrollo de sistemas a medida" },
            { "@type": "OfferCatalog", name: "Marketing web, experiencia de usuario y SEO" },
          ],
        },
      }
    : null;

  return (
    <main className="site-canvas relative isolate overflow-hidden text-white">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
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
