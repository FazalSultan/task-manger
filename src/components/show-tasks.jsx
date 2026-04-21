import React, { useState } from "react";
import { Link } from "react-router-dom";

const ShowTask = ({ todo, setTodo }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editValues, setEditValues] = useState({
    editTask: "",
    editDescripton: "",
  });


  const handleToggle = (index) => {
    const updatedTodos = todo.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item,
    );
    setTodo(updatedTodos);
  };

  const handleDelete = (index) => {
    setTodo((prev) => prev.filter((task, i) => i !== index));
  };

  const handleEdit = (index) => {
    setEditIndex(index);

    setEditValues({
      editTask: todo[index].taskName,
      editDescription: todo[index].taskDescription,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = (index) => {
    const updatedTodos = todo.map((item, i) =>
      i === index
        ? {
            ...item,
            taskName: editValues.editTask,
            taskDescription: editValues.editDescription,
          }
        : item,
    );

    setTodo(updatedTodos);
    setEditIndex(null); // exit edit mode
  };

  const completedTasks = todo.filter((t) => t.completed).length;
  const totalTasks = todo.length;

  return (
    <div className="mt-6 px-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Todo List</h2>

        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
          {completedTasks} / {totalTasks} Completed
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">S.No</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Task</th>
              <th className="px-4 py-2 text-left">Description</th>
              <th className="px-4 py-2 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {todo.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4 text-gray-500">
                  No tasks available <br />
                  Click{" "}
                  <Link
                    to="/"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    here
                  </Link>{" "}
                  to add a new task
                </td>
              </tr>
            ) : (
              todo.map((item, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{index + 1}</td>

                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={item.completed || false}
                      onChange={() => handleToggle(index)}
                      className="w-4 h-4 cursor-pointer"
                    />
                  </td>

                  <td
                    className={`px-4 py-2 ${
                      item.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {editIndex === index ? (
                      <input
                        type="text"
                        name="editTask"
                        value={editValues.editTask}
                        onChange={handleEditChange}
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      item.taskName
                    )}
                  </td>

                  <td
                    className={`px-4 py-2 ${
                      item.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {editIndex === index ? (
                      <input
                        type="text"
                        name="editDescription"
                        value={editValues.editDescription}
                        onChange={handleEditChange}
                        className="border px-2 py-1 rounded w-sm"
                      />
                    ) : (
                      item.taskDescription
                    )}
                  </td>

                  <td className="px-4 py-2 text-center space-x-2">
                    {editIndex === index ? (
                      <button
                        onClick={() => handleUpdate(index)}
                        className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(index)}
                        className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ShowTask;
