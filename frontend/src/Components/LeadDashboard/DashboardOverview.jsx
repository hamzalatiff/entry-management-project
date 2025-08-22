import React from "react";
import { Users, UserCheck, BookOpen } from "lucide-react"; // Icons

const DashboardOverview = () => {
  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 min-h-screen">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-8 tracking-tight">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-gradient-to-r from-indigo-500 to-blue-700 p-6 rounded-2xl shadow-xl text-white flex items-center justify-between hover:scale-105 transition-transform duration-300">
          <div>
            <h2 className="text-sm font-medium opacity-90">Total Students</h2>
            <p className="text-4xl font-bold mt-2">120</p>
          </div>
          <Users size={46} className="opacity-90" />
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 rounded-2xl shadow-xl text-white flex items-center justify-between hover:scale-105 transition-transform duration-300">
          <div>
            <h2 className="text-sm font-medium opacity-90">Interns</h2>
            <p className="text-4xl font-bold mt-2">45</p>
          </div>
          <UserCheck size={46} className="opacity-90" />
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-fuchsia-600 p-6 rounded-2xl shadow-xl text-white flex items-center justify-between hover:scale-105 transition-transform duration-300">
          <div>
            <h2 className="text-sm font-medium opacity-90">Training</h2>
            <p className="text-4xl font-bold mt-2">75</p>
          </div>
          <BookOpen size={46} className="opacity-90" />
        </div>
      </div>

      <div className="mt-12 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-5 flex items-center gap-2">
          📋 Recent Entries
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-sm uppercase tracking-wider">
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50 transition text-sm">
                <td className="p-3 font-medium text-gray-800">Ali Khan</td>
                <td className="p-3">Intern</td>
                <td className="p-3">2025-08-18</td>
                <td className="p-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                    Active
                  </span>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50 transition text-sm">
                <td className="p-3 font-medium text-gray-800">Sara Ahmed</td>
                <td className="p-3">Training</td>
                <td className="p-3">2025-08-17</td>
                <td className="p-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                    Active
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition text-sm">
                <td className="p-3 font-medium text-gray-800">Usman Ali</td>
                <td className="p-3">Intern</td>
                <td className="p-3">2025-08-15</td>
                <td className="p-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                    Left
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
