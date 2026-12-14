<template>
  <div>
    <button 
      type="button"
      @click="triggerFileInput"
      class="btn-primary"
    >
      <PaperclipIcon class="w-4 h-4" aria-hidden="true" />
      <span><slot>Anexar Arquivo CSV</slot></span>
    </button>
    <input type="file" ref="fileInput" class="hidden" accept=".csv" @change="handleFileChange" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Paperclip as PaperclipIcon } from 'lucide-vue-next'
import Papa from 'papaparse'

const emit = defineEmits(['data-parsed'])

const fileInput = ref(null)

const triggerFileInput = () => {
  fileInput.value.click()
}

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (file) processFile(file)
  e.target.value = '' // reset input so same file can be uploaded again
}

const processFile = (file) => {
  Papa.parse(file, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
    transformHeader: (header, index) => {
      if (index === 0) return 'datas'
      if (index === 1) return 'meu hotel'
      return header.toLowerCase().trim()
    },
    complete: (results) => {
      emit('data-parsed', results.data)
    }
  })
}
</script>
