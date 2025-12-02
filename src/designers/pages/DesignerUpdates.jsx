import { useState } from "react";
import DesignerSidebar from "../components/DesignerSidebar";
import { FiUpload } from "react-icons/fi";

const DesignerUpdates = () => {
  const [updates, setUpdates] = useState([]);
  const [formData, setFormData] = useState({
    projectId: "",
    title: "",
    description: "",
    image: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.projectId || !formData.title) return;

    const newUpdate = {
      id: Date.now(),
      ...formData,
      date: new Date().toLocaleDateString(),
    };

    setUpdates([newUpdate, ...updates]);

    // Clear form
    setFormData({ projectId: "", title: "", description: "", image: "" });
  };

  return (
    <div className="flex bg-[#F6F2ED] min-h-screen">
      <DesignerSidebar />

      <main className="flex-1 p-8">

        {/* Page Title */}
        <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
          <h2 className="text-2xl font-bold text-[#7D5A47]">Project Updates</h2>
          <p className="text-gray-600">
            Share the latest progress with clients. These updates will be visible in their dashboard.
          </p>
        </div>

        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-sm border mb-10 space-y-5"
        >
          {/* Project ID */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Project ID / Client Name
            </label>
            <input
              type="text"
              value={formData.projectId}
              onChange={(e) =>
                setFormData({ ...formData, projectId: e.target.value })
              }
              placeholder="Enter project ID or client name"
              className="w-full mt-1 p-3 border rounded-lg"
            />
          </div>

          {/* Update Title */}
          <div>
            <label className="text-sm font-medium text-gray-600">Update Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Eg: Electrical work completed"
              className="w-full mt-1 p-3 border rounded-lg"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-600">Description</label>
            <textarea
              rows="4"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Explain what progress happened..."
              className="w-full mt-1 p-3 border rounded-lg"
            />
          </div>

          {/* Image (Optional) */}
           {/* Image Upload */}
          <div>
            <label className="font-medium text-gray-700">Upload Images</label>
            <div className="border border-dashed p-6 rounded-lg mt-2 text-center bg-[#F9F5F2]">
              <label htmlFor="uploadimg">
                  <FiUpload className="mx-auto text-4xl text-[#7D5A47] mb-3" />
                  <p className="text-gray-600 mb-3">Upload work progress photos</p>
                  <input
                    type="file"
                    multiple
                    id="uploadimg"
                    style={{display: "none"}}
                    className="cursor-pointer"
                  />
              </label>
            </div>
            </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="px-6 py-3 bg-[#7D5A47] text-white rounded-lg text-lg shadow-md hover:bg-[#6c4d3c]"
          >
            Submit Update
          </button>
        </form>

        {/* Display Submitted Updates */}
        <h3 className="text-xl font-bold text-[#7D5A47] mb-4">Recent Updates</h3>

        <div className="space-y-6">
          {updates.map((u) => (
            <div
              key={u.id}
              className="bg-white p-6 rounded-xl shadow-sm border"
            >
              <div className="flex justify-between">
                <h4 className="text-xl font-semibold">{u.title}</h4>
                <span className="text-gray-500 text-sm">{u.date}</span>
              </div>

              <p className="text-gray-600 mt-2">{u.description}</p>

              <p className="mt-2 text-sm text-gray-500">
                <strong>Project:</strong> {u.projectId}
              </p>

              {u.image && (
                <img
                  src={u.image}
                  alt="status update"
                  className="w-full h-48 object-cover rounded mt-4 border"
                />
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DesignerUpdates;
