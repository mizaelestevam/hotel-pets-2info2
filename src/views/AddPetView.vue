<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { criarPet, listarTutores } from '@/services/api';

const router = useRouter();
const tutores = ref([]);
const erro = ref('');
const salvando = ref(false);
const novoPet = ref({ nome: '', especie: '', tutor_id: '' });

async function carregarTutores() {
  try {
    tutores.value = await listarTutores();
  } catch (error) {
    erro.value = error.message;
  }
}

async function salvarPet() {
  erro.value = '';
  salvando.value = true;
  try {
    await criarPet({
      nome: novoPet.value.nome,
      especie: novoPet.value.especie,
      tutor_id: Number(novoPet.value.tutor_id),
    });
    await router.push('/pets');
  } catch (error) {
    erro.value = error.message;
  } finally {
    salvando.value = false;
  }
}

onMounted(carregarTutores);
</script>

<template>
  <div>
    <header class="mb-4">
      <h1 class="text-2xl font-bold">Cadastrar Pet</h1>
      <p class="text-body-secondary mb-0">O pet será associado a um tutor cadastrado.</p>
    </header>

    <RouterLink class="btn btn-outline-primary mb-3" to="/pets">Lista de pets</RouterLink>
    <div v-if="erro" class="alert alert-danger" role="alert">{{ erro }}</div>

    <form class="row g-3" @submit.prevent="salvarPet">
      <div class="col-md-6">
        <label for="nome" class="form-label">Nome do pet</label>
        <input id="nome" v-model="novoPet.nome" class="form-control" required maxlength="120" />
      </div>
      <div class="col-md-6">
        <label for="especie" class="form-label">Espécie</label>
        <select id="especie" v-model="novoPet.especie" class="form-select" required>
          <option value="" disabled>Selecione a espécie</option>
          <option value="Cachorro">Cachorro</option>
          <option value="Gato">Gato</option>
          <option value="Coelho">Coelho</option>
          <option value="Tartaruga">Tartaruga</option>
          <option value="Outra">Outra</option>
        </select>
      </div>
      <div class="col-md-6">
        <label for="tutor" class="form-label">Tutor</label>
        <select id="tutor" v-model="novoPet.tutor_id" class="form-select" required>
          <option value="" disabled>Selecione um tutor</option>
          <option v-for="tutor in tutores" :key="tutor.id" :value="tutor.id">
            {{ tutor.nome }}
          </option>
        </select>
        <small v-if="tutores.length === 0 && !erro" class="text-muted">
          Cadastre um tutor antes de cadastrar um pet.
        </small>
      </div>
      <div class="col-12 d-flex gap-2">
        <RouterLink class="btn btn-secondary" to="/pets">Cancelar</RouterLink>
        <button class="btn btn-success" type="submit" :disabled="salvando || tutores.length === 0">
          {{ salvando ? 'Salvando...' : 'Cadastrar pet' }}
        </button>
      </div>
    </form>
  </div>
</template>
