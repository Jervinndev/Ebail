<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import router from './router/index.js'

import Header from './components/header.vue'
import Footer from './components/footer.vue'

const route = useRoute()
const shellReady = ref(false)

router.isReady().then(() => {
  shellReady.value = true
})

const hideShell = () => route.matched.some((record) => record.meta.hideShell)
</script>

<template>
  <section class="bg-[#faf8f4]">
    <Header v-if="shellReady && !hideShell()" />
    <main>
      <router-view />
    </main>
    <Footer v-if="shellReady && !hideShell()" />
  </section>
</template>
