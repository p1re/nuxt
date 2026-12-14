<template>
  <form class="search-bar" @submit.prevent="$emit('submit')">
    <label for="character-search" class="sr-only">Cerca personatges</label>
    <input
      id="character-search"
      :value="modelValue"
      type="search"
      placeholder="Cerca un personatge..."
      @input="$emit('update:modelValue', $event.target.value)"
    >
    <button type="submit">Cercar</button>
  </form>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue', 'submit'])
</script>
