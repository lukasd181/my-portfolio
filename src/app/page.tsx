import AboutMe from "@/components/AboutMe";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      <AboutMe />
      <Experience />
    </div>
  );
}
