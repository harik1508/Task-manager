import React, { useState } from "react";
import Sidebar from "../../components/admin/SideBar";
import CreateTasks from "./CreateTasks";

const stats = [
  { label: "Total Tasks", value: 128, icon: "📋", color: "bg-blue-500" },
  { label: "Completed", value: 102, icon: "✅", color: "bg-green-500" },
  { label: "Pending", value: 15, icon: "⏳", color: "bg-yellow-500" },
  { label: "In Progress", value: 11, icon: "🔄", color: "bg-indigo-500" },
];

const Dashboard = () => {
  const now = new Date();
  const istTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const hours = istTime.getHours();

  const greeting =
    hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";

  const formattedDate = istTime.toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const [showCreateTask, setShowCreateTask] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
      <Sidebar setShowCreateTask={setShowCreateTask} />
      <main className="flex-1 p-6">
        <div className="bg-white shadow-md rounded-2xl p-6 mb-6">
          <h2 className="text-3xl font-bold text-black mb-2">
            {greeting}, Admin! 👋
          </h2>
          <p className="text-gray-500 text-sm">{formattedDate}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {stats.map((item) => (
              <div
                key={item.label}
                className="flex items-center bg-gray-50 rounded-lg shadow p-4"
              >
                <div className={`${item.color} w-1 h-12 rounded mr-4`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                  <div className="flex items-center">
                    <span className="text-xl mr-2">{item.icon}</span>
                    <span className="text-2xl font-semibold">{item.value}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showCreateTask && (
          <div className="bg-white p-6 rounded-2xl shadow mb-6">
            <CreateTasks />
          </div>
        )}

        <p className="text-gray-600">
          Select an option from the sidebar to get started.
        </p>
      </main>
    </div>
  );
};

export default Dashboard;
