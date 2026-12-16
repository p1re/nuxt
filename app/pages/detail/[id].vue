<template>
  <section>
    <NuxtLink class="back-link" to="/search">← Tornar a la cerca</NuxtLink>

    <div v-if="pending" class="grid-state">Carregant detalls...</div>
    <div v-else-if="error" class="detail-error">
      <h1>Personatge no trobat</h1>
      <p>No hem pogut carregar la seva informació.</p>
    </div>

    <article v-else-if="character" class="detail-layout">
      <img class="detail-image" :src="character.image" :alt="character.name">
      <div class="detail-content">
        <p class="eyebrow">#{{ character.id }} · {{ character.gender }}</p>
        <h1>{{ character.name }}</h1>
        <p class="detail-status">
          <span :class="['status-dot', character.status.toLowerCase()]"></span>
          {{ character.status }} · {{ character.species }}
        </p>

        <dl class="detail-list">
          <div>
            <dt>Origen</dt>
            <dd>{{ character.origin?.name }}</dd>
          </div>
          <div>
            <dt>Última ubicació</dt>
            <dd>{{ character.location?.name }}</dd>
          </div>
          <div>
            <dt>Tipus</dt>
            <dd>{{ character.type || 'Sense tipus' }}</dd>
          </div>
          <div>
            <dt>Episodis</dt>
            <dd>{{ character.episode?.length || 0 }}</dd>
          </div>
        </dl>

        <button
          class="primary-button favorite-detail"
          type="button"
          @click="favoritesStore.toggle(character)"
        >
          {{ favoritesStore.isFavorite(character.id) ? '★ Treure de favorits' : '☆ Afegir a favorits' }}
        </button>
      </div>
    </article>
  </section>
</template>

<script setup>
import { useItem } from '~/composables/useItem'
import { useFavoritesStore } from '~/stores/favoritesStore'

const route = useRoute()
const favoritesStore = useFavoritesStore()
const { data: character, pending, error } = await useItem(route.params.id)
</script>
