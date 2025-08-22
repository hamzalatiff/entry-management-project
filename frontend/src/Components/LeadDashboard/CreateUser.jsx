import React, { useState } from "react";
import { UserPlus } from "lucide-react"; // Icon

const CreateUser = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "Intern",
    department: "",
    joinDate: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Joining + 2 months calculation
    const start = new Date(formData.joinDate);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 2);

    const today = new Date();
    const status = today >= end ? "Completed" : "Active";

    const payload = {
      ...formData,
      completionDate: end.toISOString().slice(0, 10),
      status,
    };

    console.log("✅ New Student Created:", payload);
    alert(`User Created! Status: ${status} (Complete by ${payload.completionDate})`);

    // TODO: API call ya localStorage me save karna
  };

  return (
    <div className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-50 to-white p-10 rounded-2xl shadow-xl mt-10">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 border-b pb-3">
        <UserPlus className="text-indigo-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">
          Create New Student
        </h2>
      </div>

      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        onSubmit={handleSubmit}
      >
        {/* Full Name */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            placeholder="Enter full name"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            placeholder="Enter email address"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Phone
          </label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            placeholder="Enter phone number"
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Role
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          >
            <option value="Intern">Intern</option>
            <option value="Trainee">Trainee</option>
          </select>
        </div>

        {/* Department */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Department
          </label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            placeholder="Enter department"
          />
        </div>

        {/* Joining Date */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Joining Date
          </label>
          <input
            type="date"
            name="joinDate"
            value={formData.joinDate}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          />
        </div>

        
        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow hover:shadow-lg hover:scale-105 transition"
          >
            ✅ Create User
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateUser;
