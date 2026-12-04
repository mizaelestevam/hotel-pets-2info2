<script setup>
import { ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { consultarPet, consultarTutor } from '@/services/api';

const route = useRoute();
const pet = ref(null);
const tutor = ref(null);
const erro = ref('');

async function carregarPet() {
  pet.value = null;
  tutor.value = null;
  erro.value = '';
  try {
    const petEncontrado = await consultarPet(route.params.id);
    pet.value = petEncontrado;
    tutor.value = await consultarTutor(petEncontrado.tutor_id ?? petEncontrado.tutorId);
  } catch (error) {
    erro.value = error.message;
  }
}

watch(() => route.params.id, carregarPet, { immediate: true });
</script>

<template>
  <section class="container py-4">
    <RouterLink to="/pets" class="btn btn-outline-secondary mb-3">Voltar para Pets</RouterLink>
    <p v-if="erro" class="alert alert-danger" role="alert">{{ erro }}</p>
    <p v-else-if="pet === null">Carregando...</p>
    <div v-else>
      <h1>Nome do Pet: {{ pet.nome }}</h1>
      <p>Espécie: {{ pet.especie }}</p>
      <p v-if="tutor">Tutor: <RouterLink :to="`/tutores/${tutor.id}`">{{ tutor.nome }}</RouterLink></p>
    </div>
  </section>
</template>
