import { useState } from "react";
import "./App.css";
import AddTask from "./components/add-task";
import ShowTask from "./components/show-tasks";
import { Route, Router, Routes } from "react-router-dom";
import Navbar from "./components/navbar";

function App() {
  const [todo, setTodo] = useState([]);
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<AddTask setTodo={setTodo} />} />
        <Route
          path="/show-task"
          element={<ShowTask todo={todo} setTodo={setTodo} />}
        />
      </Routes>
    </>
  );
}

export default App;
