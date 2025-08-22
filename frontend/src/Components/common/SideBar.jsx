import React, { useState } from "react";
import { NavLink } from "react-router-dom"; // NavLink for active state
import {
  UserPlus,
  Users,
  Menu,
  X,
  BarChart3,
  LayoutDashboard,
} from "lucide-react";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 shadow-lg">
        <span className="font-extrabold text-lg tracking-wide">
          My Dashboard
        </span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-72 
        bg-white/80 backdrop-blur-xl
        border-r border-indigo-100 shadow-2xl z-50 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static md:block`}
      >
        {/* Logo / Header */}
        <div className="p-6 text-2xl font-extrabold border-b bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center tracking-wide shadow-md rounded-br-3xl">
          My Dashboard
        </div>

        {/* Nav */}
        <nav className="flex-1 p-6 flex flex-col justify-between">
          <ul className="flex flex-col gap-4">
            {/* Dashboard */}
            <NavLink
              to="/layout/dashBoardOverview"
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-xl transition-all duration-300 cursor-pointer
                ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                    : "bg-white hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white shadow-sm"
                }`
              }
            >
              <LayoutDashboard
                className="text-indigo-600 group-hover:text-white"
              />
              <span className="font-semibold tracking-wide">Dashboard</span>
            </NavLink>

            {/* Create User */}
            <NavLink
              to="/layout/addUser"
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-xl transition-all duration-300 cursor-pointer
                ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                    : "bg-white hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white shadow-sm"
                }`
              }
            >
              <UserPlus className="text-indigo-600 group-hover:text-white" />
              <span className="font-semibold tracking-wide">Create Users</span>
            </NavLink>

            {/* All Users */}
            <NavLink
              to="/layout/totalUser"
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-xl transition-all duration-300 cursor-pointer
                ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                    : "bg-white hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white shadow-sm"
                }`
              }
            >
              <Users className="text-indigo-600 group-hover:text-white" />
              <span className="font-semibold tracking-wide">All Users</span>
            </NavLink>

            {/* Reports */}
            <NavLink
              to="/layout/export"
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-xl transition-all duration-300 cursor-pointer
                ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                    : "bg-white hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 hover:text-white shadow-sm"
                }`
              }
            >
              <BarChart3 className="text-indigo-600 group-hover:text-white" />
              <span className="font-semibold tracking-wide">Reports</span>
            </NavLink>
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default SideBar;
