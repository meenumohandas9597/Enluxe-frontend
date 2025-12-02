import AdminSidebar from "../components/AdminSidebar";


const Bookings = () => {
    const bookings = [
        {
            id: 1,
            name: "John Mathew",
            service: "Modular Kitchen",
            date: "2025-02-14",
            status: "Pending",
            phone: "9876543210",
        },
        {
            id: 2,
            name: "Asha Varghese",
            service: "Living Room Interior",
            date: "2025-02-12",
            status: "Approved",
            phone: "9123456780",
        },
        {
            id: 3,
            name: "Rahul S",
            service: "Bedroom Interior",
            date: "2025-02-10",
            status: "Rejected",
            phone: "9876501234",
        },
    ];

    // Status badge styling
    const statusColor = {
        Pending: "bg-yellow-100 text-yellow-700",
        Approved: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700",
    };

    return (
        <div className="flex bg-[#F6F2ED] min-h-screen">
            <AdminSidebar />

            <main className="flex-1 p-8">
                <h2 className="text-2xl font-extrabold text-[#7D5A47] mb-6">
                    Booking Requests
                </h2>

                <div className="bg-white p-6 rounded-xl shadow-md border">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#F7EFE9] text-left text-sm font-semibold text-gray-700">
                                <th className="p-3 border">Name</th>
                                <th className="p-3 border">Service</th>
                                <th className="p-3 border">Phone</th>
                                <th className="p-3 border">Date</th>
                                <th className="p-3 border">Status</th>
                                <th className="p-3 border text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {bookings.map((item) => (
                                <tr key={item.id} className="text-sm">
                                    <td className="p-3 border">{item.name}</td>
                                    <td className="p-3 border">{item.service}</td>
                                    <td className="p-3 border">{item.phone}</td>
                                    <td className="p-3 border">{item.date}</td>

                                    <td className="p-3 border">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[item.status]}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    <td className="p-3 border text-center flex justify-center gap-2">
                                        <button className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700">
                                            Approve
                                        </button>
                                        <button className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700">
                                            Reject
                                        </button>
                                        <button className="px-3 py-1 bg-[#7D5A47] text-white rounded text-xs hover:bg-[#634837]">
                                            View
                                        </button>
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

export default Bookings;
