import AdminSidebar from "../components/AdminSidebar";

const Payments = () => {
    const payments = [
        {
            id: "PAY001",
            user: "John Mathew",
            amount: "₹25,000",
            method: "UPI",
            status: "Completed",
            date: "2025-02-10"
        },
        {
            id: "PAY002",
            user: "Anna Joseph",
            amount: "₹40,000",
            method: "Credit Card",
            status: "Pending",
            date: "2025-02-11"
        },
        {
            id: "PAY003",
            user: "Rahul Kumar",
            amount: "₹32,500",
            method: "Net Banking",
            status: "Failed",
            date: "2025-02-13"
        },
    ];

    return (
        <div className="flex bg-[#F6F2ED] min-h-screen">
            
            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <main className="flex-1 p-6">
                
                <h1 className="text-3xl font-extrabold text-[#7D5A47] mb-6">Payment Records</h1>

                <div className="bg-white rounded-xl shadow-md p-6 border">

                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#F6EDE6] text-left">
                                <th className="p-3 font-semibold text-gray-700">Payment ID</th>
                                <th className="p-3 font-semibold text-gray-700">User</th>
                                <th className="p-3 font-semibold text-gray-700">Amount</th>
                                <th className="p-3 font-semibold text-gray-700">Method</th>
                                <th className="p-3 font-semibold text-gray-700">Status</th>
                                <th className="p-3 font-semibold text-gray-700">Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {payments.map((item) => (
                                <tr key={item.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 text-gray-800">{item.id}</td>
                                    <td className="p-3 text-gray-800">{item.user}</td>
                                    <td className="p-3 text-gray-800">{item.amount}</td>
                                    <td className="p-3 text-gray-800">{item.method}</td>

                                    <td className="p-3">
                                        <span
                                            className={`px-3 py-1 text-sm rounded-full
                                                ${item.status === "Completed" ? "bg-green-200 text-green-700" : ""}
                                                ${item.status === "Pending" ? "bg-yellow-200 text-yellow-700" : ""}
                                                ${item.status === "Failed" ? "bg-red-200 text-red-700" : ""}
                                            `}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    <td className="p-3 text-gray-800">{item.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </div>
            </main>
        </div>
    );
};

export default Payments;
