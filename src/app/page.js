import Image from "next/image";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
export default function Home() {
  return (
  <>
    <Hero />
    <About />
    <Research />
    <Projects />
  </>
  );
}
