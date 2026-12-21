<template>
  <h1>    图书列表     </h1>
  <ul>
    <li v-for="b in books" :key="b.isbn">
      {{ b.title }} --- {{ b.stock }} 本
    </li>
  </ul>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const books = ref([])

onMounted(async () => {
  const res = await fetch('/books')
  books.value = await res.json()
})
</script>