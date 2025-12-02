import AdminSidebar from "../components/AdminSidebar";


const Users = () => {
    const users = [
        { id: 1, name: "John Doe", email: "john@gmail.com" },
        { id: 2, name: "Sarah Wilson", email: "sarah@gmail.com" },
        { id: 3, name: "Michael Lee", email: "michael@gmail.com" },
    ];

    return (
        <div className="flex bg-[#F6F2ED] min-h-screen">
            <AdminSidebar />

            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold text-[#7D5A47] mb-6">
                    Users Management
                </h1>

                <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#F6EDE6] text-left">
                                <th className="p-3 font-semibold text-gray-700">ID</th>
                                <th className="p-3 font-semibold text-gray-700">Name</th>
                                <th className="p-3 font-semibold text-gray-700">Email</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr
                                    key={user.id}
                                    className="border-b hover:bg-[#F9F5F2] transition"
                                >
                                    <td className="p-3">{user.id}</td>
                                    <td className="p-3">{user.name}</td>
                                    <td className="p-3">{user.email}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default Users;
