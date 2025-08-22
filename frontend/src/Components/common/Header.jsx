import React from "react";

const Header = () => {
  return (
    <header className="w-full bg-gray-100 shadow-md p-4">
      <div className="flex flex-col sm:flex-row sm:justify-end items-center gap-2">
        <button className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition duration-300">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
