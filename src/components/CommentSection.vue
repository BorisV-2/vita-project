<template>
  <form>
    <textarea
      class="comment-block"
      placeholder="Введите комментарий"
      @focus="focused = true"
      @blur="focused = false"
      v-model="comment"
      name="comment"
      :class="{ '!outline-red-600': isInvalid, 'h-[130px]': isActive, 'h-[52px]': !isActive }"
    ></textarea>
    <p class="text-xs text-gray-600 mt-1.5 leading-4">
      <span :class="{ 'text-red-600': isInvalid }">{{ comment.length }}</span> из
      {{ MAX_SYMBOLS }} символов
    </p>
    <div class="flex justify-end gap-2.5" v-if="isActive">
      <button
        class="text-sm bg-primary-light text-primary-active rounded-md h-[38px] w-[120px] font-semibold"
      >
        Отмена
      </button>
      <button
        class="text-sm rounded-md h-[38px] w-[120px] font-semibold"
        :class="{
          'bg-primary-active text-primary-light': !isInvalid,
          'bg-gray-100 text-gray-400': isInvalid,
        }"
        :disabled="isInvalid"
      >
        Опубликовать
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
const focused = ref(false)

const comment = ref('')
const MAX_SYMBOLS = 250

const isInvalid = computed(() => comment.value.length > MAX_SYMBOLS)
const isActive = computed(() => focused.value || comment.value.length)
</script>

<style scoped>
.comment-block {
  background: #ffffff;
  border-radius: 6px;
  width: 100%;
  outline: 1px solid #f1f1f2;
  overflow: clip;
  font-size: 14px;
}

.comment-block:focus {
  outline: 1px solid #3e97ff;
  box-shadow: 0px 0px 0px 2px rgba(62, 151, 255, 0.32);
}

.comment-block::placeholder {
  color: #f1f1f2;
  font-weight: 500;
  font-size: 14px;
  line-height: 17px;
}
</style>
