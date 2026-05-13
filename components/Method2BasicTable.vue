<template>
  <div class="method-container">
    <div class="header">
      <h2>方案2: 基础 Table DOM 渲染</h2>
      <div class="controls">
        <label>数据量: <input v-model.number="dataCount" type="number" min="100" max="2000" step="100"></label>
        <button @click="generateData">生成数据</button>
        <span class="stats">共 {{ tableData.length }} 条 | 渲染: {{ renderTime }}ms</span>
      </div>
    </div>

    <div class="explanation">
      <h3>方案说明</h3>
      <p><strong>原理:</strong> 直接使用 v-for 遍历数据生成 DOM 节点</p>
      <p><strong>优点:</strong> 实现简单,代码易懂</p>
      <p><strong>缺点:</strong> 大数据量时性能差,DOM节点过多导致卡顿</p>
      <p><strong>适用:</strong> 数据量 &lt; 1000 条的简单列表</p>
    </div>

    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>序号</th>
            <th>ID</th>
            <th>姓名</th>
            <th>年龄</th>
            <th>部门</th>
            <th>薪资</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in tableData" :key="row.id">
            <td>{{ index + 1 }}</td>
            <td>{{ row.id }}</td>
            <td>{{ row.name }}</td>
            <td>{{ row.age }}</td>
            <td>{{ row.department }}</td>
            <td>¥{{ row.salary.toLocaleString() }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="warning">
      <h4>注意事项</h4>
      <p>当数据量超过 1000 条时,建议使用<strong>方案3: 虚拟滚动表格</strong></p>
    </div>

    <div class="tech-stack">
      <h3>使用的技术栈</h3>
      <div class="tech-list">
        <div class="tech-item">
          <span class="tech-name">Vue 3</span>
          <span class="tech-desc">响应式框架</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">v-for</span>
          <span class="tech-desc">列表渲染指令</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">ref</span>
          <span class="tech-desc">响应式数据</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">DOM操作</span>
          <span class="tech-desc">原生DOM渲染</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">Performance API</span>
          <span class="tech-desc">性能监控</span>
        </div>
      </div>
      <div class="tech-note">
        <p><strong>核心原理:</strong> 直接遍历数据生成DOM,适合学习Vue基础和理解虚拟DOM的性能瓶颈</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const dataCount = ref(500)
const tableData = ref([])
const renderTime = ref(0)

const generateData = () => {
  const startTime = performance.now()
  const departments = ['技术部', '产品部', '设计部', '运营部']
  const data = []
  
  for (let i = 1; i <= dataCount.value; i++) {
    data.push({
      id: i,
      name: `员工${String(i).padStart(4, '0')}`,
      age: 22 + Math.floor(Math.random() * 38),
      department: departments[Math.floor(Math.random() * departments.length)],
      salary: 5000 + Math.floor(Math.random() * 25000)
    })
  }
  
  tableData.value = data
  
  setTimeout(() => {
    renderTime.value = Math.round(performance.now() - startTime)
  }, 0)
}

generateData()


// 10万行数据渲染DOM
function test () {
for (let i = 0; i < 100000; i++) {
  const tr = document.createElement('tr');
  const td1 = document.createElement('td');
  td1.textContent = data[i].name;
  tr.appendChild(td1);
  tbody.appendChild(tr);
}
// 结果: 10万个DOM节点 → 浏览器卡死
}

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
  overflow: auto;
  margin: 20px 0;
  border: 1px solid #ddd;
  border-radius: 0;
  max-height: 500px;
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
  border-bottom: 1px solid #ddd;
}

.data-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #eee;
}

.data-table tbody tr:hover {
  background: #fafafa;
}

.warning {
  background: #fff8e1;
  padding: 15px;
  border-radius: 0;
  border-left: 3px solid #ffa726;
  margin-top: 20px;
}

.warning h4 {
  color: #333;
  margin-bottom: 8px;
  font-weight: normal;
  font-size: 15px;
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
