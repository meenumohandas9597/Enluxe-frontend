import React from "react";
import { Link } from "react-router-dom";

function PageNotFound () {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F9F4EC] px-4">
      
      <h1 className="text-6xl md:text-8xl font-bold text-[#7D5A47] mb-6">404</h1>
      
      <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-[#7D5A47]">
        Page Not Found
      </h2>
      
      <p className="text-gray-700 mb-8 text-center max-w-md">
        Oops! The page you are looking for does not exist or has been moved.
      </p>
      
      <Link
        to="/"
        className="px-6 py-3 bg-[#7D5A47] text-white font-semibold rounded-lg hover:bg-white hover:text-[#7D5A47] border border-[#7D5A47] transition"
      >
        Go Back Home
      </Link>

    </div>
  );
};

export default PageNotFound;
