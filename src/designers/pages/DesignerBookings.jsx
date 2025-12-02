import DesignerSidebar from "../components/DesignerSidebar";
import { FiCheck, FiX } from "react-icons/fi";

const DesignerBookings = () => {
  const bookings = [
    {
      id: 1,
      client: "Rahul Nair",
      email: "rahul@example.com",
      phone: "+91 98765 32110",
      date: "2025-02-18",
      service: "Modular Kitchen Design",
      status: "Pending",
    },
    {
      id: 2,
      client: "Sneha Menon",
      email: "sneha@example.com",
      phone: "+91 98989 12121",
      date: "2025-02-20",
      service: "3BHK Full Interior",
      status: "Approved",
    },
    {
      id: 3,
      client: "Arjun Das",
      email: "arjun@example.com",
      phone: "+91 99112 44556",
      date: "2025-02-21",
      service: "Living Room Design",
      status: "Rejected",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#F6F2ED]">
      <DesignerSidebar />

      <main className="flex-1 p-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
          <h2 className="text-2xl font-bold text-[#7D5A47]">Bookings</h2>
          <p className="text-gray-600 mt-1">
            View and manage bookings assigned to you.
          </p>
        </div>

        {/* Bookings Table */}
        <div className="bg-white p-6 rounded-xl shadow-sm border overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#F3EAE4] text-[#7D5A47] text-left">
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Booking Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr
                  key={b.id}
                  className="border-b hover:bg-[#FAF5F2] transition"
                >
                  <td className="py-3 px-4 font-medium">{b.client}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {b.email}
                    <br />
                    {b.phone}
                  </td>
                  <td className="py-3 px-4">{b.service}</td>
                  <td className="py-3 px-4">{b.date}</td>

                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-lg text-white text-sm ${
                        b.status === "Approved"
                          ? "bg-green-600"
                          : b.status === "Rejected"
                          ? "bg-red-600"
                          : "bg-yellow-600"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 flex justify-center gap-3">
                    <button className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                      <FiCheck />
                    </button>
                    <button className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                      <FiX />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {bookings.length === 0 && (
            <p className="text-center text-gray-500 py-6">
              No bookings available.
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default DesignerBookings;
