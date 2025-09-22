import { Request, Response } from "express";

let medicos: any[] = [];

export const criarMedico = (req: Request, res: Response) => {
  const { crm, nome, especialidade } = req.body;

  if (medicos.find((m) => m.crm === crm)) {
    return res.status(400).json({ message: "CRM já cadastrado" });
  }

  const novoMedico = { crm, nome, especialidade };
  medicos.push(novoMedico);

  return res.status(201).json(novoMedico);
};

export const listarMedicos = (req: Request, res: Response) => {
  return res.json(medicos);
};

export const buscarMedico = (req: Request, res: Response) => {
  const { crm } = req.params;
  const medico = medicos.find((m) => m.crm === crm);

  if (!medico) {
    return res.status(404).json({ message: "Médico não encontrado" });
  }

  return res.json(medico);
};

export const atualizarMedico = (req: Request, res: Response) => {
  const { crm } = req.params;
  const { nome, especialidade } = req.body;

  const medico = medicos.find((m) => m.crm === crm);

  if (!medico) {
    return res.status(404).json({ message: "Médico não encontrado" });
  }

  medico.nome = nome;
  medico.especialidade = especialidade;

  return res.json(medico);
};

export const deletarMedico = (req: Request, res: Response) => {
  const { crm } = req.params;
  const index = medicos.findIndex((m) => m.crm === crm);

  if (index === -1) {
    return res.status(404).json({ message: "Médico não encontrado" });
  }

  medicos.splice(index, 1);

  return res.status(204).send();
};
