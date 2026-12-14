import { ref, watch } from 'vue'
import communicationManager from '~/services/communicationManager'

export function useSearch(initialQuery = '') {
  const query = ref(initialQuery)
  const characters = ref([])
  const info = ref(null)
  const pending = ref(false)
  const error = ref('')

  async function search(page = 1) {
    pending.value = true
    error.value = ''

    try {
      const data = await communicationManager.getCharacters(page, query.value)
      characters.value = data.results
      info.value = data.info
    } catch (requestError) {
      characters.value = []
      info.value = null
      error.value = requestError?.response?.status === 404
        ? 'No s’ha trobat cap personatge.'
        : 'No ha estat possible carregar els resultats.'
    } finally {
      pending.value = false
    }
  }

  watch(query, () => search(1))

  return { query, characters, info, pending, error, search }
}
