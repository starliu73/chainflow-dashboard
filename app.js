// ===== ChainFlow Supply Chain Optimization Dashboard =====

// === Mock Data ===
const suppliers = [
  { id:'SUP-001', name:'深圳华芯电子科技', category:'电子元器件', rating:'A', score:96, delivery:98.5, quality:99.2, risk:'low', status:'active' },
  { id:'SUP-002', name:'苏州精工机械制造', category:'机械零件', rating:'A', score:93, delivery:96.8, quality:97.5, risk:'low', status:'active' },
  { id:'SUP-003', name:'东莞联创包装材料', category:'包装材料', rating:'B', score:82, delivery:89.3, quality:94.1, risk:'medium', status:'active' },
  { id:'SUP-004', name:'上海恒源化工', category:'化工材料', rating:'B', score:78, delivery:85.6, quality:91.8, risk:'medium', status:'active' },
  { id:'SUP-005', name:'宁波海天塑机', category:'机械零件', rating:'A', score:91, delivery:95.2, quality:96.8, risk:'low', status:'active' },
  { id:'SUP-006', name:'昆山通达五金', category:'原材料', rating:'C', score:65, delivery:76.5, quality:85.3, risk:'high', status:'active' },
  { id:'SUP-007', name:'广州利通电子', category:'电子元器件', rating:'B', score:85, delivery:92.1, quality:93.5, risk:'low', status:'active' },
  { id:'SUP-008', name:'武汉中原钢铁', category:'原材料', rating:'A', score:94, delivery:97.3, quality:98.6, risk:'low', status:'active' },
  { id:'SUP-009', name:'杭州永盛包装', category:'包装材料', rating:'C', score:68, delivery:78.9, quality:86.2, risk:'high', status:'inactive' },
  { id:'SUP-010', name:'常州精达模具', category:'机械零件', rating:'B', score:80, delivery:88.4, quality:92.7, risk:'medium', status:'active' },
  { id:'SUP-011', name:'厦门宏发传感器', category:'电子元器件', rating:'A', score:92, delivery:94.6, quality:96.3, risk:'low', status:'active' },
  { id:'SUP-012', name:'天津大港石化', category:'化工材料', rating:'B', score:76, delivery:83.7, quality:90.1, risk:'medium', status:'active' },
];

const inventoryData = [
  { sku:'MAT-1001', name:'PCB主板 v3.2', stock:4200, safety:2000, reorder:3000, status:'normal', suggest:0, eta:'-' },
  { sku:'MAT-1002', name:'锂电池组 5000mAh', stock:850, safety:1000, reorder:1500, status:'warning', suggest:2000, eta:'2026-07-12' },
  { sku:'MAT-1003', name:'不锈钢外壳 A型', stock:1800, safety:500, reorder:1000, status:'normal', suggest:0, eta:'-' },
  { sku:'MAT-1004', name:'触摸屏 4.3寸', stock:120, safety:300, reorder:500, status:'danger', suggest:1000, eta:'2026-07-11' },
  { sku:'MAT-1005', name:'蓝牙模组 BLE5.2', stock:5600, safety:2000, reorder:3000, status:'normal', suggest:0, eta:'-' },
  { sku:'MAT-1006', name:'硅胶密封圈', stock:320, safety:800, reorder:1200, status:'danger', suggest:2000, eta:'2026-07-13' },
  { sku:'MAT-1007', name:'Type-C接口', stock:2800, safety:1000, reorder:2000, status:'normal', suggest:0, eta:'-' },
  { sku:'MAT-1008', name:'散热铝片', stock:680, safety:500, reorder:800, status:'warning', suggest:1200, eta:'2026-07-14' },
  { sku:'MAT-1009', name:'WiFi6模组', stock:2100, safety:800, reorder:1500, status:'normal', suggest:0, eta:'-' },
  { sku:'MAT-1010', name:'螺丝M3x8 不锈钢', stock:45000, safety:10000, reorder:20000, status:'excess', suggest:0, eta:'-' },
];

