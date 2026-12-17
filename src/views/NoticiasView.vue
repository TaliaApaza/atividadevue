<template>
    
    <section>
        <h2>Notícias</h2>
        <div>
            <ul>
                <li v-for="item in noticias" :key="item.id">
                    {{ item.titulo }} - {{ item.texto }}
                </li>
            </ul>
        </div>
    </section>
</template>
<script setup>

import { ref } from 'vue'

const noticias = ref([
  { id: 1, titulo: 'Título 1', texto: 'Texto...' },
  { id: 2, titulo: 'Título 2', texto: 'Texto...' },
  { id: 3, titulo: 'Título 3', texto: 'Texto...' },
  { id: 4, titulo: 'Título 4', texto: 'Texto...' }
])

</script>
