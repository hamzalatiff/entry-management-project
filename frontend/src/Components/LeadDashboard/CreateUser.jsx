import React from "react";
import { useForm } from "react-hook-form";
import {
  UserPlus,
  Mail,
  Phone,
  Briefcase,
  Calendar,
  Building2,
  FileText,
} from "lucide-react";

const CreateUser = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      role: "Intern",
      department: "",
      joinDate: "",
      notes: "",
    },
  });

  const onSubmit = (data) => {
    const start = new Date(data.joinDate);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 2);

    const today = new Date();
    const status = today >= end ? "Completed" : "Active";

    const payload = {
      ...data,
      completionDate: end.toISOString().slice(0, 10),
      status,
    };

    console.log("✅ New Student Created:", payload);
    alert(`User Created! Status: ${status} (Complete by ${payload.completionDate})`);

    reset(); // form reset after submit
  };

  return (
    <div className="max-w-5xl mx-auto bg-white p-10 rounded-3xl shadow-2xl mt-10 border border-indigo-100">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 border-b pb-4">
        <UserPlus className="text-indigo-600" size={30} />
        <h2 className="text-3xl font-bold text-gray-800">Create New Student</h2>
      </div>

      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* Full Name */}
        <div className="relative">
          <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            {...register("fullName", { required: "Full name is required" })}
            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          />
          <Briefcase className="absolute left-3 top-11 text-gray-400" size={18} />
          {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
        </div>

        {/* Email */}
        <div className="relative">
          <label className="block text-gray-700 font-semibold mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter email address"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
            })}
            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          />
          <Mail className="absolute left-3 top-11 text-gray-400" size={18} />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div className="relative">
          <label className="block text-gray-700 font-semibold mb-2">Phone</label>
          <input
            type="text"
            placeholder="Enter phone number"
            {...register("phone", {
              required: "Phone is required",
              minLength: { value: 10, message: "Phone must be at least 10 digits" },
            })}
            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          />
          <Phone className="absolute left-3 top-11 text-gray-400" size={18} />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
        </div>

        {/* Role */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Role</label>
          <select
            {...register("role")}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          >
            <option value="Intern">Intern</option>
            <option value="Trainee">Trainee</option>
          </select>
        </div>

        {/* Department */}
        <div className="relative">
          <label className="block text-gray-700 font-semibold mb-2">Department</label>
          <input
            type="text"
            placeholder="Enter department"
            {...register("department")}
            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          />
          <Building2 className="absolute left-3 top-11 text-gray-400" size={18} />
        </div>

        {/* Joining Date */}
        <div className="relative">
          <label className="block text-gray-700 font-semibold mb-2">Joining Date</label>
          <input
            type="date"
            {...register("joinDate", { required: "Joining date is required" })}
            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
          />
          <Calendar className="absolute left-3 top-11 text-gray-400" size={18} />
          {errors.joinDate && <p className="text-red-500 text-sm mt-1">{errors.joinDate.message}</p>}
        </div>

        {/* Notes */}
        <div className="md:col-span-2 relative">
          <label className="block text-gray-700 font-semibold mb-2">Notes</label>
          <textarea
            rows="4"
            placeholder="Additional notes about the student..."
            {...register("notes")}
            className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition resize-none"
          ></textarea>
          <FileText className="absolute left-3 top-11 text-gray-400" size={18} />
        </div>

        {/* Submit */}
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition transform duration-300"
          >
            ✅ Create User
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateUser;
