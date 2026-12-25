<script setup>
import { ref } from 'vue'

import Header from './components/header.vue'
import Sidebar from './components/sidebar.vue'
import Footer from './components/footer.vue'
</script>

<template>
  <section class="bg-[#faf8f4]">
    <Header />
    <main>
      <router-view />
    </main>
    <Footer />
  </section>
</template>
