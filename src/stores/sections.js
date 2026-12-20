import { defineStore } from 'pinia'
import { ref } from 'vue'
import sectionsData from '@/mock-data/sections.json'
import Section from '@/models/Section'

export const useSectionsStore = defineStore('sections', () => {
  // state
  const sections = ref(
    sectionsData.map(
      (e) => new Section(e.id, e.sectionTitle, e.sectionColor, e.sectionArticles),
    ),
  )

  return {
    sections,
  }
})