const logisticsData = [
  { id:'LG-20260701', from:'深圳', to:'上海', mode:'公路', depart:'07-09 08:00', eta:'07-12 14:00', status:'transit', progress:65 },
  { id:'LG-20260702', from:'苏州', to:'武汉', mode:'公路', depart:'07-09 06:30', eta:'07-11 18:00', status:'transit', progress:80 },
  { id:'LG-20260703', from:'宁波', to:'广州', mode:'海运', depart:'07-08 12:00', eta:'07-14 09:00', status:'transit', progress:45 },
  { id:'LG-20260704', from:'天津', to:'深圳', mode:'铁路', depart:'07-07 10:00', eta:'07-12 20:00', status:'delayed', progress:70 },
  { id:'LG-20260705', from:'昆山', to:'杭州', mode:'公路', depart:'07-09 14:00', eta:'07-10 10:00', status:'transit', progress:90 },
  { id:'LG-20260706', from:'厦门', to:'成都', mode:'航空', depart:'07-09 09:00', eta:'07-09 18:00', status:'delivered', progress:100 },
  { id:'LG-20260707', from:'常州', to:'北京', mode:'公路', depart:'07-08 16:00', eta:'07-10 12:00', status:'delayed', progress:55 },
  { id:'LG-20260708', from:'广州', to:'西安', mode:'铁路', depart:'07-09 05:00', eta:'07-13 15:00', status:'transit', progress:30 },
];

const riskData = [
  { id:'RSK-001', type:'供应商风险', desc:'昆山通达五金交期持续低于80%', scope:'6个物料', prob:'高', impact:'高', level:'critical', strategy:'启动备用供应商切换', status:'processing' },
  { id:'RSK-002', type:'物流风险', desc:'天津→深圳铁路延误概率上升', scope:'3条线路', prob:'中', impact:'高', level:'high', strategy:'增加公路备用路线', status:'processing' },
  { id:'RSK-003', type:'库存风险', desc:'触摸屏4.3寸库存低于安全线', scope:'1个SKU', prob:'高', impact:'中', level:'high', strategy:'紧急补货1000件', status:'pending' },
  { id:'RSK-004', type:'质量风险', desc:'杭州永盛包装不良率超阈值', scope:'2个批次', prob:'中', impact:'中', level:'medium', strategy:'批次退换+质量审计', status:'processing' },
  { id:'RSK-005', type:'价格风险', desc:'化工原料价格波动±15%', scope:'12个SKU', prob:'高', impact:'中', level:'high', strategy:'锁定3个月长协价', status:'pending' },
  { id:'RSK-006', type:'合规风险', desc:'欧盟REACH法规更新影响出口', scope:'8个产品', prob:'低', impact:'高', level:'medium', strategy:'合规审查+物料替代', status:'processing' },
  { id:'RSK-007', type:'供应商风险', desc:'天津大港石化产能受限', scope:'4个物料', prob:'中', impact:'中', level:'medium', strategy:'分散采购来源', status:'processing' },
  { id:'RSK-008', type:'物流风险', desc:'台风季海运延误风险', scope:'5条航线', prob:'中', impact:'中', level:'medium', strategy:'提前备货+保险', status:'pending' },
];

const alerts = [
  { level:'danger', icon:'🔴', title:'触摸屏4.3寸库存告急', desc:'当前库存120件，低于安全库存300件', time:'10分钟前' },
  { level:'danger', icon:'🔴', title:'昆山通达五金交期预警', desc:'近30天交期达成率仅76.5%', time:'32分钟前' },
  { level:'danger', icon:'🔴', title:'天津→深圳铁路延误', desc:'预计延误24小时，影响3个物料', time:'1小时前' },
  { level:'warning', icon:'🟡', title:'化工原料价格波动', desc:'本月均价上涨12.5%，建议锁定长协', time:'2小时前' },
  { level:'warning', icon:'🟡', title:'硅胶密封圈库存偏低', desc:'库存320件，低于再订货点1200件', time:'3小时前' },
  { level:'warning', icon:'🟡', title:'杭州永盛包装质量异常', desc:'批次QC不良率4.2%，超阈值2%', time:'4小时前' },
  { level:'warning', icon:'🟡', title:'螺丝M3x8库存过剩', desc:'库存45000件，是安全库存的4.5倍', time:'5小时前' },
  { level:'info', icon:'🔵', title:'新供应商审核完成', desc:'厦门宏发传感器通过A级认证', time:'6小时前' },
];

// === Chart Config ===
Chart.defaults.color = '#8892a6';
Chart.defaults.borderColor = '#1e2436';
Chart.defaults.font.family = "'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif";

const chartColors = {
  primary: '#00D4FF',
  primaryDim: 'rgba(0,212,255,0.2)',
  success: '#00ff88',
  warning: '#ffb800',
  danger: '#ff4757',
  info: '#3b82f6',
  purple: '#a855f7',
  orange: '#ff8c00',
};

