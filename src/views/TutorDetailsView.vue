<script setup>
import { ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { consultarTutor, listarPets, normalizarPet } from '@/services/api';

const route = useRoute();
const tutor = ref(null);
const petsDoTutor = ref([]);
const erro = ref('');

async function carregarTutorEPets() {
  tutor.value = null;
  erro.value = '';
  try {
    const idTutor = route.params.id;
    const [tutorEncontrado, todosPets] = await Promise.all([
      consultarTutor(idTutor),
      listarPets(),
    ]);
    tutor.value = tutorEncontrado;
    petsDoTutor.value = todosPets
      .map(normalizarPet)
      .filter((pet) => String(pet.tutorId) === String(idTutor));
  } catch (error) {
    erro.value = error.message;
  }
}

watch(() => route.params.id, carregarTutorEPets, { immediate: true });
</script>

<template>
  <div class="container py-4">
    <header class="mb-4 d-flex justify-content-between align-items-center">
      <div>
        <h1 class="text-2xl font-bold">Detalhes do Tutor</h1>
        <p class="text-body-secondary mb-0">Dados consultados pela API FastAPI.</p>
      </div>
      <RouterLink to="/tutores" class="btn btn-outline-secondary">Voltar para Tutores</RouterLink>
    </header>

    <div v-if="erro" class="alert alert-danger" role="alert">{{ erro }}</div>
    <p v-else-if="tutor === null">Carregando informações...</p>
    <div v-else class="d-flex flex-column gap-4">
      <section class="card p-4 shadow-sm">
        <h2 class="h4 mb-3">Dados do Tutor</h2>
        <p><strong>ID:</strong> {{ tutor.id }}</p>
        <p><strong>Nome:</strong> {{ tutor.nome }}</p>
        <p><strong>CPF/CNPJ:</strong> {{ tutor.cpf_cnpj || '—' }}</p>
        <p><strong>Telefone:</strong> {{ tutor.telefone }}</p>
        <p><strong>E-mail:</strong> {{ tutor.email || '—' }}</p>
        <p><strong>Data de nascimento:</strong> {{ tutor.data_nascimento || tutor.data || '—' }}</p>
      </section>

      <section class="card p-4 shadow-sm">
        <h2 class="h4 mb-3">Endereço</h2>
        <p v-for="(valor, campo) in tutor.endereco" :key="campo">
          <strong>{{ campo }}:</strong> {{ valor || '—' }}
        </p>
      </section>

      <section class="card p-4 shadow-sm">
        <h2 class="h4 mb-3">Pets vinculados ({{ petsDoTutor.length }})</h2>
        <p v-if="petsDoTutor.length === 0">Este tutor ainda não possui pets cadastrados.</p>
        <ul v-else>
          <li v-for="pet in petsDoTutor" :key="pet.id">
            <RouterLink :to="`/pets/${pet.id}`">{{ pet.nome }} — {{ pet.especie }}</RouterLink>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
