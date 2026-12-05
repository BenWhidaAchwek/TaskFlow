
import "./Dashboard.css";

function Dashboard() {
  const stats = [
    { title: "Total Tasks", number: 12, color: "#6c63ff" },
    { title: "To Do", number: 4, color: "#f39c12" },
    { title: "In Progress", number: 5, color: "#3498db" },
    { title: "Completed", number: 3, color: "#2ecc71" },
  ];

  return (
    <div className="dashboard-content">

      <div className="welcome-section">
        <h1>Welcome to Task Flow!</h1>
        <p>Manage your tasks and stay productive.</p>
      </div>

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

    </div>
  );
}

export default Dashboard;
