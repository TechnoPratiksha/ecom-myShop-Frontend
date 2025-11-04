import React from "react";
import "./Loader.css"; // we’ll put the CSS loader styles here

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-[70vh] bg-white">
      <div className="flex flex-col items-center space-y-3">
        {/* Animated bar loader */}
        <div className="loader"></div>

        {/* Text below loader */}
        <h3 className="text-gray-600 font-medium text-lg tracking-wide animate-pulse">
          Loading products...
        </h3>
      </div>
    </div>
  );
};

export default Loader;
