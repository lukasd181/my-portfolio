"use client";
import GitHub from "./GitHub";
import LinkedIn from "./LinkedIn";
import Moon from "./Moon";

const WebNavBar = () => {
  return (
    <>
      <div className="flex flex-col justify-start p-4 pb-0">
        <h1 className="text-[24px]">
          hung duong{" "}
          <span className="text-sm text-gray-400 font-normal">
            {" "}
            [:hung zuong]
          </span>
        </h1>
        <p className="text-gray-500">software engineer</p>
      </div>
      <div className="sticky top-0 mt-3 flex flex-row items-center justify-start gap-4 border-t border-gray-300 bg-white p-4">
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

export default WebNavBar;
