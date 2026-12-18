<script setup>
import { onMounted, ref } from 'vue'
import { X } from 'lucide-vue-next'

defineProps({ title: String })
defineEmits(['close'])
const panel = ref(null)
onMounted(() => panel.value.showModal())
</script>

<template>
  <dialog ref="panel" aria-labelledby="modal-title" @close="$emit('close')" @click.self="panel.close()">
    <div class="modal-inner">
      <div class="modal-bar">
        <h2 id="modal-title">{{ title }}</h2>
        <button class="icon-button" aria-label="关闭" autofocus @click="panel.close()"><X /></button>
      </div>
      <slot />
    </div>
  </dialog>
</template>
