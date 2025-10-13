// Estrutura do médico
interface Medico {
  crm: string; // valor único
  nome: string;
  especialidade: string;
}

// "Banco de dados" em memória
let medicos: Medico[] = [];