<template>
  <div class="app-shell">
    <header class="topbar">
      <nav class="nav-links" aria-label="Navegació principal">
        <NuxtLink to="/">Inici</NuxtLink>
        <NuxtLink to="/search">Cerca</NuxtLink>
        <NuxtLink to="/favorites">
          Favorits
          <span v-if="favoritesStore.count" class="counter">{{ favoritesStore.count }}</span>
        </NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer>
      Dades proporcionades per Rick and Morty API
    </footer>
  </div>
</template>

<script setup>
import { useFavoritesStore } from '~/stores/favoritesStore'

const favoritesStore = useFavoritesStore()
</script>
