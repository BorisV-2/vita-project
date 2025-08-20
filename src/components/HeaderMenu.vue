<template>
  <header>
    <div class="bg-black px-5 lg:px-20 py-4 flex">
      <img src="/icons/menu-burger.svg" class="lg:hidden" />
      <img src="/logo.svg" class="ml-4 lg:ml-0" />
      <ul class="hidden lg:flex ml-20 gap-5 font-medium">
        <li
          v-for="(item, i) in menuItems"
          :key="i"
          class="text-gray-100 rounded-md px-3.5"
          :class="{ 'text-primary bg-white/10': route.path === item.href }"
        >
          <router-link :to="item.href">{{ item.text }}</router-link>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const menuItems = ref([
  { text: 'Главная', href: '/home' },
  { text: 'Блог', href: '/' },
])
</script>
