<template>
  <div class="border-b border-gray-100">
    <div class="search-panel-container">
      <div class="flex justify-between py-2.5 sm:py-5">
        <div class="flex">
          <h1 class="text-gray-900 text-3xl font-bold">Блог</h1>
          <InputSearch v-model="title" class="hidden sm:flex ml-10" />
        </div>
        <div class="flex items-center">
          <a
            href="#"
            @click.prevent="clearFilters"
            class="text-primary-active"
            v-if="selectedCategories.length || title.length"
            >Очистить</a
          >
          <a
            href="#"
            @click="filterExtended = !filterExtended"
            class="text-gray-500 flex items-center ml-2"
          >
            <span class="mr-1">{{ filterExtended ? 'Скрыть фильтр' : 'Фильтр' }}</span>
            <Icon icon="mdi-light:chevron-down" v-if="!filterExtended" />
            <Icon icon="mdi-light:chevron-up" v-else />
          </a>
        </div>
      </div>
      <div class="sm:hidden mb-4" :class="{ 'border-b border-gray-100 pb-4': filterExtended }">
        <InputSearch v-model="title" class="flex" />
      </div>
      <div class="flex gap-2 pb-5 flex-wrap" v-show="filterExtended">
        <a
          href="#"
          class="rounded-full py-2 px-3 leading-4 flex font-medium group"
          :class="[
            selectedCategories.includes(category.name)
              ? 'bg-primary-active text-primary-light'
              : 'bg-primary-light text-primary-active hover:bg-primary-active/20 hover:text-primary-active',
          ]"
          v-for="category in categories"
          :key="category.id"
          @click.prevent="
            selectedCategories.includes(category.name)
              ? selectedCategories.splice(selectedCategories.indexOf(category.name), 1)
              : selectedCategories.push(category.name)
          "
        >
          {{ category.name }}
          <Icon icon="mdi:plus" class="ml-1" v-if="!selectedCategories.includes(category.name)" />
          <div v-else>
            <Icon icon="mdi:check" class="ml-1 group-hover:hidden" />
            <Icon icon="mdi:close" class="ml-1 hidden group-hover:block" />
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { categories } from '@/content/categories.json'
import InputSearch from './InputSearch.vue'

const filterExtended = ref(false)

const selectedCategories = defineModel<string[]>('categories', {
  required: true,
  default: [],
})

const title = defineModel('title', {
  required: true,
  default: '',
})

const clearFilters = () => {
  selectedCategories.value = []
  title.value = ''
}
</script>
