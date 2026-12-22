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
  <h2>借阅记录</h2>
  <ul>
    <li v-for="r in records" :key="r.id">
      编号{{ r.id }} {{ r.reader }} 借了 {{ r.title }} {{ r.borrow_date }}
      <span v-if="r.return_date"> 已归还 {{ r.return_date }}</span>
      <span v-else-if="r.days >30" style="color:#c00"> 逾期 {{ r.days }} 天 </span>
      <span v-else style="color:#2a7">借出{{ r.days }}天</span>
      <button v-if="!r.return_date" @click="returnBook(r.id)">归还</button>
    </li>
  </ul>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const isbn = ref('')
const reader = ref('')
const msg = ref('')
const books = ref([])
const records = ref([])


async function returnBook(id){
  const res = await fetch('/return/' + id, {
    method: 'POST'
  })
  const data = await res.json()
  msg.value = data.msg
  loadBooks()
  loadRecords()
}

async function loadBooks() {
  const res = await fetch('/books')
  books.value = await res.json()
}

async function loadRecords() {
  const res = await fetch('/records')
  records.value = await res.json()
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
  loadRecords()
}


onMounted(() => {
  loadBooks()
  loadRecords()
})

</script>