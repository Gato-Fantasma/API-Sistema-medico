import express, { Request, Response } from "express";

const app = express();
app.use(express.json()); // Permite receber JSON no body

// Estrutura do médico
interface Medico {
  crm: string; // valor único
  nome: string;
  especialidade: string;
}

// "Banco de dados" em memória
let medicos: Medico[] = [];

// CREATE - adicionar médico
app.post("/medicos", (req: Request, res: Response) => {
  const { crm, nome, especialidade } = req.body;

  // Verificar se já existe CRM
  if (medicos.find((m) => m.crm === crm)) {
    return res.status(400).json({ message: "CRM já cadastrado" });
  }

  const novoMedico: Medico = { crm, nome, especialidade };
  medicos.push(novoMedico);

  return res.status(201).json(novoMedico);
});

// READ - listar todos
app.get("/medicos", (req: Request, res: Response) => {
  return res.json(medicos);
});

// READ - buscar por CRM
app.get("/medicos/:crm", (req: Request, res: Response) => {
  const { crm } = req.params;
  const medico = medicos.find((m) => m.crm === crm);

  if (!medico) {
    return res.status(404).json({ message: "Médico não encontrado" });
  }

  return res.json(medico);
});

// UPDATE - atualizar médico
app.put("/medicos/:crm", (req: Request, res: Response) => {
  const { crm } = req.params;
  const { nome, especialidade } = req.body;

  const medico = medicos.find((m) => m.crm === crm);

  if (!medico) {
    return res.status(404).json({ message: "Médico não encontrado" });
  }

  medico.nome = nome || medico.nome;
  medico.especialidade = especialidade || medico.especialidade;

  return res.json(medico);
});

// DELETE - remover médico
app.delete("/medicos/:crm", (req: Request, res: Response) => {
  const { crm } = req.params;
  const index = medicos.findIndex((m) => m.crm === crm);

  if (index === -1) {
    return res.status(404).json({ message: "Médico não encontrado" });
  }

  medicos.splice(index, 1);
  return res.status(204).send();
});

// Servidor rodando
app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000");
});
