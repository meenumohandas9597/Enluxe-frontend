import { useState } from "react";
import UserSidebar from "../components/UserSidebar";

const UserProfile = () => {
  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);

  const [user, setUser] = useState({
    name: "Aisha Thomas",
    email: "aisha@example.com",
    phone: "+91 98765 43210",
    address: "Kakkanad, Kochi",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const handleSaveProfile = () => {
    setEditMode(false);
  };

  const handlePasswordChange = () => {
    setPasswordMode(false);
    setPasswords({ current: "", new: "", confirm: "" });
  };

  return (
    <div className="flex bg-[#F6F2ED] min-h-screen">
      <UserSidebar />

      <main className="flex-1 p-8">
        {/* Header */}
        <div className="bg-white p-6 rounded-xl shadow-sm border mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-[#7D5A47]">My Profile</h2>

          {!editMode && !passwordMode && (
            <div className="flex gap-3">
              <button
                onClick={() => setEditMode(true)}
                className="px-5 py-2 bg-[#7D5A47] text-white rounded-lg shadow"
              >
                Edit Profile
              </button>

              <button
                onClick={() => setPasswordMode(true)}
                className="px-5 py-2 border border-[#7D5A47] text-[#7D5A47] rounded-lg"
              >
                Change Password
              </button>
            </div>
          )}
        </div>

        {/* ----------------------- VIEW MODE ----------------------- */}
        {!editMode && !passwordMode && (
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="text-gray-500 text-sm">Full Name</label>
                <p className="text-lg font-semibold">{user.name}</p>
              </div>

              <div>
                <label className="text-gray-500 text-sm">Email Address</label>
                <p className="text-lg font-semibold">{user.email}</p>
              </div>

              <div>
                <label className="text-gray-500 text-sm">Phone Number</label>
                <p className="text-lg font-semibold">{user.phone}</p>
              </div>

              <div>
                <label className="text-gray-500 text-sm">Address</label>
                <p className="text-lg font-semibold">{user.address}</p>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------- EDIT MODE ----------------------- */}
        {editMode && (
          <div className="bg-white p-6 rounded-xl shadow-sm border space-y-5">

            <div>
              <label className="text-sm text-gray-600">Full Name</label>
              <input
                className="w-full p-3 border rounded-lg mt-1"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                className="w-full p-3 border rounded-lg mt-1"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Phone Number</label>
              <input
                className="w-full p-3 border rounded-lg mt-1"
                value={user.phone}
                onChange={(e) => setUser({ ...user, phone: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Address</label>
              <input
                className="w-full p-3 border rounded-lg mt-1"
                value={user.address}
                onChange={(e) => setUser({ ...user, address: e.target.value })}
              />
            </div>

            <div className="flex gap-4 mt-4">
              <button
                onClick={handleSaveProfile}
                className="px-6 py-3 bg-[#7D5A47] text-white rounded-lg shadow"
              >
                Save Changes
              </button>

              <button
                onClick={() => setEditMode(false)}
                className="px-6 py-3 bg-gray-300 text-black rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ----------------------- PASSWORD CHANGE ----------------------- */}
        {passwordMode && (
          <div className="bg-white p-6 rounded-xl shadow-sm border space-y-5">

            <div>
              <label className="text-sm text-gray-600">Current Password</label>
              <input
                type="password"
                className="w-full p-3 border rounded-lg mt-1"
                value={passwords.current}
                onChange={(e) =>
                  setPasswords({ ...passwords, current: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">New Password</label>
              <input
                type="password"
                className="w-full p-3 border rounded-lg mt-1"
                value={passwords.new}
                onChange={(e) =>
                  setPasswords({ ...passwords, new: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Confirm Password</label>
              <input
                type="password"
                className="w-full p-3 border rounded-lg mt-1"
                value={passwords.confirm}
                onChange={(e) =>
                  setPasswords({ ...passwords, confirm: e.target.value })
                }
              />
            </div>

            <div className="flex gap-4 mt-4">
              <button
                onClick={handlePasswordChange}
                className="px-6 py-3 bg-[#7D5A47] text-white rounded-lg shadow"
              >
                Update Password
              </button>

              <button
                onClick={() => setPasswordMode(false)}
                className="px-6 py-3 bg-gray-300 text-black rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default UserProfile;
