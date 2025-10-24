import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex items-center justify-center p-6">
      <div className="text-center max-w-xl bg-white border border-gray-200 shadow-lg rounded-3xl px-10 py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to TaskMate</h1>
        <p className="text-gray-500 text-sm mb-8">
          A smart task management tool for admins and users.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-5">
          <button
            onClick={handleRedirect}
            className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-6 py-3 rounded-xl w-48 shadow transition-all duration-200"
          >
            Login as Admin
          </button>
          <button
            onClick={handleRedirect}
            className="bg-purple-100 hover:bg-purple-200 text-purple-700 px-6 py-3 rounded-xl w-48 shadow transition-all duration-200"
          >
            Login as User
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-6">TaskMate © 2025</p>
      </div>
    </div>
  );
};

export default LandingPage;
