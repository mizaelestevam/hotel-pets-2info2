<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { listarPets, listarTutores, normalizarPet } from '@/services/api';

const tutores = ref([]);
const pets = ref([]);
const erro = ref('');

async function carregarDados() {
  try {
    const [listaTutores, listaPets] = await Promise.all([
      listarTutores(),
      listarPets(),
    ]);
    tutores.value = listaTutores;
    pets.value = listaPets.map(normalizarPet);
  } catch (error) {
    erro.value = error.message;
  }
}

function petsDoTutor(tutorId) {
  return pets.value.filter((pet) => String(pet.tutorId) === String(tutorId));
}

function nomesDosPets(tutorId) {
  const petsTutor = petsDoTutor(tutorId);
  return petsTutor.length ? petsTutor.map((pet) => pet.nome).join(', ') : 'Nenhum pet';
}

onMounted(carregarDados);
</script>

<template>
  <div>
    <header class="mb-4">
      <h1 class="text-2xl font-bold">Listagem de Tutores</h1>
      <p class="text-body-secondary mb-0">Listagem dos Tutores cadastrados.</p>
    </header>

    <div v-if="erro" class="alert alert-danger" role="alert">
      {{ erro }}. Verifique se a API FastAPI e o MySQL estão em execução.
    </div>

    <RouterLink class="btn btn-outline-primary mb-3" to="/tutores/novo">
      Novo tutor
    </RouterLink>

    <table class="table table-striped table-hover align-middle">
      <thead>
        <tr>
          <th>ID</th><th>Nome</th><th>CPF/CNPJ</th><th>Telefone</th><th>Email</th>
          <th>Pets (Quantidade)</th><th>Nomes Pets</th><th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="tutor in tutores" :key="tutor.id">
          <td>{{ tutor.id }}</td>
          <td>{{ tutor.nome }}</td>
          <td>{{ tutor.cpf_cnpj }}</td>
          <td>{{ tutor.telefone }}</td>
          <td>{{ tutor.email }}</td>
          <td>{{ petsDoTutor(tutor.id).length }}</td>
          <td>{{ nomesDosPets(tutor.id) }}</td>
          <td>
            <RouterLink :to="`/tutores/${tutor.id}`" class="btn btn-sm btn-outline-primary">
              Visualizar
            </RouterLink>
          </td>
        </tr>
        <tr v-if="!erro && tutores.length === 0">
          <td colspan="8" class="text-center">Nenhum tutor cadastrado.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
