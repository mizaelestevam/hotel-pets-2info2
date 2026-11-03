<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';

const tutores = ref([]);
const pets = ref([]);
const API_URL = 'http://localhost:3000';

async function carregarDados() {
  const [respostaTutores, respostaPets] = await Promise.all([
    fetch(`${API_URL}/tutores`),
    fetch(`${API_URL}/pets`),
  ]);

  tutores.value = await respostaTutores.json();
  pets.value = await respostaPets.json();
}

function petsDoTutor(tutorId) {
  return pets.value.filter((pet) => String(pet.tutorId) === String(tutorId));
}

function nomesDosPets(tutorId) {
  const petsTutor = petsDoTutor(tutorId);

  return petsTutor.length > 0
    ? petsTutor.map((pet) => pet.nome).join(', ')
    : 'Nenhum pet';
}

async function excluirTutor(id) {
  const confirmarExclusao = window.confirm(
    'Deseja realmente excluir este tutor?',
  );

  if (!confirmarExclusao) {
    return;
  }

  await fetch(`${API_URL}/tutores/${id}`, {
    method: 'DELETE',
  });

  await carregarDados();
}

onMounted(carregarDados);
</script>

<template>
  <div>
    <header class="mb-4">
      <h1 class="text-2xl font-bold">Listagem de Tutores</h1>
      <p class="text-body-secondary mb-0">Listagem dos Tutores cadastrados.</p>
    </header>

    <RouterLink
      class="btn btn-outline-primary mb-3"
      to="/tutores/novo"
    >
      Novo tutor
    </RouterLink>

    <table class="table table-striped table-hover align-middle">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>CPF/CNPJ</th>
          <th>Telefone/ Celular/ WhatsApp</th>
          <th>Email</th>
          <th>Pets (Quantidade)</th>
          <th>Nomes Pets</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="tutor in tutores"
          :key="tutor.id"
        >
          <td>{{ tutor.id }}</td>
          <td>{{ tutor.nome }}</td>
          <td>{{ tutor.cpf_cnpj ?? tutor.cpf }}</td>
          <td>{{ tutor.telefone }}</td>
          <td>{{ tutor.email }}</td>
          <td>{{ petsDoTutor(tutor.id).length }}</td>
          <td>{{ nomesDosPets(tutor.id) }}</td>
          <td>
            <RouterLink
              :to="`/tutores/${tutor.id}`"
              class="btn btn-sm btn-outline-primary me-2"
            >
              Visualizar
            </RouterLink>
            <button
              class="btn btn-sm btn-outline-danger"
              @click="excluirTutor(tutor.id)"
            >
              Excluir
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
