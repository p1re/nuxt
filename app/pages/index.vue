<template>
  <section>
    <div class="hero">
      <p class="eyebrow">L’EXPLORADOR MULTIVERSAL</p>
      <h1>Troba personatges de tots els universos.</h1>
      <p>Consulta llista, estat i detalls de personatges de Rick and Morty.</p>
      <NuxtLink class="primary-button" to="/search">Comença la cerca</NuxtLink>
    </div>

    <div v-if="pending" class="grid-state">Carregant personatges...</div>
    <div v-else-if="error" class="grid-state error">No s’ha pogut carregar la llista.</div>
    <div v-else class="card-grid">
      <ItemCard v-for="character in characters" :key="character.id" :item="character" />
    </div>
  </section>
</template>

<script setup>
import communicationManager from '~/services/communicationManager'

const { data, pending, error } = await useAsyncData(
  'featured-characters',
  () => communicationManager.getCharacters(1)
)

const characters = computed(() => data.value?.results?.slice(0, 8) || [])
</script>
