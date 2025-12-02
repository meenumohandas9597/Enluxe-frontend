import { Link } from "react-router-dom";
import DesignerSidebar from "../components/DesignerSidebar";

const DesignerDashboard = () => {
    return (
        <div className="flex bg-[#F6F2ED] min-h-screen">

            {/* Sidebar */}
            <DesignerSidebar />

            {/* Main Content */}
            <main className="flex-1 p-6">

                {/* Top Bar */}
                <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-[#7D5A47]">Designer Dashboard</h2>
                </div>

                {/* Cards Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    <Card title="Assigned Bookings" value="12" />
                    <Card title="Pending Drafts" value="4" />
                    <Card title="Total Reviews" value="38" />

                </div>

                {/* Main Panels */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Profile Update */}
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-lg font-bold text-[#7D5A47] mb-2">Update Profile</h3>
                        <p className="text-gray-600 text-sm">
                            Edit your personal details, expertise, and portfolio.
                        </p>
                       <Link to={"/designer/profile"}>
                            <button className="mt-4 bg-[#7D5A47] text-white px-5 py-2 rounded-lg">
                                Edit Profile
                            </button>
                       </Link>
                    </div>

                    {/* Assigned Bookings */}
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-lg font-bold text-[#7D5A47] mb-2">Assigned Bookings</h3>
                        <p className="text-gray-600 text-sm">
                            View all your assigned interior bookings and start working on them.
                        </p>
                        <button className="mt-4 bg-[#7D5A47] text-white px-5 py-2 rounded-lg">
                            View Bookings
                        </button>
                    </div>

                    {/* Upload Drafts */}
                    <div className="bg-white p-6 rounded-xl shadow-sm col-span-1 lg:col-span-2">
                        <h3 className="text-lg font-bold text-[#7D5A47] mb-2">Upload Design Drafts</h3>
                        <p className="text-gray-600 text-sm">
                            Upload your design progress, project updates, and final drafts.
                        </p>
                        <button className="mt-4 bg-[#7D5A47] text-white px-5 py-2 rounded-lg">
                            Upload Draft
                        </button>
                    </div>

                </div>

            </main>
        </div>
    );
};

// Card Component
const Card = ({ title, value }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
        <p className="text-gray-600 font-medium">{title}</p>
        <h2 className="text-3xl font-bold text-[#7D5A47] mt-2">{value}</h2>
    </div>
);

export default DesignerDashboard;
