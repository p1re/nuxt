<template>
  <article class="item-card">
    <NuxtLink :to="`/detail/${item.id}`" class="card-image">
      <img :src="item.image" :alt="item.name" loading="lazy">
    </NuxtLink>
    <div class="card-body">
      <div>
        <NuxtLink :to="`/detail/${item.id}`" class="card-name">{{ item.name }}</NuxtLink>
        <p class="card-meta">
          <span :class="['status-dot', item.status?.toLowerCase()]"></span>
          {{ item.status }} · {{ item.species }}
        </p>
      </div>
      <button
        class="favorite-button"
        type="button"
        :aria-label="favoritesStore.isFavorite(item.id) ? 'Treure de favorits' : 'Afegir a favorits'"
        :aria-pressed="favoritesStore.isFavorite(item.id)"
        @click="favoritesStore.toggle(item)"
      >
        {{ favoritesStore.isFavorite(item.id) ? '★' : '☆' }}
      </button>
    </div>
  </article>
</template>

<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

defineProps({
  item: {
    type: Object,
    required: true
  }
})

const favoritesStore = useFavoritesStore()
</script>
