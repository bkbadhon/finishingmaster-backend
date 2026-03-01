import React from "react";

const Topbar = ({ setOpen }) => {
  return (
    <div className="bg-white shadow px-6 py-4 flex items-center justify-between">
      <button
        className="md:hidden text-green-700 text-2xl"
        onClick={() => setOpen((prev) => !prev)}
      >
        ☰
      </button>

      <h1 className="text-xl text-center font-semibold text-gray-800 w-80 sm:w-full">
  Finishing Master Industries & Production Hub
</h1>

      <div className="w-8 h-8 bg-green-600 rounded-full"></div>
    </div>
  );
};

export default Topbar;