let charts = {};

// === Navigation ===
function navigate(page) {
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  document.querySelectorAll('.page-content').forEach(el => el.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');

  const titles = {
    dashboard: { title:'仪表盘', crumb:'首页 / 仪表盘' },
    suppliers: { title:'供应商管理', crumb:'首页 / 供应商管理' },
    inventory: { title:'库存优化', crumb:'首页 / 库存优化' },
    logistics: { title:'物流追踪', crumb:'首页 / 物流追踪' },
    risk: { title:'风险分析', crumb:'首页 / 风险分析' },
  };
  document.getElementById('page-title').textContent = titles[page].title;
  document.getElementById('breadcrumb').textContent = titles[page].crumb;

  // Init charts on first visit
  if (page === 'dashboard' && !charts.performance) initDashboardCharts();
  if (page === 'inventory' && !charts.abc) initInventoryCharts();
  if (page === 'logistics' && !charts.route) initLogisticsCharts();
  if (page === 'risk' && !charts.riskTrend) initRiskPage();
}

// === Dashboard Charts ===
function initDashboardCharts() {
  // Performance trend
  charts.performance = new Chart(document.getElementById('chart-performance'), {
    type: 'line',
    data: {
      labels: ['1月','2月','3月','4月','5月','6月','7月'],
      datasets: [
        { label:'准时交付率(%)', data:[89.2,90.5,91.8,92.3,93.1,94.0,94.6], borderColor:chartColors.primary, backgroundColor:chartColors.primaryDim, fill:true, tension:0.4, borderWidth:2 },
        { label:'质量合格率(%)', data:[95.1,95.8,96.2,96.5,97.1,97.4,97.8], borderColor:chartColors.success, backgroundColor:'transparent', tension:0.4, borderWidth:2 },
        { label:'成本节约率(%)', data:[8.2,9.1,10.5,11.2,11.8,12.1,12.5], borderColor:chartColors.warning, backgroundColor:'transparent', tension:0.4, borderWidth:2 },
      ]
    },
    options: chartBaseOptions()
  });

  // Category distribution
  charts.category = new Chart(document.getElementById('chart-category'), {
    type: 'doughnut',
    data: {
      labels: ['电子元器件','原材料','机械零件','包装材料','化工材料'],
      datasets: [{
        data: [35, 22, 18, 15, 10],
        backgroundColor: [chartColors.primary, chartColors.success, chartColors.warning, chartColors.info, chartColors.purple],
        borderWidth: 0,
      }]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'right', labels:{ boxWidth:12, padding:12, font:{size:12} } } } }
  });

  // Supplier rating
  charts.supplierRating = new Chart(document.getElementById('chart-supplier-rating'), {
    type: 'bar',
    data: {
      labels: ['A级','B级','C级','待评'],
      datasets: [{
        label:'供应商数量',
        data: [42, 58, 22, 5],
        backgroundColor: [chartColors.success, chartColors.primary, chartColors.warning, chartColors.info],
        borderRadius: 6,
        barThickness: 32,
      }]
    },
    options: { ...chartBaseOptions(), plugins:{ legend:{display:false} } }
  });

  // Inventory health
  charts.inventoryHealth = new Chart(document.getElementById('chart-inventory-health'), {
    type: 'radar',
    data: {
      labels: ['充足','正常','偏低','告急','呆滞'],
      datasets: [{
        label:'物料数量',
        data: [45, 120, 23, 8, 15],
        borderColor: chartColors.primary,
        backgroundColor: chartColors.primaryDim,
        pointBackgroundColor: chartColors.primary,
        borderWidth: 2,
      }]
    },
    options: { responsive:true, maintainAspectRatio:false, scales:{ r:{ beginAtZero:true, grid:{color:'#1e2436'}, angleLines:{color:'#1e2436'}, pointLabels:{font:{size:12}} } }, plugins:{legend:{display:false}} }
  });

  // Regional distribution
  charts.regional = new Chart(document.getElementById('chart-regional'), {
    type: 'polarArea',
    data: {
      labels: ['华东','华南','华北','华中','西南','西北'],
      datasets: [{
        data: [38, 25, 18, 12, 5, 2],
        backgroundColor: ['rgba(0,212,255,0.6)','rgba(0,255,136,0.6)','rgba(255,184,0,0.6)','rgba(59,130,246,0.6)','rgba(168,85,247,0.6)','rgba(255,140,0,0.6)'],
        borderWidth: 0,
      }]
    },
    options: { responsive:true, maintainAspectRatio:false, scales:{ r:{ grid:{color:'#1e2436'}, ticks:{display:false} } }, plugins:{legend:{position:'right',labels:{boxWidth:12,padding:8,font:{size:11}}}} }
  });

  // Alerts
  renderAlerts();
}

function chartBaseOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { boxWidth: 12, padding: 12, font: { size: 12 } } }
    },
    scales: {
      x: { grid: { color: '#1e2436' }, ticks: { font: { size: 11 } } },
      y: { grid: { color: '#1e2436' }, ticks: { font: { size: 11 } }, beginAtZero: true }
    }
  };
}

function renderAlerts() {
  const container = document.getElementById('dashboard-alerts');
  container.innerHTML = alerts.map(a => `
    <div class="alert-item ${a.level}">
      <span class="alert-icon">${a.icon}</span>
      <div class="alert-content">
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
      </div>
      <span class="alert-time">${a.time}</span>
    </div>
  `).join('');
}

// === Suppliers Page ===
function renderSuppliers(filter = 'all') {
  const tbody = document.getElementById('supplier-tbody');
  let filtered = suppliers;
  if (filter === 'A' || filter === 'B' || filter === 'C') filtered = suppliers.filter(s => s.rating === filter);
  if (filter === 'risk') filtered = suppliers.filter(s => s.risk === 'high');

  tbody.innerHTML = filtered.map(s => {
    const riskTag = s.risk === 'high' ? 'tag-risk-high' : s.risk === 'medium' ? 'tag-risk-medium' : 'tag-risk-low';
    const riskText = s.risk === 'high' ? '高' : s.risk === 'medium' ? '中' : '低';
    const scoreColor = s.score >= 90 ? chartColors.success : s.score >= 75 ? chartColors.primary : chartColors.warning;
    return `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.category}</td>
        <td><span class="tag tag-${s.rating}">${s.rating}级</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-weight:600;color:${scoreColor}">${s.score}</span>
            <div class="progress-bar"><div class="progress-fill" style="width:${s.score}%;background:${scoreColor}"></div></div>
          </div>
        </td>
        <td>${s.delivery}%</td>
        <td>${s.quality}%</td>
        <td><span class="tag ${riskTag}">${riskText}</span></td>
        <td><span class="tag ${s.status === 'active' ? 'tag-active' : 'tag-inactive'}">${s.status === 'active' ? '活跃' : '停用'}</span></td>
        <td><button class="action-btn" onclick="viewSupplier('${s.id}')">详情</button></td>
      </tr>
    `;
  }).join('');
}

function filterSuppliers() {
  renderSuppliers(document.getElementById('supplier-filter').value);
}

function viewSupplier(id) {
  const s = suppliers.find(x => x.id === id);
  showToast(`查看供应商: ${s.name} | 绩效: ${s.score}分`);
}

