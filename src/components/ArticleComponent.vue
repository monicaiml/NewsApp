
<script setup>
import Article from '@/models/Article'

const props = defineProps({
  article: {
    type: Article,
    required: true,
  },
})

console.log('props.article:', props.article, typeof props.article, props.article instanceof Article)
</script>

<template>
  <!-- article main container -->
  <article class="article-container">
    <!-- article header -->
    <header>
      <h1 class="title">{{ props.article.title }}</h1>
    </header>

    <!-- article content -->
    <main class="content">
      <div class="image">
        <img src="https://placehold.co/600x400" alt="Open Australia" />
      </div>
      <div class="text">{{ props.article.text }}</div>
    </main>

    <!-- article footer -->
    <footer>{{ props.article.footer }}</footer>
  </article>
</template>

<style scoped>
.article-container {
  max-width: 300px;
  border: 1px solid black;
  background: white;
}

header {
  text-align: center;
  padding: 10px;
}

.title {
  font-size: 24px;
}

.image {
  text-align: center;
}

img {
  width: 100%;
}

main {
  padding: 10px;
}

footer {
  padding: 10px;
}
</style>
