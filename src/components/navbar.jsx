import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold tracking-wide">TaskManager</div>
        <div className="flex items-center space-x-6">
          <Link to={'/'} className="hover:text-gray-300 transition font-medium">
            Add Task
          </Link>
          <Link to={'/show-task'} className="hover:text-gray-300 transition font-medium">
            Show Task
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
