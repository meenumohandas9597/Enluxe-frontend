import { NavLink, Link } from "react-router-dom";
import { 
    FiHome, 
    FiUsers, 
    FiPackage, 
    FiBookOpen, 
    FiCreditCard, 
    FiStar, 
    FiSend, 
    FiLogOut 
} from "react-icons/fi";

const UserSidebar = () => {
    return (
        <aside className="w-64 min-h-screen bg-white shadow-xl border-r flex flex-col">
            <h1 className="text-2xl font-extrabold text-[#7D5A47] p-6 border-b">
                ENLUXE
            </h1>

            <nav className="flex-1">

                <NavLink 
                    to="/user"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiHome className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Dashboard</span>
                </NavLink>

                <NavLink 
                    to="/user/profile"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiUsers className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Profile</span>
                </NavLink>

                <NavLink 
                    to="/user/packages"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiPackage className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Packages</span>
                </NavLink>

                <NavLink 
                    to="/user/bookings"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiBookOpen className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Previous Bookings</span>
                </NavLink>

                <NavLink 
                    to="/user/payments"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiCreditCard className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Payments</span>
                </NavLink>

                <NavLink 
                    to="/user/feedback"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiStar className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Feedback & Ratings</span>
                </NavLink>

                <NavLink 
                    to="/user/suggestions"
                    className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]"
                >
                    <FiSend className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Suggestions</span>
                </NavLink>
            </nav>

            <Link to="/">
                <button className="flex items-center gap-4 px-6 py-4 border-t hover:bg-[#F3EAE4] w-full">
                    <FiLogOut className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Logout</span>
                </button>
            </Link>
        </aside>
    );
};

export default UserSidebar;
