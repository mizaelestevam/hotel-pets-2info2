const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

async function requisitar(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, opcoes);
  } catch {
    throw new Error('Não foi possível conectar à API. Confira se o FastAPI está rodando.');
  }

  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.detail || `Falha na API (${resposta.status})`);
  }

  // A API didática retorna { dados, didatica }; as telas usam apenas os dados.
  return corpo.dados ?? corpo;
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

export function criarTutor(tutor) {
  return requisitar('/tutores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tutor),
  });
}

export function criarPet(pet) {
  return requisitar('/pets', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pet),
  });
}

export function normalizarPet(pet) {
  return { ...pet, tutorId: pet.tutor_id ?? pet.tutorId };
}
