import AboutMe from "@/components/AboutMe";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      <AboutMe />
      <Experience />
      <Projects />
    </div>
  );
}