function showAddSupplierModal() {
  document.getElementById('supplier-modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('supplier-modal').style.display = 'none';
}

function addSupplier() {
  const name = document.getElementById('new-name').value.trim();
  if (!name) { showToast('请输入供应商名称'); return; }
  const category = document.getElementById('new-category').value;
  const rating = document.getElementById('new-rating').value;
  const newId = 'SUP-' + String(suppliers.length + 1).padStart(3, '0');
  suppliers.push({
    id: newId, name, category, rating, score: 75, delivery: 85, quality: 90, risk: 'medium', status: 'active'
  });
  renderSuppliers(document.getElementById('supplier-filter').value);
  closeModal();
  showToast(`已添加供应商: ${name}`);
  // Clear inputs
  ['new-name','new-contact','new-phone'].forEach(id => document.getElementById(id).value = '');
}

function exportSuppliers() {
  showToast('供应商数据导出中... (CSV)');
}

// === Inventory Page ===
function initInventoryCharts() {
  // ABC Analysis
  charts.abc = new Chart(document.getElementById('chart-abc'), {
    type: 'bar',
    data: {
      labels: ['A类(高价值)','B类(中价值)','C类(低价值)'],
      datasets: [
        { label:'物料种类', data:[45,120,285], backgroundColor:chartColors.primary, borderRadius:6, barThickness:40, yAxisID:'y' },
        { label:'价值占比(%)', data:[72,21,7], type:'line', borderColor:chartColors.warning, backgroundColor:'transparent', tension:0.4, borderWidth:2, yAxisID:'y1', pointRadius:5 },
      ]
    },
    options: {
      ...chartBaseOptions(),
      scales: {
        x: { grid:{color:'#1e2436'} },
        y: { position:'left', grid:{color:'#1e2436'}, beginAtZero:true, title:{display:true,text:'种类数'} },
        y1: { position:'right', grid:{display:false}, beginAtZero:true, max:100, title:{display:true,text:'价值占比%'} }
      }
    }
  });

  // Turnover days
  charts.turnover = new Chart(document.getElementById('chart-turnover'), {
    type: 'bar',
    data: {
      labels: ['电子元器件','原材料','机械零件','包装材料','化工材料'],
      datasets: [{
        label:'周转天数',
        data: [28, 45, 38, 22, 52],
        backgroundColor: [chartColors.primary, chartColors.warning, chartColors.info, chartColors.success, chartColors.danger],
        borderRadius: 6,
        barThickness: 24,
      }]
    },
    options: { ...chartBaseOptions(), plugins:{legend:{display:false}}, indexAxis:'y' }
  });

  renderInventory();
}

function renderInventory() {
  const tbody = document.getElementById('inventory-tbody');
  tbody.innerHTML = inventoryData.map(item => {
    const statusMap = {
      normal: { tag:'tag-active', text:'充足' },
      warning: { tag:'tag-pending', text:'偏低' },
      danger: { tag:'tag-risk-high', text:'告急' },
      excess: { tag:'tag-risk-medium', text:'过剩' },
    };
    const st = statusMap[item.status];
    const stockColor = item.status === 'danger' ? chartColors.danger : item.status === 'warning' ? chartColors.warning : item.status === 'excess' ? chartColors.orange : chartColors.success;
    return `
      <tr>
        <td>${item.sku}</td>
        <td>${item.name}</td>
        <td style="color:${stockColor};font-weight:600">${item.stock.toLocaleString()}</td>
        <td>${item.safety.toLocaleString()}</td>
        <td>${item.reorder.toLocaleString()}</td>
        <td><span class="tag ${st.tag}">${st.text}</span></td>
        <td>${item.suggest > 0 ? `<span style="color:${chartColors.primary};font-weight:600">${item.suggest.toLocaleString()}</span>` : '-'}</td>
        <td>${item.eta}</td>
      </tr>
    `;
  }).join('');
}

// === Logistics Page ===
function initLogisticsCharts() {
  charts.route = new Chart(document.getElementById('chart-route'), {
    type: 'bar',
    data: {
      labels: ['深圳→上海','苏州→武汉','宁波→广州','天津→深圳','昆山→杭州','厦门→成都','常州→北京','广州→西安'],
      datasets: [
        { label:'计划天数', data:[3.5,2.5,6,5,1,0.5,2.5,4.5], backgroundColor:chartColors.primaryDim, borderRadius:4, barThickness:16 },
        { label:'实际天数', data:[3.2,2.3,5.8,6.2,1,0.4,3.1,4.5], backgroundColor:chartColors.primary, borderRadius:4, barThickness:16 },
      ]
    },
    options: { ...chartBaseOptions(), indexAxis:'y' }
  });

  charts.transportMode = new Chart(document.getElementById('chart-transport-mode'), {
    type: 'doughnut',
    data: {
      labels: ['公路','铁路','海运','航空'],
      datasets: [{
        data: [52, 23, 18, 7],
        backgroundColor: [chartColors.primary, chartColors.success, chartColors.info, chartColors.warning],
        borderWidth: 0,
      }]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'right',labels:{boxWidth:12,padding:12,font:{size:12}}}} }
  });

  renderLogistics();
}

