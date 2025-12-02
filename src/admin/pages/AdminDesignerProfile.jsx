import { useParams, Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import AdminSidebar from "../components/AdminSidebar";

const AdminDesignerProfile = () => {
  const { id } = useParams();

  // This is the TYPE of data admin should see:
  const designer = {
    id,
    name: "Aarav Menon",
    email: "aarav.designs@gmail.com",
    phone: "9876543210",
    status: "Active",
    joinedDate: "12 Aug 2024",
    profileImage:
      "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=500",

    verification: {
      idProof: "Verified",
      portfolio: "Submitted",
      approvalStatus: "Approved",
    },

    workSamples: [
      "Modern Kitchen – Kochi",
      "Luxury Villa – Chennai",
      "3D Living Room Render",
    ],
  };

  return (
    <div className="flex bg-[#F6F2ED] min-h-screen">
      <AdminSidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link to="/admin/designers">
            <FiArrowLeft className="text-2xl text-[#7D5A47] cursor-pointer" />
          </Link>
          <h1 className="text-2xl font-extrabold text-[#7D5A47]">
            Designer Details
          </h1>
        </div>

        {/* Profile Card */}
        <div className="bg-white shadow-lg rounded-xl p-8 border">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* Left - Profile Image */}
            <div className="w-full lg:w-1/3 flex justify-center">
              <img
                src={designer.profileImage}
                alt={designer.name}
                className="w-48 h-48 object-cover rounded-full shadow-lg border-4 border-[#F3EAE4]"
              />
            </div>

            {/* Right - Admin View */}
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-bold text-gray-800">{designer.name}</h2>

              <p><strong>Email:</strong> {designer.email}</p>
              <p><strong>Phone:</strong> {designer.phone}</p>
              <p><strong>Joined:</strong> {designer.joinedDate}</p>

              {/* Status */}
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`px-3 py-1 rounded text-sm text-white ${
                    designer.status === "Active"
                      ? "bg-green-600"
                      : "bg-red-600"
                  }`}
                >
                  {designer.status}
                </span>
              </p>

              {/* Verification Section */}
              <div>
                <h3 className="font-semibold text-lg text-[#7D5A47]">Verification</h3>
                <p><strong>ID Proof:</strong> {designer.verification.idProof}</p>
                <p><strong>Portfolio:</strong> {designer.verification.portfolio}</p>
                <p><strong>Approval:</strong> {designer.verification.approvalStatus}</p>
              </div>

              {/* Work Samples */}
              <div>
                <h3 className="font-semibold text-lg text-[#7D5A47]">
                  Work Samples
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {designer.workSamples.map((sample, index) => (
                    <li key={index}>{sample}</li>
                  ))}
                </ul>
              </div>

              {/* Admin Actions */}
              <div className="flex gap-4 mt-6">
                <button className="px-6 py-3 bg-[#7D5A47] text-white rounded-lg hover:opacity-90">
                  Edit Access
                </button>

                <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:opacity-90">
                  Disable Designer
                </button>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDesignerProfile;
