
<script setup>
import { useAuthStore } from '@/stores/auth'
import sectionsData from '@/mock-data/sections.json'
import Section from '@/models/Section'
import SectionComponent from '@/components/SectionComponent.vue'
import { RouterLink } from 'vue-router'

const authStore = useAuthStore()

const sections = sectionsData.map(
  (e) => new Section(e.id, e.sectionTitle, e.sectionColor, e.sectionArticles),
)
</script>

<template>
  <h1>Digital Articles</h1>
  <nav>
    <div v-if="authStore.currentUser.role === 'admin'">
      <RouterLink>Nueva sección</RouterLink>
      <br />
      <br />
      <RouterLink>Nuevo artículo</RouterLink>
    </div>
  </nav>

  <SectionComponent
    v-for="section in sections"
    :key="section.id"
    :section="section"
  />

  <footer>Usuario actual: {{ authStore.currentUser }}</footer>
</template>

<style scoped>
.main-container {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
