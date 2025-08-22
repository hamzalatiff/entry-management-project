import React from "react";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { FileSpreadsheet, FileText, CalendarDays } from "lucide-react";

const Reports = () => {
  // Dummy Data
  const data = [
    { id: 1, name: "Ali Khan", type: "Intern", status: "Active" },
    { id: 2, name: "Sara Ahmed", type: "Trainee", status: "Completed" },
    { id: 3, name: "Bilal Malik", type: "Intern", status: "Active" },
  ];

  const currentDate = new Date().toLocaleDateString();

  // ✅ Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "Students_Report.xlsx");
  };

  // ✅ Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("📑 Students Report", 14, 15);
    doc.setFontSize(10);
    doc.text(`Generated on: ${currentDate}`, 14, 22);

    autoTable(doc, {
      startY: 28,
      head: [["ID", "Name", "Type", "Status"]],
      body: data.map((row) => [row.id, row.name, row.type, row.status]),
    });

    doc.save("Students_Report.pdf");
  };

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 flex justify-center">
      <div className="w-full max-w-6xl bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl border border-gray-100 p-8">
        {/* Header */}
        <div className="mb-8 border-b pb-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="text-indigo-600" size={34} />
            <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">
              Reports & Export
            </h2>
          </div>
          <p className="text-gray-500 flex items-center gap-2 text-sm">
            <CalendarDays size={16} className="text-gray-400" />
            Generated on <span className="font-medium">{currentDate}</span>
          </p>
        </div>

        {/* Table Preview */}
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
          <table className="min-w-full text-sm">
            <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 text-left">ID</th>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Type</th>
                <th className="px-6 py-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((student, idx) => (
                  <tr
                    key={student.id}
                    className={`${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-indigo-50/50 transition`}
                  >
                    <td className="px-6 py-4 font-medium text-gray-700">
                      #{student.id}
                    </td>
                    <td className="px-6 py-4 text-gray-900 font-semibold">
                      {student.name}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          student.type === "Intern"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-teal-100 text-teal-700"
                        }`}
                      >
                        {student.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          student.status === "Active"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-12 text-center text-gray-500 text-lg font-medium"
                  >
                    🚫 No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Export Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={exportToExcel}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 hover:from-green-600 hover:to-emerald-700 transition"
          >
            <FileSpreadsheet size={20} /> Export to Excel
          </button>
          <button
            onClick={exportToPDF}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 hover:from-red-600 hover:to-pink-700 transition"
          >
            <FileText size={20} /> Export to PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
