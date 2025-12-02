import { FiUser, FiBook, FiStar, FiCreditCard, FiSettings } from "react-icons/fi";
import UserSidebar from "../components/UserSidebar";

export default function UserDashboard() {
    return (
        <div className="flex min-h-screen bg-[#F6F2ED]">
            <UserSidebar />

            <main className="flex-1 p-8">
                <div className="bg-white p-6 shadow-sm rounded-xl border mb-6">
                    <h1 className="text-3xl font-bold text-[#7D5A47]">User Dashboard</h1>
                    <p className="text-gray-600 mt-1">Welcome back! Here's an overview of your activity.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                        <FiBook className="text-4xl text-[#7D5A47]" />
                        <div>
                            <h2 className="text-xl font-semibold">2</h2>
                            <p className="text-gray-600 text-sm">Active Bookings</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                        <FiCreditCard className="text-4xl text-[#7D5A47]" />
                        <div>
                            <h2 className="text-xl font-semibold">₹45,000</h2>
                            <p className="text-gray-600 text-sm">Total Payments</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                        <FiStar className="text-4xl text-[#7D5A47]" />
                        <div>
                            <h2 className="text-xl font-semibold">4.8</h2>
                            <p className="text-gray-600 text-sm">Average Rating</p>
                        </div>
                    </div>
                </div>

                {/* Recent Bookings */}
                <div className="bg-white p-6 rounded-xl shadow-sm border mb-8">
                    <h2 className="text-2xl font-bold text-[#7D5A47] mb-4">Recent Bookings</h2>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F3EAE4] text-[#7D5A47]">
                                    <th className="p-4">Package</th>
                                    <th className="p-4">Designer</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b">
                                    <td className="p-4">Premium Living Room</td>
                                    <td className="p-4">Aarav Menon</td>
                                    <td className="p-4"><span className="px-3 py-1 bg-green-200 text-green-700 rounded-full text-sm">In Progress</span></td>
                                    <td className="p-4">12 Nov 2025</td>
                                </tr>

                                <tr className="border-b">
                                    <td className="p-4">Modular Kitchen</td>
                                    <td className="p-4">Riya Nair</td>
                                    <td className="p-4"><span className="px-3 py-1 bg-yellow-200 text-yellow-700 rounded-full text-sm">Pending</span></td>
                                    <td className="p-4">10 Nov 2025</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Project Updates */}
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <h2 className="text-2xl font-bold text-[#7D5A47] mb-4">Latest Project Updates</h2>

                    <div className="space-y-4">
                        <div className="p-4 border rounded-lg bg-[#F9F6F4]">
                            <h3 className="font-semibold text-lg">Living Room - Draft Uploaded</h3>
                            <p className="text-gray-600 text-sm mt-1">Designer Aarav uploaded the first layout draft for your review.</p>
                            <p className="text-gray-500 text-xs mt-1">Updated on 14 Nov 2025</p>
                        </div>

                        <div className="p-4 border rounded-lg bg-[#F9F6F4]">
                            <h3 className="font-semibold text-lg">Kitchen - Measurements Completed</h3>
                            <p className="text-gray-600 text-sm mt-1">Designer Riya updated the project after completing site measurements.</p>
                            <p className="text-gray-500 text-xs mt-1">Updated on 11 Nov 2025</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
