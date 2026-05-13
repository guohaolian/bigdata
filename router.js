import { createRouter, createWebHistory } from 'vue-router'
import Method1Library from './components/Method1Library.vue'
import Method2BasicTable from './components/Method2BasicTable.vue'
import Method3VirtualTable from './components/Method3VirtualTable.vue'
import Method4CanvasTable from './components/Method4CanvasTable.vue'
import Method5CanvasTile from './components/Method5CanvasTile.vue'
import Method6SkiaWasm from './components/Method6SkiaWasm.vue'

const routes = [
  {
    path: '/',
    redirect: '/method1'
  },
  {
    path: '/method1',
    name: 'Method1',
    component: Method1Library,
    meta: {
      title: '方案1: 使用第三方库',
      level: '入门',
      scene: '快速开发,中小型数据'
    }
  },
  {
    path: '/method2',
    name: 'Method2',
    component: Method2BasicTable,
    meta: {
      title: '方案2: 基础Table DOM',
      level: '初级',
      scene: '简单列表,数据量<1000'
    }
  },
  {
    path: '/method3',
    name: 'Method3',
    component: Method3VirtualTable,
    meta: {
      title: '方案3: 虚拟滚动表格',
      level: '中级',
      scene: '大数据列表,数据量>10000'
    }
  },
  {
    path: '/method4',
    name: 'Method4',
    component: Method4CanvasTable,
    meta: {
      title: '方案4: Canvas表格',
      level: '高级',
      scene: '超大数据,需要高性能'
    }
  },
  {
    path: '/method5',
    name: 'Method5',
    component: Method5CanvasTile,
    meta: {
      title: '方案5: Canvas+瓦片技术',
      level: '专家',
      scene: '海量数据,复杂交互'
    }
  },
  {
    path: '/method6',
    name: 'Method6',
    component: Method6SkiaWasm,
    meta: {
      title: '方案6: Skia+WebAssembly',
      level: '高级专家',
      scene: '极致性能,跨平台'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
