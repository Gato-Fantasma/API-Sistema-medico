import express from "express";
import medicoRoutes from "./routes/medicoRoutes";

const app = express();
app.use(express.json());

app.use("/api", medicoRoutes);

app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000/api/medicos");
});
