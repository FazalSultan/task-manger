import React, { useState } from "react";

const AddTask = ({ setTodo }) => {
  const [formData, setFormData] = useState({
    taskName: "",
    taskDescription: "",
    completed: false,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setTodo((prev) => [...prev, formData]);

    setFormData({
      taskName: "",
      taskDescription: "",
    });
  };

  return (
    <div className="flex justify-center items-center mt-10 px-4">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Add New Task
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Task Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Task Name
            </label>
            <input
              type="text"
              name="taskName"
              required
              value={formData.taskName}
              onChange={handleChange}
              placeholder="Enter task name..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* Task Description */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description
            </label>
            <textarea
              name="taskDescription"
              required
              onChange={handleChange}
              value={formData.taskDescription}
              placeholder="Enter task description..."
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
