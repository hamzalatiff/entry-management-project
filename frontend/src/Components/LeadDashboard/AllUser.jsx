import React, { useState } from "react";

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
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-8 tracking-tight">
        📋 All Users
      </h2>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="🔍 Search by name..."
          className="w-full md:w-1/2 px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="w-full md:w-1/4 px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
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

      <div className="overflow-x-auto bg-white shadow-xl rounded-2xl">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4">{user.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {user.name}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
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
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="px-3 py-1 text-xs bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
                      Edit
                    </button>
                    <button className="ml-2 px-3 py-1 text-xs bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-4 text-center text-gray-500"
                >
                  No users found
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
