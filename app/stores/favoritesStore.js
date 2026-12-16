import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: []
  }),
  getters: {
    count: state => state.items.length,
    isFavorite: state => id => state.items.some(item => item.id === Number(id))
  },
  actions: {
    hydrate() {
      if (!import.meta.client) return
      const stored = localStorage.getItem('favorites')
      if (stored) {
        try {
          this.items = JSON.parse(stored)
        } catch {
          this.items = []
        }
      }
    },
    toggle(character) {
      const id = Number(character.id)
      const index = this.items.findIndex(item => item.id === id)
      if (index >= 0) {
        this.items.splice(index, 1)
      } else {
        this.items.push({
          id,
          name: character.name,
          status: character.status,
          species: character.species,
          image: character.image
        })
      }
      if (import.meta.client) {
        localStorage.setItem('favorites', JSON.stringify(this.items))
      }
    }
  }
})
