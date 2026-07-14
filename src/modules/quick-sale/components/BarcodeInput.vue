<template>
<input v-model='code'><button @click='scan(code)'>Ekle</button>
</template>
<script setup>
import {ref} from 'vue'
import {useBasket} from '../composables/useBasket'
const code=ref('')
const {scan}=useBasket()
</script>