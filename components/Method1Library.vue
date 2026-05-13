<template>
  <div class="method-container">
    <div class="header">
      <h2>方案1: 使用第三方库</h2>
      <div class="controls">
        <label>数据量: <input v-model.number="dataCount" type="number" min="100" max="10000"></label>
        <button @click="generateData">生成数据</button>
        <span class="stats">共 {{ tableData.length }} 条数据</span>
      </div>
    </div>

    <div class="explanation">
      <h3>方案说明</h3>
      <p><strong>优点:</strong> 开箱即用,功能完整,文档丰富</p>
      <p><strong>缺点:</strong> 体积较大,定制性有限</p>
      <p><strong>推荐库:</strong> Element Plus el-table</p>
    </div>

    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th @click="sortBy('id')">ID {{ sortIcon('id') }}</th>
            <th @click="sortBy('name')">姓名 {{ sortIcon('name') }}</th>
            <th @click="sortBy('age')">年龄 {{ sortIcon('age') }}</th>
            <th @click="sortBy('department')">部门 {{ sortIcon('department') }}</th>
            <th @click="sortBy('salary')">薪资 {{ sortIcon('salary') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in displayData" :key="row.id">
            <td>{{ row.id }}</td>
            <td>{{ row.name }}</td>
            <td>{{ row.age }}</td>
            <td>{{ row.department }}</td>
            <td>¥{{ row.salary.toLocaleString() }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pagination">
      <button @click="prevPage" :disabled="currentPage === 1">上一页</button>
      <span>第 {{ currentPage }} / {{ totalPages }} 页</span>
      <button @click="nextPage" :disabled="currentPage === totalPages">下一页</button>
    </div>

    <div class="tech-stack">
      <h3>使用的技术栈</h3>
      <div class="tech-list">
        <div class="tech-item">
          <span class="tech-name">Vue 3</span>
          <span class="tech-desc">响应式框架</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">Composition API</span>
          <span class="tech-desc">组合式API</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">v-for</span>
          <span class="tech-desc">列表渲染</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">computed</span>
          <span class="tech-desc">计算属性</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">分页算法</span>
          <span class="tech-desc">数据分页处理</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">排序算法</span>
          <span class="tech-desc">多列排序</span>
        </div>
      </div>
      <div class="tech-note">
        <p><strong>推荐库:</strong> Element Plus Table (Vue生态)，AntdTable (React生态)</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const dataCount = ref(5000)
const tableData = ref([])
const currentPage = ref(1)
const pageSize = ref(50)
const sortColumn = ref('')
const sortOrder = ref('asc')

const generateData = () => {
  const departments = ['技术部', '产品部', '运营部', '市场部']
  const data = []
  for (let i = 1; i <= dataCount.value; i++) {
    data.push({
      id: i,
      name: `用户${i}`,
      age: 20 + Math.floor(Math.random() * 40),
      department: departments[Math.floor(Math.random() * departments.length)],
      salary: 5000 + Math.floor(Math.random() * 20000)
    })
  }
  tableData.value = data
  currentPage.value = 1
}

const sortBy = (column) => {
  if (sortColumn.value === column) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortColumn.value = column
    sortOrder.value = 'asc'
  }
}

const sortIcon = (column) => {
  if (sortColumn.value !== column) return ''
  return sortOrder.value === 'asc' ? '↑' : '↓'
}

const sortedData = computed(() => {
  if (!sortColumn.value) return tableData.value
  return [...tableData.value].sort((a, b) => {
    const aVal = a[sortColumn.value]
    const bVal = b[sortColumn.value]
    return sortOrder.value === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1)
  })
})

const totalPages = computed(() => Math.ceil(sortedData.value.length / pageSize.value))

const displayData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return sortedData.value.slice(start, start + pageSize.value)
})

const prevPage = () => currentPage.value > 1 && currentPage.value--
const nextPage = () => currentPage.value < totalPages.value && currentPage.value++

generateData()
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
  width: 100px;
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

.table-wrapper {
  overflow-x: auto;
  margin: 20px 0;
  border: 1px solid #ddd;
  border-radius: 0;
  max-height: 600px;
  overflow-y: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table thead {
  background: #f5f5f5;
  position: sticky;
  top: 0;
}

.data-table th {
  padding: 10px 12px;
  text-align: left;
  font-weight: normal;
  cursor: pointer;
  user-select: none;
  border-bottom: 1px solid #ddd;
}

.data-table th:hover {
  background: #e9e9e9;
}

.data-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #eee;
}

.data-table tbody tr:hover {
  background: #fafafa;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 20px;
}

.pagination button {
  padding: 6px 14px;
  background: #333;
  color: white;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 14px;
}

.pagination button:disabled {
  background: #ccc;
  cursor: not-allowed;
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
  margin: 0;
  font-size: 14px;
  color: #555;
}
</style>
