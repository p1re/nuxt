<template>
  <section>
    <div class="page-heading">
      <p class="eyebrow">COL·LECCIÓ PERSONAL</p>
      <h1>Els meus favorits</h1>
    </div>

    <div v-if="favoritesStore.count" class="card-grid">
      <ItemCard v-for="character in favoritesStore.items" :key="character.id" :item="character" />
    </div>
    <div v-else class="empty-state">
      <span aria-hidden="true">☆</span>
      <p>No tens personatges favorits encara.</p>
      <NuxtLink class="primary-button" to="/search">Explorar personatges</NuxtLink>
    </div>
  </section>
</template>

<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

const favoritesStore = useFavoritesStore()

onMounted(() => {
  favoritesStore.hydrate()
})
</script>
