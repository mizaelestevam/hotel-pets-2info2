<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { criarTutor } from '@/services/api';

const router = useRouter();
const erro = ref('');
const salvando = ref(false);

const novoTutor = ref({
  nome: '',
  telefone: '',
  cpf_cnpj: '',
  email: '',
  data_nascimento: '',
  endereco: {
    rua: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    cep: '',
  },
});

async function salvarTutor() {
  erro.value = '';
  salvando.value = true;
  try {
    await criarTutor(novoTutor.value);
    await router.push('/tutores');
  } catch (error) {
    erro.value = error.message;
  } finally {
    salvando.value = false;
  }
}
</script>

<template>
  <div>
    <header class="mb-4">
      <h1 class="text-2xl font-bold">Cadastrar Tutor</h1>
      <p class="text-body-secondary mb-0">Preencha os dados e salve no banco pela API.</p>
    </header>

    <RouterLink class="btn btn-outline-primary mb-3" to="/tutores">Lista de tutores</RouterLink>
    <div v-if="erro" class="alert alert-danger" role="alert">{{ erro }}</div>

    <form class="row g-3" @submit.prevent="salvarTutor">
      <div class="col-12"><h2 class="h5">Dados do tutor</h2></div>
      <div class="col-md-6">
        <label for="nome" class="form-label">Nome completo</label>
        <input id="nome" v-model="novoTutor.nome" class="form-control" required maxlength="120" />
      </div>
      <div class="col-md-6">
        <label for="cpf" class="form-label">CPF/CNPJ</label>
        <input id="cpf" v-model="novoTutor.cpf_cnpj" class="form-control" maxlength="20" />
      </div>
      <div class="col-md-6">
        <label for="telefone" class="form-label">Telefone</label>
        <input id="telefone" v-model="novoTutor.telefone" class="form-control" required maxlength="30" />
      </div>
      <div class="col-md-6">
        <label for="email" class="form-label">E-mail</label>
        <input id="email" v-model="novoTutor.email" type="email" class="form-control" />
      </div>
      <div class="col-md-6">
        <label for="data-nascimento" class="form-label">Data de nascimento</label>
        <input id="data-nascimento" v-model="novoTutor.data_nascimento" type="date" class="form-control" />
      </div>

      <div class="col-12"><h2 class="h5 mt-2">Endereço</h2></div>
      <div class="col-md-6">
        <label for="rua" class="form-label">Rua</label>
        <input id="rua" v-model="novoTutor.endereco.rua" class="form-control" />
      </div>
      <div class="col-md-3">
        <label for="numero" class="form-label">Número</label>
        <input id="numero" v-model="novoTutor.endereco.numero" class="form-control" />
      </div>
      <div class="col-md-3">
        <label for="cep" class="form-label">CEP</label>
        <input id="cep" v-model="novoTutor.endereco.cep" class="form-control" maxlength="15" />
      </div>
      <div class="col-md-4">
        <label for="bairro" class="form-label">Bairro</label>
        <input id="bairro" v-model="novoTutor.endereco.bairro" class="form-control" />
      </div>
      <div class="col-md-5">
        <label for="cidade" class="form-label">Cidade</label>
        <input id="cidade" v-model="novoTutor.endereco.cidade" class="form-control" />
      </div>
      <div class="col-md-3">
        <label for="estado" class="form-label">Estado (UF)</label>
        <input id="estado" v-model="novoTutor.endereco.estado" class="form-control" maxlength="2" />
      </div>

      <div class="col-12 d-flex gap-2">
        <RouterLink class="btn btn-secondary" to="/tutores">Cancelar</RouterLink>
        <button class="btn btn-success" type="submit" :disabled="salvando">
          {{ salvando ? 'Salvando...' : 'Cadastrar tutor' }}
        </button>
      </div>
    </form>
  </div>
</template>
