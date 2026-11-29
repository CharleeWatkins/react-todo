import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/header";
import AddPage from "./pages/AddPage";
import EditPage from "./pages/EditPage";
import ViewPage from "./pages/ViewPage";
import type { Task } from "./types/task";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={<Header tasks={tasks} setTasks={setTasks} />}
        />
        <Route
          path="/new"
          element={<AddPage tasks={tasks} setTasks={setTasks} />}
        />
        <Route
          path="/edit/:id"
          element={<EditPage tasks={tasks} setTasks={setTasks} />}
        />
        <Route path="/view/:id" element={<ViewPage tasks={tasks} />} />
      </Routes>
    </div>
  );
}

export default App;
