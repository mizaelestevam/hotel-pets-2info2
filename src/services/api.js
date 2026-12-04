const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

async function requisitar(caminho) {
  const resposta = await fetch(`${API_URL}${caminho}`);
  const corpo = await resposta.json();

  if (!resposta.ok) {
    throw new Error(corpo.detail || `Falha na API (${resposta.status})`);
  }

  // A API didática retorna { dados, didatica }; views trabalham com dados.
  return corpo.dados;
}

export function listarTutores() {
  return requisitar('/tutores');
}

export function listarPets() {
  return requisitar('/pets');
}

export function consultarTutor(id) {
  return requisitar(`/tutores/${encodeURIComponent(id)}`);
}

export function consultarPet(id) {
  return requisitar(`/pets/${encodeURIComponent(id)}`);
}

export function normalizarPet(pet) {
  return { ...pet, tutorId: pet.tutor_id ?? pet.tutorId };
}
