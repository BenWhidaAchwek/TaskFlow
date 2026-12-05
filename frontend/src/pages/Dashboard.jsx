
import { useState } from "react";
import TaskCard from "../components/TaskCard";
import AddTask from "../components/AddTask";
import "./Dashboard.css";

function Dashboard() {

  // Liste initiale des tâches (données temporaires)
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

  // Contrôle l'affichage du formulaire
  const [showAddForm, setShowAddForm] = useState(false);

  // Ajouter une nouvelle tâche
  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
    setShowAddForm(false);
  };

  // Supprimer une tâche
  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Modifier le titre d'une tâche
  const handleEdit = (task) => {
    const newTitle = prompt(
      "Enter the new task title:",
      task.title
    );

    if (newTitle && newTitle.trim()) {
      setTasks(tasks.map(t =>
        t.id === task.id
          ? { ...t, title: newTitle.trim() }
          : t
      ));
    }
  };

  // Calcul automatique des statistiques
  const stats = [
    {
      title: "Total Tasks",
      number: tasks.length,
      color: "#6c63ff"
    },
    {
      title: "To Do",
      number: tasks.filter(t => t.status === "To Do").length,
      color: "#f39c12"
    },
    {
      title: "In Progress",
      number: tasks.filter(t => t.status === "In Progress").length,
      color: "#3498db"
    },
    {
      title: "Completed",
      number: tasks.filter(t => t.status === "Completed").length,
      color: "#2ecc71"
    }
  ];

  return (
    <div className="dashboard-content">

      {/* Message de bienvenue */}
      <div className="welcome-section">
        <h1>Welcome to Task Flow!</h1>
        <p>Manage your tasks and stay productive.</p>
      </div>

      {/* Bouton pour afficher le formulaire */}
      <button
        className="add-task-button"
        onClick={() => setShowAddForm(true)}
      >
        + Add New Task
      </button>

      {/* Formulaire d'ajout */}
      {showAddForm && (
        <AddTask
          onAdd={handleAddTask}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {/* Statistiques */}
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h3>{stat.title}</h3>
            <h2 style={{ color: stat.color }}>
              {stat.number}
            </h2>
          </div>
        ))}
      </div>

      {/* Liste des tâches */}
      <div className="tasks-section">
        <h2>Recent Tasks</h2>

        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}

        {tasks.length === 0 && (
          <p>No tasks available. Add your first task!</p>
        )}
      </div>

    </div>
  );
}

export default Dashboard;
