import Image from "next/image";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import ContactMe from "@/components/ContactMe";
export default function Home() {
  return (
  <>
    <Hero />
    <About />
    <Research />
    <Projects />
    <ContactMe />
  </>
  );
}
