import GitHub from "./GitHub";
import LinkedIn from "./LinkedIn";
import Moon from "./Moon";
const NavBar = () => {
  return (
    <>
      <div className="sticky top-0 mt-3 flex flex-row items-center justify-start gap-4 bg-white p-4 pt-2">
        <button className="cursor-pointer font-medium text-orange-600">
          about
        </button>
        <button className="cursor-pointer font-medium text-black transition-colors duration-150 hover:text-blue-600">
          exp.
        </button>
        <span className="text-black transition-colors duration-150 hover:text-blue-600">
          <LinkedIn />
        </span>
        <span className="text-black transition-colors duration-150 hover:text-blue-600">
          <GitHub />
        </span>
        <span className="text-black transition-colors duration-150 hover:text-blue-600">
          <Moon />
        </span>
      </div>
    </>
  );
};

export default NavBar;
