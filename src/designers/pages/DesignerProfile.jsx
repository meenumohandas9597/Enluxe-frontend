import { useState } from "react";
import DesignerSidebar from "../components/DesignerSidebar";

const DesignerProfile = () => {
  const [profile, setProfile] = useState({
    name: "John Mathew",
    email: "johnmathew@example.com",
    phone: "+91 98765 43210",
    bio: "Experienced interior designer specializing in modern and modular interior solutions.",
    skills: ["3D Modeling", "Modular Kitchen Design", "Space Planning"],
  });

  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() !== "") {
      setProfile({ ...profile, skills: [...profile.skills, newSkill] });
      setNewSkill("");
    }
  };

  return (
    <div className="flex bg-[#F6F2ED] min-h-screen">
      <DesignerSidebar />

      <main className="flex-1 p-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
          <h2 className="text-2xl font-bold text-[#7D5A47]">Designer Profile</h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: Profile Picture */}
          <div className="flex flex-col items-center">
            <img
              src="https://i.pravatar.cc/200"
              alt="Designer"
              className="w-40 h-40 rounded-full border-4 border-[#E8DCD3] shadow-md"
            />
            <button className="mt-4 px-4 py-2 bg-[#7D5A47] text-white rounded-lg hover:bg-[#694a3a]">
              Change Photo
            </button>
          </div>

          {/* Right: Info */}
          <div className="col-span-2 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Full Name</label>
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full mt-1 p-3 border rounded-lg"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">Email</label>
              <input
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full mt-1 p-3 border rounded-lg"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">Phone Number</label>
              <input
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full mt-1 p-3 border rounded-lg"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">Bio</label>
              <textarea
                rows="4"
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full mt-1 p-3 border rounded-lg"
              />
            </div>

            {/* Skills Section */}
            <div>
              <label className="text-sm font-medium text-gray-600">Skills</label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {profile.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-[#F3EAE4] rounded-full text-sm text-[#7D5A47]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <div className="flex mt-3 gap-2">
                <input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="flex-1 p-2 border rounded-lg"
                  placeholder="Add new skill"
                />
                <button
                  onClick={addSkill}
                  className="px-4 py-2 bg-[#7D5A47] text-white rounded-lg"
                >
                  Add
                </button>
              </div>
            </div>

            <button className="mt-6 px-6 py-3 bg-[#7D5A47] text-white rounded-lg text-lg shadow-md hover:bg-[#6c4d3c]">
              Save Changes
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DesignerProfile;