function renderLogistics() {
  const tbody = document.getElementById('logistics-tbody');
  tbody.innerHTML = logisticsData.map(l => {
    const statusMap = {
      transit: { tag:'tag-transit', text:'运输中' },
      delivered: { tag:'tag-delivered', text:'已到达' },
      delayed: { tag:'tag-delayed', text:'延误' },
    };
    const st = statusMap[l.status];
    const barColor = l.status === 'delayed' ? chartColors.danger : l.status === 'delivered' ? chartColors.success : chartColors.primary;
    return `
      <tr>
        <td>${l.id}</td>
        <td>${l.from}</td>
        <td>${l.to}</td>
        <td>${l.mode}</td>
        <td>${l.depart}</td>
        <td>${l.eta}</td>
        <td><span class="tag ${st.tag}">${st.text}</span></td>
        <td>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="progress-bar" style="width:80px"><div class="progress-fill" style="width:${l.progress}%;background:${barColor}"></div></div>
            <span style="font-size:12px;color:var(--text-secondary)">${l.progress}%</span>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// === Risk Page ===
function initRiskPage() {
  renderRiskMatrix();
  charts.riskTrend = new Chart(document.getElementById('chart-risk-trend'), {
    type: 'line',
    data: {
      labels: ['1月','2月','3月','4月','5月','6月','7月'],
      datasets: [
        { label:'供应商风险', data:[5,4,6,5,7,6,8], borderColor:chartColors.danger, backgroundColor:'transparent', tension:0.4, borderWidth:2 },
        { label:'物流风险', data:[3,4,3,5,4,6,5], borderColor:chartColors.warning, backgroundColor:'transparent', tension:0.4, borderWidth:2 },
        { label:'库存风险', data:[2,3,4,3,5,4,3], borderColor:chartColors.primary, backgroundColor:'transparent', tension:0.4, borderWidth:2 },
        { label:'质量风险', data:[1,2,1,2,3,2,2], borderColor:chartColors.info, backgroundColor:'transparent', tension:0.4, borderWidth:2 },
      ]
    },
    options: chartBaseOptions()
  });
  renderRiskTable();
}

function renderRiskMatrix() {
  const container = document.getElementById('risk-matrix');
  const levels = ['极高','高','中','低'];
  const probs = ['高','中高','中','低'];
  const impacts = ['低','中','中高','高'];
  
  let html = '<div class="risk-matrix-row"><div class="risk-matrix-label"></div>';
  impacts.forEach(imp => { html += `<div class="risk-matrix-label" style="text-align:center;width:auto;flex:1">${imp}</div>`; });
  html += '</div>';

  probs.forEach((prob, pi) => {
    html += '<div class="risk-matrix-row">';
    html += `<div class="risk-matrix-label">${prob}</div>`;
    impacts.forEach((_, ii) => {
      const score = (4-pi) + ii;
      let cls = 'risk-low', text = '';
      if (score >= 6) { cls = 'risk-critical'; text = '极高'; }
      else if (score >= 4) { cls = 'risk-high'; text = '高'; }
      else if (score >= 3) { cls = 'risk-medium'; text = '中'; }
      else { cls = 'risk-low'; text = '低'; }
      html += `<div class="risk-matrix-cell ${cls}">${text}</div>`;
    });
    html += '</div>';
  });
  container.innerHTML = html;
}

function renderRiskTable() {
  const tbody = document.getElementById('risk-tbody');
  tbody.innerHTML = riskData.map(r => {
    const levelMap = {
      critical: { tag:'tag-risk-high', text:'紧急' },
      high: { tag:'tag-risk-medium', text:'高' },
      medium: { tag:'tag-B', text:'中' },
      low: { tag:'tag-A', text:'低' },
    };
    const st = levelMap[r.level];
    const statusTag = r.status === 'processing' ? 'tag-transit' : r.status === 'pending' ? 'tag-pending' : 'tag-delivered';
    const statusText = r.status === 'processing' ? '处理中' : r.status === 'pending' ? '待处理' : '已解决';
    return `
      <tr>
        <td>${r.id}</td>
        <td>${r.type}</td>
        <td style="max-width:240px">${r.desc}</td>
        <td>${r.scope}</td>
        <td>${r.prob}</td>
        <td>${r.impact}</td>
        <td><span class="tag ${st.tag}">${st.text}</span></td>
        <td style="max-width:180px;color:var(--accent)">${r.strategy}</td>
        <td><span class="tag ${statusTag}">${statusText}</span></td>
      </tr>
    `;
  }).join('');
}

// === Utility ===
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function switchPeriod(btn) {
  btn.parentElement.querySelectorAll('.btn-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showToast(`切换至${btn.textContent}视图`);
}

// === Date Display ===
function updateDate() {
  const now = new Date();
  const days = ['日','一','二','三','四','五','六'];
  const dateStr = `${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日 周${days[now.getDay()]} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  document.getElementById('current-date').textContent = dateStr;
}

// === Init ===
window.addEventListener('DOMContentLoaded', () => {
  updateDate();
  setInterval(updateDate, 60000);
  renderSuppliers();
  initDashboardCharts();
});
