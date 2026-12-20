
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import articlesData from '@/mock-data/articles.json'
import Article from '@/models/Article'

export const useArticlesStore = defineStore('articles', () => {
  // state
  const articles = ref(
    articlesData.map((e) => new Article(e.id, e.title, e.text, e.footer)),
  )

  // getters
  const totalArticles = computed(() => articles.value.length)

  // actions
  const addArticle = (newArticle) => articles.value.push(newArticle)

  return {
    articles,
    totalArticles,
    addArticle,
  }
})
