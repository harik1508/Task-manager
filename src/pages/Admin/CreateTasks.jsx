import React, { useState, useEffect, useRef } from "react";

const CreateTasks = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [attachmentFile, setAttachmentFile] = useState(null);
  const [assignees, setAssignees] = useState([]);
  const [priority, setPriority] = useState("low");
  const [dueDate, setDueDate] = useState("");
  const [users, setUsers] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const teamUsers = storedUsers.filter((user) => user.role === "user");
    setUsers(teamUsers);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title,
      description,
      attachmentUrl,
      attachmentFile,
      assignees,
      priority,
      dueDate,
      createdOn: new Date().toLocaleDateString(),
      status: "pending",
    };

    const existingTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    localStorage.setItem("tasks", JSON.stringify([...existingTasks, newTask]));

    setTitle("");
    setDescription("");
    setAttachmentUrl("");
    setAttachmentFile(null);
    setAssignees([]);
    setPriority("low");
    setDueDate("");
    alert("Task created successfully!");
  };

  const toggleAssignee = (email) => {
    setAssignees((prev) =>
      prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    );
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) setAttachmentFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto bg-[#fef9f9] shadow-xl rounded-2xl mt-10">
      <h2 className="text-3xl font-bold text-[#374151] mb-8">🎯 Create New Task</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Title */}
        <div>
          <label className="block text-gray-700 mb-2 font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300 bg-[#fff5f5]"
          />
        </div>

        {/* Due Date */}
        <div>
          <label className="block text-gray-700 mb-2 font-medium">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-[#f7f5ff]"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 mb-2 font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-300 bg-[#fffde7]"
          />
        </div>

        {/* Attachment URL */}
        <div>
          <label className="block text-gray-700 mb-2 font-medium">Attachment URL</label>
          <input
            type="url"
            value={attachmentUrl}
            onChange={(e) => setAttachmentUrl(e.target.value)}
            placeholder="https://example.com/file"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-300 bg-[#e6f9f8]"
          />
        </div>

        {/* File Upload (Drag & Drop) */}
        <div
          onDrop={handleFileDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`w-full h-full border-2 border-dashed rounded-xl px-4 py-6 text-center transition ${
            isDragging ? "border-pink-500 bg-pink-50" : "border-gray-300 bg-gray-50"
          }`}
        >
          <p className="text-gray-600">
            {attachmentFile ? `📎 ${attachmentFile.name}` : "Drag & drop file here or click below"}
          </p>
          <input
            type="file"
            onChange={(e) => setAttachmentFile(e.target.files[0])}
            className="mt-3"
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block text-gray-700 mb-2 font-medium">Priority</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-[#f0f7ff]"
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>

        {/* Assignees Dropdown */}
        <div ref={dropdownRef} className="relative">
          <label className="block text-gray-700 mb-2 font-medium">Assign To</label>
          <div
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-[#fdf3ff] cursor-pointer focus:outline-none"
          >
            {assignees.length > 0 ? assignees.join(", ") : "Select team members"}
            <span className="float-right text-gray-500">&#9662;</span>
          </div>
          {dropdownOpen && (
            <div className="absolute mt-1 z-50 w-full bg-white border border-gray-300 rounded-xl shadow-md max-h-40 overflow-y-auto">
              {users.map((user) => (
                <label
                  key={user.email}
                  className="block px-4 py-2 hover:bg-purple-100 cursor-pointer flex items-center space-x-2"
                >
                  <input
                    type="checkbox"
                    checked={assignees.includes(user.email)}
                    onChange={() => toggleAssignee(user.email)}
                  />
                  <span>{user.email}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 text-right mt-4">
          <button
            type="submit"
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-xl transition-all duration-300"
          >
            ➕ Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTasks;
