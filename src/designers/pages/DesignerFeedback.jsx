import DesignerSidebar from "../components/DesignerSidebar";
import { FiStar } from "react-icons/fi";

const DesignerFeedback = () => {
  // TEMP sample feedback — replace with API data later
  const feedbackList = [
    {
      id: 1,
      user: "Rahul Sharma",
      rating: 5,
      message: "Amazing designer! Very professional and understood all requirements perfectly.",
      date: "2025-02-10",
    },
    {
      id: 2,
      user: "Sneha Nair",
      rating: 4,
      message: "Good work overall, design delivery was slightly delayed but quality was great!",
      date: "2025-02-08",
    },
    {
      id: 3,
      user: "Vikram Raj",
      rating: 5,
      message: "Excellent design suggestions and great communication! Highly recommended.",
      date: "2025-02-01",
    },
  ];

  return (
    <div className="flex bg-[#F6F2ED] min-h-screen">
      <DesignerSidebar />

      <main className="flex-1 p-8">

        {/* Header */}
        <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
          <h2 className="text-2xl font-bold text-[#7D5A47]">Client Feedback</h2>
          <p className="text-gray-600">See what your clients say about your work</p>
        </div>

        {/* Feedback List */}
        <div className="space-y-6">
          {feedbackList.map((fb) => (
            <div
              key={fb.id}
              className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-lg transition"
            >
              {/* Top Row */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-lg text-gray-800">{fb.user}</h3>
                <span className="text-sm text-gray-500">{fb.date}</span>
              </div>

              {/* Rating Stars */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`text-xl ${
                      i < fb.rating ? "text-yellow-500" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Message */}
              <p className="text-gray-700 leading-relaxed">{fb.message}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DesignerFeedback;
