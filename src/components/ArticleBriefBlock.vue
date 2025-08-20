<template>
  <div @click="$emit('open', article.id)" class="cursor-pointer">
    <img :src="article.cover_url" class="rounded-lg w-full" />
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
    <h2 class="text-2xl font-semibold my-2.5">{{ article.title }}</h2>
    <p class="font-medium my-2.5">{{ article.description }}</p>
    <div class="flex gap-2">
      <span
        class="rounded-full py-1 px-2 leading-4 text-sm bg-primary-light text-primary-active"
        v-for="(tag, i) in article.tags"
        :key="i"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

defineEmits<{
  (e: 'open', id: number | string): void
}>()

const { article } = defineProps<{
  article: {
    id: number | string
    title: string
    date: string
    description: string
    tags: string[]
    read_time: string
    cover_url: string
    text: string
  }
}>()

const dateText = computed(() => {
  const date = new Date(article.date)
  return new Intl.DateTimeFormat('ru', {
    month: 'short',
    day: 'numeric',
  }).format(date)
})
</script>
