import AboutMe from "./AboutMe";
import Experience from "./Experience";

const MainPage = () => {
  return (
    <div className="flex flex-col gap-12">
      <AboutMe />
      <Experience />
    </div>
  );
};

export default MainPage;
