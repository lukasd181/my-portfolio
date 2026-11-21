"use client";
import GitHub from "./GitHub";
import LinkedIn from "./LinkedIn";
import Moon from "./Moon";

const WebNavBar = () => {
  return (
    <>
      <div className="flex flex-col justify-start p-4 pb-0">
        <h1 className="text-[24px]">hung duong</h1>
        <p>[:hung zuong]</p>
      </div>
      <div className="sticky top-0 flex flex-row items-center justify-start gap-4 bg-white p-4">
        <button>about</button>
        <button>exp.</button>
        <LinkedIn />
        <GitHub />
        <Moon />
      </div>
    </>
  );
};

export default WebNavBar;
