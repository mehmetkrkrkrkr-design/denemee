<template>
<Navbar/>
<div style='display:flex'>
<Sidebar/>
<main style='padding:16px'><slot/></main>
</div>
<Toast/>
</template>
<script setup>
import Navbar from '../../shared/components/Navbar/Navbar.vue'
import Sidebar from '../../shared/components/Sidebar/Sidebar.vue'
import Toast from '../../shared/components/Toast/Toast.vue'
</script>