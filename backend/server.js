
require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Importation des routes
const authRoutes = require("./src/routes/authRoutes");
const taskRoutes = require("./src/routes/taskRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes API
app.use("/api/auth", authRoutes); //Connecter les URLs Auth à Express
app.use("/api/tasks", taskRoutes); //Connecter les URLs Tasks à Express

// Route de vérification
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TaskFlow API is running"
    });
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`TaskFlow API running on port ${PORT}`);
});
