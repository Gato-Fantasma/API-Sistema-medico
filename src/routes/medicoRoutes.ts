import { Router } from "express";
import {
  criarMedico,
  listarMedicos,
  buscarMedico,
  atualizarMedico,
  deletarMedico,
} from "../controllers/medicoController";

const router = Router();

router.post("/medicos", criarMedico);
router.get("/medicos", listarMedicos);
router.get("/medicos/:crm", buscarMedico);
router.put("/medicos/:crm", atualizarMedico);
router.delete("/medicos/:crm", deletarMedico);

export default router;
