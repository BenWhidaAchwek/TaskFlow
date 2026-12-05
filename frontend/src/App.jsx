import Register from "./pages/Register";
import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AllTasks from "./pages/AllTasks";
import Completed from "./pages/Completed";
import Login from "./pages/Login";

import EditTask from "./components/EditTask";

import "./App.css";

function App() {
  const location = useLocation();

  const [selectedTask, setSelectedTask] = useState(null);

  // État partagé : toutes les tâches de l'application
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete DevOps Lab",
      description: "Finish the Task Flow frontend",
      status: "In Progress",
      priority: "High"
    },
    {
      id: 2,
      title: "Study React",
      description: "Learn React components and hooks",
      status: "To Do",
      priority: "Medium"
    },
    {
      id: 3,
      title: "Create GitHub repository",
      description: "Upload the project to GitHub",
      status: "Completed",
      priority: "Low"
    }
  ]);

  // Ajouter une tâche
  const handleAddTask = (newTask) => {
    setTasks((previousTasks) => [
      ...previousTasks,
      newTask
    ]);
  };

  // Supprimer une tâche
  const handleDelete = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  // Ouvrir la fenêtre de modification
  const handleEdit = (task) => {
    setSelectedTask(task);
  };

  // Enregistrer les modifications
  const handleSaveEdit = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );

    setSelectedTask(null);
  };

  // Afficher Login sans Sidebar ni Navbar
  if (location.pathname === "/login") {
  return <Login />;
}

if (location.pathname === "/register") {
  return <Register />;
}

  // Afficher les pages principales de TaskFlow
  return (
    <div className="app-container">

      {selectedTask && (
        <EditTask
          task={selectedTask}
          onSave={handleSaveEdit}
          onCancel={() => setSelectedTask(null)}
        />
      )}

      <Sidebar />

      <main className="main-content">

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                onAddTask={handleAddTask}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            }
          />

          <Route
            path="/tasks"
            element={
              <AllTasks
                tasks={tasks}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            }
          />

          <Route
            path="/completed"
            element={
              <Completed
                tasks={tasks}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            }
          />
        </Routes>

      </main>
    </div>
  );
}

export default App;
