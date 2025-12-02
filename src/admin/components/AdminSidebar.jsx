// src/components/AdminSidebar.jsx
import { Link, NavLink } from "react-router-dom";
import {
    FiHome,
    FiUsers,
    FiPackage,
    FiUserCheck,
    FiCalendar,
    FiUser,
    FiMessageSquare,
    FiCreditCard,
    FiLogOut
} from "react-icons/fi";

const AdminSidebar = () => {
    return (
        <aside className="w-64 min-h-screen bg-white shadow-xl border-r flex flex-col">
            {/* Logo */}
            <h1 className="text-2xl font-extrabold text-[#7D5A47] p-6 border-b">
                ENLUXE
            </h1>

            {/* Navigation */}
            <nav className="flex-1">

                <NavLink
                    to="/admin"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiHome className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Dashboard</span>
                </NavLink>

                <NavLink
                    to="/admin/profile"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiUser className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Profile</span>
                </NavLink>

                <NavLink
                    to="/admin/users"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiUsers className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Users</span>
                </NavLink>

                <NavLink
                    to="/admin/designers"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiUserCheck className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Designer Management</span>
                </NavLink>

                <NavLink
                    to="/admin/packages"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiPackage className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Packages</span>
                </NavLink>



                <NavLink
                    to="/admin/bookings"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiCalendar className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Bookings</span>
                </NavLink>



                <NavLink
                    to="/admin/feedback"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiMessageSquare className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Feedback</span>
                </NavLink>

                <NavLink
                    to="/admin/payments"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiCreditCard className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Payments</span>
                </NavLink>
            </nav>

            {/* Logout Button */}
            <Link to="/">
                <button className="flex items-center gap-4 px-6 py-4 border-t hover:bg-[#F3EAE4] w-full">
                    <FiLogOut className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Logout</span>
                </button>
            </Link>
        </aside>
    );
};

export default AdminSidebar;
