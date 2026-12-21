<template>
  <h1>借书</h1>


  <p>
    书号：<input v-model="isbn" />
  </p>
  <p>
    读者姓名：<input v-model="reader" >
  </p>
  <p>
    <button @click="borrow">借书</button>
    <span>  {{ msg }}</span>
  </p>

  <h2>    图书列表     </h2>
  <ul>
    <li v-for="b in books" :key="b.isbn">
      {{ b.title }} -- {{ b.stock }} 本
    </li>
  </ul>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const isbn = ref('')
const reader = ref('')
const msg = ref('')
const books = ref([])

async function loadBooks() {
  const res = await fetch('/books')
  books.value = await res.json()
}

async function borrow(){
  const res = await fetch('/borrow/' + isbn.value, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      isbn: isbn.value,
      reader: reader.value
    })
  })
  const data = await res.json()
  msg.value = data.msg
  loadBooks()
}


onMounted(loadBooks)
</script>