import React from "react";
import { LogOut } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-xl shadow-md border-b border-indigo-100 p-4">
      <div className="flex flex-col sm:flex-row sm:justify-end items-center gap-3">
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 
          bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold 
          rounded-xl shadow-md hover:shadow-lg hover:scale-105 
          transition-all duration-300 ease-in-out">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
