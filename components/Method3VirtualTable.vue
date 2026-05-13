<template>
  <div class="method-container">
    <div class="header">
      <h2>方案3: 虚拟滚动表格</h2>
      <div class="controls">
        <label>数据量: <input v-model.number="dataCount" type="number" min="1000" max="100000" step="5000"></label>
        <button @click="generateData">生成数据</button>
        <span class="stats">总数据: {{ tableData.length }} | 可见: {{ visibleData.length }} | 渲染: {{ renderTime }}ms</span>
      </div>
    </div>

    <div class="explanation">
      <h3>方案说明</h3>
      <p><strong>原理:</strong> 只渲染可视区域内的数据,通过计算滚动位置动态更新显示内容</p>
      <p><strong>优点:</strong> 性能优异,支持海量数据,DOM节点数量恒定</p>
      <p><strong>缺点:</strong> 实现较复杂,需要固定行高</p>
    </div>

    <div class="virtual-container" ref="containerRef" @scroll="handleScroll">
      <div :style="{ height: totalHeight + 'px', position: 'relative' }">
        <table class="data-table" :style="{ transform: `translateY(${offsetY}px)` }">
          <thead>
            <tr>
              <th style="width: 80px">序号</th>
              <th style="width: 100px">ID</th>
              <th style="width: 150px">姓名</th>
              <th style="width: 80px">年龄</th>
              <th style="width: 120px">部门</th>
              <th style="width: 120px">薪资</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in visibleData" :key="row.id">
              <td>{{ row.index + 1 }}</td>
              <td>{{ row.id }}</td>
              <td>{{ row.name }}</td>
              <td>{{ row.age }}</td>
              <td>{{ row.department }}</td>
              <td>¥{{ row.salary.toLocaleString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="metrics">
      <div class="metric">
        <span class="label">总行数:</span>
        <span class="value">{{ tableData.length }}</span>
      </div>
      <div class="metric">
        <span class="label">渲染行数:</span>
        <span class="value">{{ visibleData.length }}</span>
      </div>
      <div class="metric">
        <span class="label">滚动位置:</span>
        <span class="value">{{ Math.round(scrollTop) }}px</span>
      </div>
    </div>

    <div class="tech-stack">
      <h3>使用的技术栈</h3>
      <div class="tech-list">
        <div class="tech-item">
          <span class="tech-name">虚拟滚动算法</span>
          <span class="tech-desc">核心技术</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">computed计算属性</span>
          <span class="tech-desc">动态计算可见数据</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">transform定位</span>
          <span class="tech-desc">CSS性能优化</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">scroll事件</span>
          <span class="tech-desc">滚动监听</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">缓冲区机制</span>
          <span class="tech-desc">预加载优化</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">固定高度算法</span>
          <span class="tech-desc">快速索引计算</span>
        </div>
      </div>
      <div class="tech-note">
        <p><strong>核心公式:</strong> startIndex = Math.floor(scrollTop / itemHeight), 只渲染 [start, end] 区间的数据</p>
        <p><strong>性能关键:</strong> DOM节点数量恒定(约50个),不随数据量增长</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const dataCount = ref(20000)
const tableData = ref([])
const renderTime = ref(0)
const containerRef = ref(null)
const scrollTop = ref(0)

const itemHeight = 50
const containerHeight = 600
const bufferSize = 10

const totalHeight = computed(() => tableData.value.length * itemHeight)
const visibleCount = computed(() => Math.ceil(containerHeight / itemHeight))

const startIndex = computed(() => {
  const index = Math.floor(scrollTop.value / itemHeight)
  return Math.max(0, index - bufferSize)
})

const endIndex = computed(() => {
  return Math.min(tableData.value.length, startIndex.value + visibleCount.value + bufferSize * 2)
})

const visibleData = computed(() => {
  return tableData.value.slice(startIndex.value, endIndex.value).map((item, idx) => ({
    ...item,
    index: startIndex.value + idx
  }))
})

const offsetY = computed(() => startIndex.value * itemHeight)

const generateData = () => {
  const startTime = performance.now()
  const departments = ['前端', '后端', '测试', '产品', '设计']
  const data = []
  
  for (let i = 1; i <= dataCount.value; i++) {
    data.push({
      id: i,
      name: `员工${String(i).padStart(5, '0')}`,
      age: 22 + Math.floor(Math.random() * 38),
      department: departments[Math.floor(Math.random() * departments.length)],
      salary: 8000 + Math.floor(Math.random() * 30000)
    })
  }
  
  tableData.value = data
  scrollTop.value = 0
  if (containerRef.value) containerRef.value.scrollTop = 0
  
  setTimeout(() => {
    renderTime.value = Math.round(performance.now() - startTime)
  }, 0)
}

const handleScroll = (e) => {
  scrollTop.value = e.target.scrollTop
}

onMounted(() => {
  generateData()
})
</script>

<style scoped>
.method-container {
  background: white;
  padding: 25px;
  border-radius: 0;
  border: 1px solid #ddd;
}

.header h2 {
  color: #333;
  margin-bottom: 15px;
  font-size: 20px;
  font-weight: normal;
}

.controls {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.controls input {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 3px;
  width: 120px;
  font-size: 14px;
}

.controls button {
  padding: 6px 16px;
  background: #333;
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 14px;
}

.controls button:hover {
  background: #555;
}

.explanation {
  background: #f9f9f9;
  padding: 15px;
  border-radius: 0;
  margin: 20px 0;
  border-left: 3px solid #333;
}

.explanation h3 {
  font-size: 16px;
  margin-bottom: 10px;
  color: #333;
  font-weight: normal;
}

.virtual-container {
  height: 600px;
  overflow: auto;
  border: 1px solid #ddd;
  border-radius: 0;
  margin: 20px 0;
  position: relative;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  position: absolute;
  top: 0;
  left: 0;
}

.data-table thead {
  background: #f5f5f5;
}

.data-table th {
  padding: 10px 12px;
  text-align: left;
  font-weight: normal;
  position: sticky;
  top: 0;
  background: #f5f5f5;
  z-index: 10;
  border-bottom: 1px solid #ddd;
}

.data-table td {
  padding: 12px;
  border-bottom: 1px solid #eee;
  height: 50px;
  box-sizing: border-box;
}

.data-table tbody tr:hover {
  background: #fafafa;
}

.metrics {
  display: flex;
  gap: 20px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 0;
  margin-top: 20px;
  border: 1px solid #ddd;
}

.metric {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.metric .label {
  font-size: 12px;
  color: #666;
}

.metric .value {
  font-size: 18px;
  color: #333;
  font-weight: normal;
}

.tech-stack {
  margin-top: 30px;
  padding: 20px;
  background: white;
  border: 1px solid #ddd;
}

.tech-stack h3 {
  font-size: 16px;
  margin-bottom: 15px;
  color: #333;
  font-weight: normal;
}

.tech-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin-bottom: 15px;
}

.tech-item {
  padding: 10px 15px;
  background: #f9f9f9;
  border: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tech-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.tech-desc {
  font-size: 12px;
  color: #666;
}

.tech-note {
  padding: 12px;
  background: #f9f9f9;
  border-left: 3px solid #333;
}

.tech-note p {
  margin: 5px 0;
  font-size: 14px;
  color: #555;
}
</style>
