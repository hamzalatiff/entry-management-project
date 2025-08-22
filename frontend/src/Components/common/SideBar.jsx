import React, { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Users, Menu, X } from "lucide-react";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="md:hidden flex items-center justify-between bg-indigo-600 text-white p-4 shadow-md">
        <span className="font-bold text-lg">My Dashboard</span>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:block`}
      >
        <div className="p-6 text-2xl font-bold border-b bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center">
          My Dashboard
        </div>

        <nav className="flex-1 p-6 flex flex-col justify-between">
          <ul className="flex flex-col gap-4">

          <Link to="/layout/dashBoardOverview">
              <li className="flex items-center gap-4 p-3 rounded-lg hover:bg-indigo-100 cursor-pointer transition-all">
                <Users className="text-indigo-600" />
                <span className="font-medium text-gray-700">Dashboard</span>
              </li>
            </Link>

            <Link to="/layout/addUser">
              <li className="flex items-center gap-4 p-3 rounded-lg hover:bg-indigo-100 cursor-pointer transition-all">
                <UserPlus className="text-indigo-600" />
                <span className="font-medium text-gray-700">Create Users</span>
              </li>
            </Link>

            <Link to="/layout/totalUser">
              <li className="flex items-center gap-4 p-3 rounded-lg hover:bg-indigo-100 cursor-pointer transition-all">
                <Users className="text-indigo-600" />
                <span className="font-medium text-gray-700">All Users</span>
              </li>
            </Link>


           <Link to="/layout/exports">
              <li className="flex items-center gap-4 p-3 rounded-lg hover:bg-indigo-100 cursor-pointer transition-all">
                <Users className="text-indigo-600" />
                <span className="font-medium text-gray-700">Reports</span>
              </li>
            </Link>

          
             


              
              
          </ul>

         
        </nav>
      </aside>
    </>
  );
};

export default SideBar;
