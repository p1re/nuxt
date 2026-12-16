import axios from 'axios'

const communicationManager = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
  timeout: 10000
})

export default {
  async getCharacters(page = 1, name = '') {
    const { data } = await communicationManager.get('/character', {
      params: { page, ...(name ? { name } : {}) }
    })
    return data
  },

  async getCharacter(id) {
    const { data } = await communicationManager.get(`/character/${id}`)
    return data
  }
}
