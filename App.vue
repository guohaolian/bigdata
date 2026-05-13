<template>
  <div class="app">
    <h1>前端大数据量渲染 - 6种实现方案</h1>
    
    <div class="nav">
      <router-link 
        v-for="(route, index) in routes" 
        :key="route.path"
        :to="route.path"
        class="nav-link"
      >
        方案{{ index + 1 }}: {{ route.meta.title.split(': ')[1] }}
      </router-link>
    </div>

    <div class="info-panel" v-if="currentRoute">
      <p><strong>当前方案:</strong> {{ currentRoute.meta.title }}</p>
      <p><strong>难度级别:</strong> {{ currentRoute.meta.level }}</p>
      <p><strong>适用场景:</strong> {{ currentRoute.meta.scene }}</p>
    </div>

    <router-view />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const routes = computed(() => {
  return router.options.routes.filter(r => r.path !== '/')
})

const currentRoute = computed(() => {
  return router.options.routes.find(r => r.path === route.path)
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f5f5f5;
}

.app {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 28px;
}

.nav {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.nav-link {
  padding: 10px 20px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
  font-weight: normal;
  text-decoration: none;
  color: #333;
}

.nav-link:hover {
  border-color: #999;
  background: #f5f5f5;
}

.nav-link.router-link-active {
  background: #333;
  color: white;
  border-color: #333;
}

.info-panel {
  background: white;
  padding: 15px 20px;
  border-radius: 0;
  margin-bottom: 20px;
  border: 1px solid #ddd;
}

.info-panel p {
  margin: 5px 0;
  color: #666;
  font-size: 14px;
}

.info-panel strong {
  color: #333;
  font-weight: normal;
}
</style>
