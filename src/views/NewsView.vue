
<script setup>
import { useAuthStore } from '@/stores/auth'
import { useSectionsStore } from '@/stores/sections'
import SectionComponent from '@/components/SectionComponent.vue'
import { RouterLink } from 'vue-router'

const authStore = useAuthStore()
const sectionsStore = useSectionsStore()
</script>

<template>
  <h1>Digital Articles</h1>
  <nav>
    <div v-if="authStore.currentUser.role === 'admin'">
      <RouterLink to="/create-article">Nuevo artículo</RouterLink>
      <br />
      <br />
      <RouterLink>Nueva sección</RouterLink>
    </div>
  </nav>

  <SectionComponent
    v-for="section in sectionsStore.sections"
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