<template>
  <section>
    <div class="page-heading">
      <p class="eyebrow">BASE DE DADES</p>
      <h1>Cerca personatges</h1>
    </div>

    <SearchBar v-model="query" @submit="search(1)" />

    <div v-if="pending" class="grid-state">Carregant resultats...</div>
    <div v-else-if="error" class="grid-state error">{{ error }}</div>
    <div v-else-if="characters.length" class="card-grid">
      <ItemCard v-for="character in characters" :key="character.id" :item="character" />
    </div>
    <div v-else class="grid-state">Escriu un nom per començar la cerca.</div>

    <nav v-if="info" class="pagination" aria-label="Paginació">
      <button type="button" :disabled="!info.prev" @click="search(getPage(info.prev))">Anterior</button>
      <span>Pàgina {{ getPage(info.next) ? getPage(info.next) - 1 : getPage(info.prev) + 1 }}</span>
      <button type="button" :disabled="!info.next" @click="search(getPage(info.next))">Següent</button>
    </nav>
  </section>
</template>

<script setup>
import { useSearch } from '~/composables/useSearch'

const route = useRoute()
const { query, characters, info, pending, error, search } = useSearch(
  typeof route.query.q === 'string' ? route.query.q : ''
)

function getPage(url) {
  if (!url) return 0
  return Number(new URL(url).searchParams.get('page') || 1)
}

if (query.value) {
  await search(1)
}
</script>
