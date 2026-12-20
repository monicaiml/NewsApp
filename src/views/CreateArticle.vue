
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSectionsStore } from '@/stores/sections'
import { useArticlesStore } from '@/stores/articles'
import Article from '@/models/Article'

const sectionsStore = useSectionsStore()
const articlesStore = useArticlesStore()
const router = useRouter()

const title = ref('')
const text = ref('')
const footer = ref('')
const selectedSection = ref('')

const createArticle = () => {
  const section = sectionsStore.sections.find(
    (section) => section.id === selectedSection.value,
  )

  if (!title.value.trim() || !text.value.trim() || !footer.value.trim() || !section) {
    return
  }

  const id = Math.max(...articlesStore.articles.map((article) => article.id)) + 1

  const newArticle = new Article(
    id,
    title.value.trim(),
    text.value.trim(),
    footer.value.trim(),
  )

  articlesStore.addArticle(newArticle)
  section.articlesIds.push(id)

  router.push('/news')
}

const cancel = () => {
  router.push('/news')
}
</script>

<template>
  <h1>Nuevo artículo</h1>

  <form @submit.prevent="createArticle">
    <div>
      <label for="title">Título</label>
      <input id="title" v-model="title" type="text" required />
    </div>

    <div>
      <label for="text">Contenido</label>
      <textarea id="text" v-model="text" required></textarea>
    </div>

    <div>
      <label for="footer">Pie del artículo</label>
      <input id="footer" v-model="footer" type="text" required />
    </div>

    <div>
      <label for="section">Sección</label>
      <select id="section" v-model="selectedSection" required>
        <option value="" disabled>Selecciona una sección</option>
        <option
          v-for="section in sectionsStore.sections"
          :key="section.id"
          :value="section.id"
        >
          {{ section.title }}
        </option>
      </select>
    </div>

    <button type="submit">Crear artículo</button>
    <button type="button" @click="cancel">Cancelar</button>
  </form>
</template>
