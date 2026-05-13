<template>
  <div class="method-container">
    <div class="header">
      <h2>方案4: Canvas 表格渲染</h2>
      <div class="controls">
        <label>数据量: <input v-model.number="dataCount" type="number" min="10000" max="500000" step="10000"></label>
        <button @click="generateData">生成数据</button>
        <span class="stats">总数据: {{ tableData.length.toLocaleString() }} | FPS: {{ fps }} | 渲染: {{ renderTime }}ms</span>
      </div>
    </div>

    <div class="explanation">
      <h3>方案说明</h3>
      <p><strong>原理:</strong> 使用 Canvas 2D API 绘制表格,完全脱离 DOM 渲染</p>
      <p><strong>优点:</strong> 极致性能,支持超大数据量,内存占用极低</p>
      <p><strong>缺点:</strong> 无法使用 CSS 样式,交互需要手动实现</p>
    </div>

    <div class="canvas-wrapper">
      <canvas 
        ref="canvasRef"
        @wheel="handleWheel"
        @mousemove="handleMouseMove"
        @mouseleave="handleMouseLeave"
      ></canvas>
    </div>

    <div class="metrics">
      <div class="metric">
        <span class="label">绘制单元格:</span>
        <span class="value">{{ drawnCells }}</span>
      </div>
      <div class="metric">
        <span class="label">悬停位置:</span>
        <span class="value">{{ hoverInfo }}</span>
      </div>
    </div>

    <div class="tech-stack">
      <h3>使用的技术栈</h3>
      <div class="tech-list">
        <div class="tech-item">
          <span class="tech-name">Canvas 2D API</span>
          <span class="tech-desc">核心渲染引擎</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">fillRect / fillText</span>
          <span class="tech-desc">图形绘制</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">requestAnimationFrame</span>
          <span class="tech-desc">动画帧优化</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">鼠标事件映射</span>
          <span class="tech-desc">交互实现</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">坐标计算算法</span>
          <span class="tech-desc">行列索引计算</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">FPS监控</span>
          <span class="tech-desc">性能指标</span>
        </div>
      </div>
      <div class="tech-note">
        <p><strong>性能优势:</strong> 无DOM开销,纯像素绘制,内存占用极低(仅Canvas对象)</p>
        <p><strong>交互原理:</strong> 监听鼠标事件 → 计算行列索引 → 重绘画布</p>
        <p><strong>适用场景:</strong> 数据密集型展示,如金融交易系统、监控大屏</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const dataCount = ref(50000)
const tableData = ref([])
const renderTime = ref(0)
const fps = ref(0)
const canvasRef = ref(null)
const scrollY = ref(0)
const hoverRow = ref(-1)
const hoverCol = ref(-1)
const drawnCells = ref(0)
const hoverInfo = ref('-')

const rowHeight = 45
const headerHeight = 50
const colWidths = [80, 150, 80, 150, 120]
const colNames = ['ID', '姓名', '年龄', '部门', '薪资']

let animationId = null

const generateData = () => {
  const startTime = performance.now()
  const departments = ['前端', '后端', '测试', '产品', '设计']
  const data = []
  
  for (let i = 1; i <= dataCount.value; i++) {
    data.push({
      id: i,
      name: `员工${String(i).padStart(6, '0')}`,
      age: 22 + Math.floor(Math.random() * 38),
      department: departments[Math.floor(Math.random() * departments.length)],
      salary: 8000 + Math.floor(Math.random() * 50000)
    })
  }
  
  tableData.value = data
  scrollY.value = 0
  
  setTimeout(() => {
    renderTime.value = Math.round(performance.now() - startTime)
    draw()
  }, 0)
}

