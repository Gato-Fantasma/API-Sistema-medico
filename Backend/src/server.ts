import express, { Application } from "express";
import medicoRoutes from "./routes/medicoRoutes";

const app: Application = express();

// Middleware para interpretar JSON
app.use(express.json());

// Rotas
app.use("/api", medicoRoutes);

// Exporta o app como default
export default app;
