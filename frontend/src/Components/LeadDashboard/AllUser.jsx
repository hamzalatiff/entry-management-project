import React, { useState } from "react";
import { Edit, Trash2, Search, Users } from "lucide-react";

const AllUsers = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const users = [
    { id: 1, name: "Ali Khan", type: "Intern", status: "Active" },
    { id: 2, name: "Sara Ahmed", type: "Trainee", status: "Completed" },
    { id: 3, name: "Hassan Raza", type: "Intern", status: "Active" },
    { id: 4, name: "Ayesha Malik", type: "Trainee", status: "Active" },
  ];

  const filteredUsers = users.filter(
    (user) =>
      (filter === "All" || user.type === filter || user.status === filter) &&
      user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <Users className="text-indigo-600" size={32} />
        <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">
          All Users
        </h2>
      </div>

      {/* Search & Filter */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-lg p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="relative w-full md:w-1/2">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="w-full md:w-1/4 px-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition bg-gray-50"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Intern">Intern</option>
          <option value="Trainee">Trainee</option>
          <option value="Active">Active</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto bg-white shadow-xl rounded-2xl border border-gray-100">
        <table className="min-w-full text-sm text-left">
          <thead>
            <tr className="bg-gray-50 border-b text-gray-600 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-semibold">ID</th>
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold">Type</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, idx) => (
                <tr
                  key={user.id}
                  className={`${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-indigo-50/40 transition`}
                >
                  <td className="px-6 py-4 font-medium text-gray-700">
                    #{user.id}
                  </td>
                  <td className="px-6 py-4 text-gray-900 font-semibold">
                    {user.name}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                        user.type === "Intern"
                          ? "bg-indigo-100 text-indigo-700"
                          : "bg-teal-100 text-teal-700"
                      }`}
                    >
                      {user.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                        user.status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center flex items-center justify-center gap-3">
                    <button className="flex items-center gap-1 px-3 py-1.5 text-xs bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600 hover:scale-105 transition">
                      <Edit size={14} className="hidden sm:block" /> Edit
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1.5 text-xs bg-rose-500 text-white rounded-lg shadow hover:bg-rose-600 hover:scale-105 transition">
                      <Trash2 size={14} className="hidden sm:block" /> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-16 text-center text-gray-500 text-lg font-medium"
                >
                  🚫 No users found. <br />
                  <span className="text-sm text-gray-400">
                    Try adjusting your search or filters.
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
