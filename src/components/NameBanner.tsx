"use client";
const NameBanner = () => {
  return (
    <>
      <div className="flex flex-col justify-start p-4 pb-4 border-b border-gray-300">
        <h1 className="text-[24px]">
          hung duong{" "}
          <span className="text-sm text-gray-400 font-normal">
            {" "}
            [:hung zuong]
          </span>
        </h1>
        <p className="text-gray-500">software engineer</p>
      </div>
    </>
  );
};

export default NameBanner;
