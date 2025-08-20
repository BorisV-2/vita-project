<template>
  <SearchPanel v-model:categories="selectedCategories" v-model:title="searchQuery" />
  <div class="main-content-container">
    <article
      class="main-content grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-6 lg:gap-y-10"
      v-if="filteredArticles.length"
    >
      <ArticleBriefBlock
        v-for="article in filteredArticles"
        :key="article.id"
        :article="article"
        @open="(id) => (openArticleId = id)"
      />
    </article>
    <NotFoundPlug v-else />
  </div>
  <Teleport to="body">
    <div
      class="fixed top-0 left-0 w-full h-full z-50 bg-black/40 flex flex-col items-center justify-center"
      v-if="openArticleId != null"
      @click.self="openArticleId = null"
    >
      <ArticleModal
        :id="openArticleId"
        class="sm:max-w-[630px] box-border p-4 w-full h-full sm:h-auto sm:rounded-xl"
        @close="openArticleId = null"
      />
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import SearchPanel from '@/components/SearchPanel.vue'
import ArticleBriefBlock from '@/components/ArticleBriefBlock.vue'
import { articles } from '@/content/content.json'
import NotFoundPlug from '@/components/NotFoundPlug.vue'
import ArticleModal from '@/components/ArticleModal.vue'

const selectedCategories = ref<string[]>([])

const searchQuery = ref('')

const filteredArticles = computed(() => {
  let filtered = articles
  if (selectedCategories.value.length) {
    filtered = filtered.filter((article) =>
      article.tags.some((tag) => selectedCategories.value.includes(tag)),
    )
  }
  if (searchQuery.value) {
    filtered = filtered.filter((article) =>
      article.title.toLowerCase().includes(searchQuery.value.toLowerCase()),
    )
  }
  return filtered
})

const openArticleId = ref<string | number | null>(null)

watch(openArticleId, (id) => {
  if (id) {
    document.body.classList.add('overflow-hidden')
  } else {
    document.body.classList.remove('overflow-hidden')
  }
})
</script>