const draw = () => {
  const canvas = canvasRef.value
  if (!canvas || !tableData.value.length) return
  
  const ctx = canvas.getContext('2d')
  const width = canvas.width
  const height = canvas.height
  
  ctx.clearRect(0, 0, width, height)
  
  // 绘制表头
  ctx.fillStyle = '#2c3e50'
  ctx.fillRect(0, 0, width, headerHeight)
  ctx.font = 'bold 14px Arial'
  ctx.fillStyle = '#fff'
  ctx.textBaseline = 'middle'
  
  let x = 0
  colNames.forEach((name, i) => {
    ctx.fillText(name, x + 15, headerHeight / 2)
    x += colWidths[i]
  })
  
  // 计算可见范围
  const startRow = Math.floor(scrollY.value / rowHeight)
  const visibleRows = Math.ceil((height - headerHeight) / rowHeight)
  const endRow = Math.min(tableData.value.length, startRow + visibleRows + 1)
  
  drawnCells.value = (endRow - startRow) * colNames.length
  
  // 绘制数据
  ctx.font = '13px Arial'
  
  for (let i = startRow; i < endRow; i++) {
    const row = tableData.value[i]
    const y = headerHeight + (i - startRow) * rowHeight
    const isHover = i === hoverRow.value
    
    ctx.fillStyle = isHover ? '#e3f2fd' : (i % 2 === 0 ? '#fafafa' : '#fff')
    ctx.fillRect(0, y, width, rowHeight)
    
    ctx.fillStyle = '#333'
    x = 0
    
    const values = [row.id, row.name, row.age, row.department, '¥' + row.salary.toLocaleString()]
    values.forEach((value, j) => {
      if (isHover && j === hoverCol.value) {
        ctx.fillStyle = '#1976d2'
        ctx.font = 'bold 13px Arial'
      } else {
        ctx.fillStyle = '#333'
        ctx.font = '13px Arial'
      }
      ctx.fillText(String(value), x + 15, y + rowHeight / 2)
      x += colWidths[j]
    })
    
    ctx.strokeStyle = '#e0e0e0'
    ctx.beginPath()
    ctx.moveTo(0, y + rowHeight)
    ctx.lineTo(width, y + rowHeight)
    ctx.stroke()
  }
}

const handleWheel = (e) => {
  e.preventDefault()
  const maxScroll = Math.max(0, tableData.value.length * rowHeight - (canvasRef.value.height - headerHeight))
  scrollY.value = Math.max(0, Math.min(maxScroll, scrollY.value + e.deltaY))
  draw()
}

const handleMouseMove = (e) => {
  const canvas = canvasRef.value
  const rect = canvas.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  if (y < headerHeight) {
    hoverRow.value = -1
    hoverCol.value = -1
  } else {
    const rowIndex = Math.floor(scrollY.value / rowHeight) + Math.floor((y - headerHeight) / rowHeight)
    hoverRow.value = rowIndex < tableData.value.length ? rowIndex : -1
    
    let colX = 0
    hoverCol.value = -1
    for (let i = 0; i < colWidths.length; i++) {
      if (x >= colX && x < colX + colWidths[i]) {
        hoverCol.value = i
        break
      }
      colX += colWidths[i]
    }
  }
  
  hoverInfo.value = hoverRow.value >= 0 ? `行 ${hoverRow.value + 1}, 列 ${hoverCol.value + 1}` : '-'
  draw()
}

const handleMouseLeave = () => {
  hoverRow.value = -1
  hoverCol.value = -1
  hoverInfo.value = '-'
  draw()
}

let frameCount = 0
let lastTime = performance.now()

const updateFPS = () => {
  frameCount++
  const currentTime = performance.now()
  
  if (currentTime - lastTime >= 1000) {
    fps.value = frameCount
    frameCount = 0
    lastTime = currentTime
  }
  
  animationId = requestAnimationFrame(updateFPS)
}

onMounted(() => {
  const canvas = canvasRef.value
  canvas.width = 670
  canvas.height = 600
  generateData()
  animationId = requestAnimationFrame(updateFPS)
})

onBeforeUnmount(() => {
  if (animationId) cancelAnimationFrame(animationId)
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

.canvas-wrapper {
  margin: 20px 0;
  border: 1px solid #ddd;
  border-radius: 0;
  overflow: hidden;
  display: inline-block;
}

canvas {
  display: block;
  cursor: pointer;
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
