import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Cases from "@/components/Cases";
import WidgetsSection from "@/components/WidgetsSection";
import Skills from "@/components/Skills";
import Certs from "@/components/Certs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#0A0F1E", color: "#F0F4FF", overflowX: "hidden" }}>
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Cases />
      <WidgetsSection />
      <Skills />
      <Certs />
      <Contact />
      <Footer />
    </main>
  );
}
