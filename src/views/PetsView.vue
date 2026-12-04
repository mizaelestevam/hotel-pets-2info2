<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { listarPets, listarTutores, normalizarPet } from '@/services/api';

const pets = ref([]);
const tutores = ref([]);
const erro = ref('');

async function carregarDados() {
  try {
    const [listaPets, listaTutores] = await Promise.all([
      listarPets(),
      listarTutores(),
    ]);
    pets.value = listaPets.map(normalizarPet);
    tutores.value = listaTutores;
  } catch (error) {
    erro.value = error.message;
  }
}

function nomeDoTutor(tutorId) {
  return tutores.value.find((tutor) => String(tutor.id) === String(tutorId))?.nome
    || 'Tutor não encontrado';
}

onMounted(carregarDados);
</script>

<template>
  <div>
    <header class="mb-4">
      <h1 class="text-2xl font-bold">Listagem de Pets</h1>
      <p class="text-body-secondary mb-0">Listagem dos Pets cadastrados no sistema.</p>
    </header>

    <div v-if="erro" class="alert alert-danger" role="alert">
      {{ erro }}. Verifique se a API FastAPI e o MySQL estão em execução.
    </div>

    <RouterLink class="btn btn-outline-primary mb-3" to="/pets/novo">Novo pet</RouterLink>

    <table class="table table-striped table-hover">
      <thead><tr><th>ID</th><th>Nome</th><th>Espécie</th><th>Tutor</th><th>Ações</th></tr></thead>
      <tbody>
        <tr v-for="pet in pets" :key="pet.id">
          <td>{{ pet.id }}</td>
          <td>{{ pet.nome }}</td>
          <td>{{ pet.especie }}</td>
          <td>{{ nomeDoTutor(pet.tutorId) }}</td>
          <td>
            <RouterLink :to="`/pets/${pet.id}`" class="btn btn-sm btn-outline-primary">Visualizar</RouterLink>
          </td>
        </tr>
        <tr v-if="!erro && pets.length === 0"><td colspan="5" class="text-center">Nenhum pet cadastrado.</td></tr>
      </tbody>
    </table>
  </div>
</template>
