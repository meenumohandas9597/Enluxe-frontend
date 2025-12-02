import UserSidebar from "../components/UserSidebar";

const UserBookings = () => {
    const bookings = [
        {
            id: "BK1023",
            service: "2BHK Full Interior",
            designer: "Aarav Menon",
            status: "In Progress",
            date: "12 Nov 2025",
            progress: 65,
        },
        {
            id: "BK1024",
            service: "Modular Kitchen Design",
            designer: "Sarah John",
            status: "Draft Uploaded",
            date: "20 Nov 2025",
            progress: 100,
        },
        {
            id: "BK1020",
            service: "Living Room Renovation",
            designer: "Rohan Singh",
            status: "Completed",
            date: "03 Oct 2025",
            progress: 100,
        },
    ];

    return (
        <div className="flex min-h-screen bg-[#F6F2ED]">
            <UserSidebar />

            <main className="flex-1 p-8">

                {/* Header */}
                <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
                    <h2 className="text-2xl font-bold text-[#7D5A47]">My Bookings</h2>
                </div>

                {/* Bookings List */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {bookings.map((b) => (
                        <div
                            key={b.id}
                            className="bg-white p-6 rounded-xl shadow-md border hover:shadow-lg transition"
                        >
                            {/* Booking ID */}
                            <p className="text-sm text-gray-500 mb-2">Booking ID: {b.id}</p>

                            {/* Service Title */}
                            <h3 className="text-xl font-bold text-[#7D5A47]">{b.service}</h3>

                            {/* Designer */}
                            <p className="text-gray-700 mt-2">
                                <span className="font-semibold">Designer:</span> {b.designer}
                            </p>

                            {/* Status */}
                            <p className="mt-2">
                                <span className="font-semibold">Status:</span>{" "}
                                <span
                                    className={`px-3 py-1 rounded text-white text-sm ${b.status === "Completed"
                                            ? "bg-green-600"
                                            : b.status === "In Progress"
                                                ? "bg-blue-600"
                                                : "bg-yellow-600"
                                        }`}
                                >
                                    {b.status}
                                </span>
                            </p>

                            {/* Progress Bar */}
                            <div className="mt-4">
                                <div className="h-3 bg-gray-200 rounded-full">
                                    <div
                                        className="h-3 bg-[#7D5A47] rounded-full"
                                        style={{ width: `${b.progress}%` }}
                                    ></div>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">{b.progress}% Completed</p>
                            </div>

                            {/* Bottom Buttons */}
                            <div className="flex justify-between mt-6">
                                <button className="px-4 py-2 bg-[#7D5A47] text-white rounded-lg hover:bg-[#6b4c3c]">
                                    View Details
                                </button>
                                <button className="px-4 py-2 bg-[#E8DCD3] text-[#7D5A47] rounded-lg hover:bg-[#dccfc4]">
                                    View Updates
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default UserBookings;
