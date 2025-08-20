<template>
  <div class="flex items-center bg-gray-100 rounded-md px-3 py-2 w-full sm:w-[400px]">
    <Icon icon="mdi-light:magnify" />
    <input type="text" placeholder="Поиск" class="ml-2.5 w-full outline-0" v-model="title" />
    <Icon
      icon="mdi:close"
      class="cursor-pointer"
      @click="$emit('update:modelValue', '')"
      v-if="title"
    />
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const title = defineModel({
  default: '',
})
</script>
