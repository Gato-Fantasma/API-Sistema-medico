"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletarMedico = exports.atualizarMedico = exports.buscarMedico = exports.listarMedicos = exports.criarMedico = void 0;
let medicos = [];
const criarMedico = (req, res) => {
    const { crm, nome, especialidade } = req.body;
    if (medicos.find((m) => m.crm === crm)) {
        return res.status(400).json({ message: "CRM já cadastrado" });
    }
    const novoMedico = { crm, nome, especialidade };
    medicos.push(novoMedico);
    return res.status(201).json(novoMedico);
};
exports.criarMedico = criarMedico;
const listarMedicos = (req, res) => {
    return res.json(medicos);
};
exports.listarMedicos = listarMedicos;
const buscarMedico = (req, res) => {
    const { crm } = req.params;
    const medico = medicos.find((m) => m.crm === crm);
    if (!medico) {
        return res.status(404).json({ message: "Médico não encontrado" });
    }
    return res.json(medico);
};
exports.buscarMedico = buscarMedico;
const atualizarMedico = (req, res) => {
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
exports.atualizarMedico = atualizarMedico;
const deletarMedico = (req, res) => {
    const { crm } = req.params;
    const index = medicos.findIndex((m) => m.crm === crm);
    if (index === -1) {
        return res.status(404).json({ message: "Médico não encontrado" });
    }
    medicos.splice(index, 1);
    return res.status(204).send();
};
exports.deletarMedico = deletarMedico;
