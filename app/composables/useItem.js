import communicationManager from '~/services/communicationManager'

export function useItem(id) {
  return useAsyncData(
    `character-${id}`,
    () => communicationManager.getCharacter(id),
    { server: true, lazy: false }
  )
}
