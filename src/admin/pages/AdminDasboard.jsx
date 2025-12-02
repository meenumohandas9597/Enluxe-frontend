import { FiUsers, FiPackage, FiClipboard, FiStar, FiDollarSign } from "react-icons/fi";
import AdminSidebar from "../components/AdminSidebar";

const AdminDashboard = () => {
    return (
        <div className="flex min-h-screen bg-[#F6F2ED]">
            
            {/* Sidebar */}
            <AdminSidebar />

            {/* MAIN CONTENT */}
            <main className="flex-1 p-8">
                
                {/* Page Title */}
                <h1 className="text-3xl font-bold text-[#7D5A47] mb-6">
                    Admin Dashboard
                </h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    <DashboardCard
                        icon={<FiUsers />}
                        title="Total Users"
                        value="1,240"
                    />

                    <DashboardCard
                        icon={<FiPackage />}
                        title="Design Packages"
                        value="32"
                    />

                    <DashboardCard
                        icon={<FiClipboard />}
                        title="Bookings"
                        value="89"
                    />

                    <DashboardCard
                        icon={<FiStar />}
                        title="Reviews"
                        value="340"
                    />

                    <DashboardCard
                        icon={<FiDollarSign />}
                        title="Payments"
                        value="₹4,20,000"
                    />
                </div>

                {/* Recent Activity */}
                <div className="mt-10 bg-white rounded-xl shadow p-6 border">
                    <h2 className="text-xl font-semibold text-[#7D5A47] mb-4">
                        Recent Activity
                    </h2>

                    <p className="text-gray-600">
                        This section will later show recent actions like new users, bookings,
                        payments, etc.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;

const DashboardCard = ({ icon, title, value }) => {
    return (
        <div className="bg-white border shadow-sm rounded-xl p-6 flex items-center gap-4">
            <div className="text-3xl text-[#7D5A47]">{icon}</div>
            <div>
                <p className="text-gray-600 text-sm">{title}</p>
                <h3 className="text-2xl font-bold text-[#7D5A47]">{value}</h3>
            </div>
        </div>
    );
};
