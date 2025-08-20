<template>
  <div v-if="article" class="bg-white relative">
    <Icon
      icon="mdi:close"
      class="absolute top-6 right-6 cursor-pointer text-gray-600"
      @click="$emit('close')"
    />
    <h2 class="text-2xl font-semibold mb-2.5">{{ article.title }}</h2>
    <div class="flex gap-1 my-2.5">
      <p class="text-gray-600 text-sm font-semibold leading-[19px]">{{ dateText }}</p>
      <p class="text-gray-600 text-sm font-semibold">&nbsp;•&nbsp;</p>
      <p class="text-gray-600 text-sm flex items-center font-semibold">
        <Icon icon="mdi:clock-time-three-outline" class="mr-1" /><span class="leading-4"
          >{{ article.read_time }} мин</span
        >
      </p>
      <p class="text-gray-600 text-sm font-semibold">&nbsp;•&nbsp;</p>
      <p class="text-gray-600 text-sm flex items-center font-semibold">
        <Icon icon="mdi:comment-multiple-outline" class="mr-1" /><span class="leading-4"
          >Нет комментариев</span
        >
      </p>
    </div>
    <img :src="article.cover_url" class="rounded-lg w-full" />
    <p class="font-medium my-2.5">{{ article.text }}</p>
    <div class="flex gap-2">
      <span
        class="rounded-full py-1 px-2 leading-4 text-sm bg-primary-light text-primary-active"
        v-for="(tag, i) in article.tags"
        :key="i"
      >
        {{ tag }}
      </span>
    </div>
    <CommentSection class="mt-4" />
  </div>
</template>

<script setup lang="ts">
import CommentSection from '@/components/CommentSection.vue'
import { articles } from '@/content/content.json'
import { Icon } from '@iconify/vue'

const { id } = defineProps<{ id: string | number }>()

const article = computed(() => articles.find((article) => article.id.toString() === id.toString()))

const dateText = computed(() => {
  const date = new Date(article.value?.date ?? '')
  return new Intl.DateTimeFormat('ru', {
    month: 'short',
    day: 'numeric',
  }).format(date)
})
</script>
