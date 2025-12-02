import AdminSidebar from "../components/AdminSidebar";


const Profile = () => {
    return (
        <div className="flex bg-[#F6F2ED] min-h-screen">
            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <main className="flex-1 p-8">
                <h1 className="text-3xl font-extrabold text-[#7D5A47] mb-6">
                    Admin Profile
                </h1>

                {/* Profile Card */}
                <div className="bg-white p-8 rounded-xl shadow-md border max-w-3xl">
                    <h2 className="text-xl font-bold text-[#7D5A47] mb-4">
                        Personal Information
                    </h2>

                    {/* Example profile data – replace with real data */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="text-gray-600 font-medium">Full Name</label>
                            <input
                                type="text"
                                defaultValue="Admin User"
                                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                            />
                        </div>

                        <div>
                            <label className="text-gray-600 font-medium">Email</label>
                            <input
                                type="email"
                                defaultValue="admin@example.com"
                                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                            />
                        </div>

                        <div>
                            <label className="text-gray-600 font-medium">Phone</label>
                            <input
                                type="text"
                                defaultValue="+91 9876543210"
                                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                            />
                        </div>

                        <div>
                            <label className="text-gray-600 font-medium">Role</label>
                            <input
                                type="text"
                                value="Administrator"
                                disabled
                                className="w-full mt-1 p-3 border bg-gray-100 rounded-lg"
                            />
                        </div>
                    </div>

                    {/* Change Password Section */}
                    <div className="mt-10">
                        <h2 className="text-xl font-bold text-[#7D5A47] mb-4">
                            Change Password
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-gray-600 font-medium">Current Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter current password"
                                    className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                                />
                            </div>

                            <div>
                                <label className="text-gray-600 font-medium">New Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7D5A47]"
                                />
                            </div>
                        </div>

                        <button className="mt-6 bg-[#7D5A47] text-white px-6 py-3 rounded-lg shadow-lg hover:bg-[#6b4c3b] transition">
                            Update Password
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Profile;
