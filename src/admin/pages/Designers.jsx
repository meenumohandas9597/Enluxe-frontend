// src/pages/admin/Designers.jsx

import { Link } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";


const Designers = () => {
  const designers = [
    {
      id: 1,
      name: "Arjun Kumar",
      email: "arjun@example.com",
      phone: "9876543210",
      status: "Active",
    },
    {
      id: 2,
      name: "Meera Nair",
      email: "meera@example.com",
      phone: "9988776655",
      status: "Inactive",
    },
    {
      id: 3,
      name: "Rahul Das",
      email: "rahul@example.com",
      phone: "9123456780",
      status: "Active",
    },
  ];

  return (
    <div className="flex bg-[#F6F2ED] min-h-screen">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-[#7D5A47] mb-6">
          Designer Management
        </h1>

        {/* Add Designer Button */}
        <div className="flex justify-end mb-4">
          <button className="bg-[#7D5A47] text-white px-5 py-2 rounded-lg shadow hover:bg-[#6b4e3f] transition">
            + Add Designer
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow p-6 border">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#F6EDE6] text-left">
                <th className="p-3 font-semibold">ID</th>
                <th className="p-3 font-semibold">Name</th>
                <th className="p-3 font-semibold">Email</th>
                <th className="p-3 font-semibold">Phone</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {designers.map((designer) => (
                <tr
                  key={designer.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">{designer.id}</td>
                  <td className="p-3">{designer.name}</td>
                  <td className="p-3">{designer.email}</td>
                  <td className="p-3">{designer.phone}</td>

                  {/* Status */}
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${designer.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                        }`}
                    >
                      {designer.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-3 flex gap-3">
                    <button className="text-blue-600 font-medium hover:underline">
                      Edit
                    </button>
                    <button className="text-red-600 font-medium hover:underline">
                      Delete
                    </button>
                    <Link
                      to={`/admin/designers/${designer.id}`}
                      className="text-[#7D5A47] font-semibold hover:underline"
                    >
                      View
                    </Link>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Designers;
