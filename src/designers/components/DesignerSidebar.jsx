import { NavLink, Link } from "react-router-dom";
import { FiHome, FiEdit, FiBook, FiUpload, FiStar, FiLogOut } from "react-icons/fi";

const DesignerSidebar = () => {
    return (
        <aside className="w-64 min-h-screen bg-white shadow-xl border-r flex flex-col">
            <h1 className="text-2xl font-extrabold text-[#7D5A47] p-6 border-b">
                ENLUXE
            </h1>

            <nav className="flex-1">

                <NavLink to="/designer" className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]">
                    <FiHome className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Dashboard</span>
                </NavLink>

                <NavLink to="/designer/profile" className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]">
                    <FiEdit className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Update Profile</span>
                </NavLink>

                <NavLink to="/designer/bookings" className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]">
                    <FiBook className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Assigned Bookings</span>
                </NavLink>

                <NavLink to="/designer/updates" className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]">
                    <FiUpload className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Upload Drafts</span>
                </NavLink>

                <NavLink to="/designer/feedback" className="flex items-center gap-4 px-6 py-3 hover:bg-[#F3EAE4]">
                    <FiStar className="text-[#7D5A47] text-xl" />
                    <span className="font-medium text-gray-700">Feedback & Ratings</span>
                </NavLink>
            </nav>

            {/* Logout Bottom */}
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

export default DesignerSidebar;
