import AdminSidebar from "../components/AdminSidebar";


const Feedback = () => {
    const feedbackList = [
        {
            id: 1,
            user: "John Mathew",
            message: "Great service and quality designs!",
            rating: 5,
            date: "2025-01-12",
        },
        {
            id: 2,
            user: "Priya Nair",
            message: "Loved the modular kitchen setup.",
            rating: 4,
            date: "2025-01-10",
        },
        {
            id: 3,
            user: "Rahul Kumar",
            message: "Good designs but took some extra time.",
            rating: 3,
            date: "2025-01-08",
        },
    ];

    return (
        <div className="flex min-h-screen bg-[#F7F3EF]">
            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-bold text-[#7D5A47] mb-6">
                    Feedback & Reviews
                </h1>

                <div className="bg-white shadow-md rounded-lg p-6 border">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#F6EDE6] text-left">
                                <th className="p-3 border-b">User</th>
                                <th className="p-3 border-b">Message</th>
                                <th className="p-3 border-b">Rating</th>
                                <th className="p-3 border-b">Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {feedbackList.map((fb) => (
                                <tr
                                    key={fb.id}
                                    className="hover:bg-gray-50 transition"
                                >
                                    <td className="p-3 border-b">{fb.user}</td>
                                    <td className="p-3 border-b text-gray-700">
                                        {fb.message}
                                    </td>
                                    <td className="p-3 border-b">
                                        {"⭐".repeat(fb.rating)}
                                    </td>
                                    <td className="p-3 border-b">{fb.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Feedback;
