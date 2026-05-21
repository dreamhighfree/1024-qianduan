// 1024 Agent 平台 - iOS 磨玻璃风格

const getDefaults = () => ({
  currentPage: 'home',
  currentMenu: 'quick',
  agents: [
    { id: 1, name: 'MemberMarketing', desc: '精准分析会员行为数据，自动推送个性化营销内容，支持会员分层运营、积分策略制定与复购提醒，持续优化推荐算法实现千人千面触达。', icon: 'users', color: 'icon-gradient-blue', status: 'running', tags: ['对内-会员营销'], model: 'Deepseek-v4-flash', prompt: '你是一个专业的会员营销助手，请用简洁、准确的方式回答用户问题。', capabilities: { autoReply: true, knowledge: true, human: false } },
    { id: 2, name: 'LeadConverter', desc: '通过智能线索评分和自动化流程将潜客转化为会员，支持多渠道触达、意向识别与跟进提醒，基于用户画像匹配最优转化策略并持续调优。', icon: 'user-plus', color: 'icon-gradient-green', status: 'running', tags: ['对内-非会员营销'], model: 'Deepseek-v4-flash', prompt: '你是非会员营销专家，擅长潜客转化。', capabilities: { autoReply: true, knowledge: true, human: false } },
    { id: 3, name: 'BizDev', desc: '协助BD团队进行商机挖掘、客户跟进与合同管理，支持客户画像分析、拜访计划制定和商机预测，整合CRM数据自动生成销售漏斗报告。', icon: 'briefcase', color: 'icon-gradient-orange', status: 'running', tags: ['对内-bd'], model: 'GPT-4o', prompt: '你是资深BD商务专家，擅长商务拓展和客户管理。', capabilities: { autoReply: true, knowledge: true, human: true } },
    { id: 4, name: 'DigitalWorker', desc: '处理日常办公事务的智能助理，支持会议安排、邮件处理、文档整理与流程审批，通过自然语言交互轻松完成复杂任务，大幅提升工作效率。', icon: 'bot', color: 'icon-gradient-blue', status: 'paused', tags: ['对内-数字员工'], model: 'Claude 4 Haiku', prompt: '你是数字员工助理，擅长处理办公事务。', capabilities: { autoReply: false, knowledge: true, human: false } },
    { id: 5, name: 'MerchantConnect', desc: '为入驻商家提供7×24小时在线服务，支持入驻指导、问题解答、运营建议与数据分析，实时响应需求快速定位问题，显著降低人工客服压力。', icon: 'store', color: 'icon-gradient-purple', status: 'running', tags: ['对外-商家直连'], model: 'Deepseek-v4-flash', prompt: '你是商家服务专家，提供专业支持。', capabilities: { autoReply: true, knowledge: false, human: false } },
    { id: 6, name: 'OpsManager', desc: '协助运营团队管理多个商家账号，支持内容策划、数据分析、活动运营与日常维护，智能生成运营周报月报并监控关键指标，及时预警异常。', icon: 'settings-2', color: 'icon-gradient-green', status: 'running', tags: ['对外-代运营'], model: 'Deepseek-v4-flash', prompt: '你是代运营专家，擅长多账号管理和内容运营。', capabilities: { autoReply: true, knowledge: true, human: false } }
  ],
  editingAgent: null,
  chatHistory: [{ type: 'ai', content: '你好！我是客服助手，有什么可以帮您的吗？' }],
  skills: [
    { id: 1, name: '网页搜索', desc: '实时搜索互联网信息，获取最新数据和知识', icon: 'globe', color: 'from-blue-400 to-blue-500', enabled: true },
    { id: 2, name: '代码执行', desc: '在安全沙箱环境中运行代码并返回结果', icon: 'terminal', color: 'from-purple-400 to-purple-500', enabled: true },
    { id: 3, name: '文档解析', desc: '智能解析 PDF、Word、Excel 等多种文档格式', icon: 'file-text', color: 'from-orange-400 to-orange-500', enabled: true },
    { id: 4, name: '数据分析', desc: '对结构化数据进行统计分析和可视化图表生成', icon: 'bar-chart-2', color: 'from-green-400 to-green-500', enabled: true },
    { id: 5, name: '图片理解', desc: '识别图片内容、提取文字、分析图表信息', icon: 'image', color: 'from-pink-400 to-pink-500', enabled: false },
    { id: 6, name: 'API 调用', desc: '调用外部 REST API 获取第三方服务数据', icon: 'plug', color: 'from-cyan-400 to-cyan-500', enabled: true },
    { id: 7, name: '知识库检索', desc: '从企业知识库中精准检索相关文档和信息', icon: 'database', color: 'from-amber-400 to-amber-500', enabled: false },
    { id: 8, name: '邮件发送', desc: '根据指令自动撰写和发送邮件通知', icon: 'mail', color: 'from-red-400 to-red-500', enabled: false }
  ]
});

const loadState = () => {
  const defaults = getDefaults();
  try {
    const saved = localStorage.getItem('agentPlatformState');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.agents && parsed.agents.length > 0) {
        // 确保 skills 使用最新默认值
        if (!parsed.skills || parsed.skills.length < defaults.skills.length) {
          parsed.skills = defaults.skills;
        }
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load state:', e);
  }
  return defaults;
};

let state = loadState();
let isRendering = false;

const saveState = () => {
  localStorage.setItem('agentPlatformState', JSON.stringify(state));
};

const models = [
  { id: 'deepseek-flash', name: 'Deepseek-v4-flash', context: '128K', group: 'platform', needAppId: false },
  { id: 'minimax-m2.7', name: 'MiniMax-M2.7', context: '200K', group: 'platform', needAppId: false },
  { id: 'aws-claude-opus-4.7', name: 'aws.claude-opus-4.7', context: '200K', group: 'advanced', needAppId: true },
  { id: 'aws-claude-opus-4.6', name: 'aws.claude-opus-4.6', context: '200K', group: 'advanced', needAppId: true },
  { id: 'aws-claude-sonnet-4.6', name: 'aws.claude-sonnet-4.6', context: '200K', group: 'advanced', needAppId: true },
  { id: 'gemini-3.5-flash', name: 'gemini-3.5-flash', context: '1M', group: 'advanced', needAppId: true }
];

const platformModels = models.filter(m => m.group === 'platform');
const advancedModels = models.filter(m => m.group === 'advanced');

function renderModelOptions(selectedModel) {
  return `
    <optgroup label="平台模型（${platformModels.length}）">
      ${platformModels.map(m => `<option value="${m.id}" ${selectedModel === m.name || selectedModel === m.id ? 'selected' : ''}>${m.name}（上下文窗口 ${m.context}）</option>`).join('')}
    </optgroup>
    <optgroup label="高级模型（需自定义AppID）（${advancedModels.length}）">
      ${advancedModels.map(m => `<option value="${m.id}" ${selectedModel === m.name || selectedModel === m.id ? 'selected' : ''}>${m.name}（上下文窗口 ${m.context}）</option>`).join('')}
    </optgroup>
  `;
}

// 自定义下拉框组件
function renderCustomDropdown(id, selectedModel, height) {
  const h = height || 36;
  const selected = models.find(m => m.name === selectedModel || m.id === selectedModel);
  const displayText = selected ? `${selected.name}（上下文窗口 ${selected.context}）` : '请选择模型';
  return `
    <div class="custom-dropdown" id="${id}" data-value="${selected?.id || ''}">
      <div class="custom-dropdown-trigger" style="height: ${h}px;" onclick="toggleDropdown('${id}')">
        <span class="truncate">${displayText}</span>
        <svg class="w-4 h-4 text-gray-400 shrink-0 ml-2 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
      <div class="custom-dropdown-menu">
        <div class="custom-dropdown-group-label">平台模型</div>
        ${platformModels.map(m => `
          <div class="custom-dropdown-item ${selected?.id === m.id ? 'selected' : ''}" data-value="${m.id}" onclick="selectDropdownItem('${id}', '${m.id}')">
            <span class="text-sm">${m.name}（上下文窗口 ${m.context}）</span>
            ${selected?.id === m.id ? '<svg class="item-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
          </div>
        `).join('')}
        <div class="custom-dropdown-group-label mt-1">高级模型（需AppID）</div>
        ${advancedModels.map(m => `
          <div class="custom-dropdown-item ${selected?.id === m.id ? 'selected' : ''}" data-value="${m.id}" onclick="selectDropdownItem('${id}', '${m.id}')">
            <span class="text-sm">${m.name}（上下文窗口 ${m.context}）</span>
            ${selected?.id === m.id ? '<svg class="item-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function toggleDropdown(id) {
  const dropdown = document.getElementById(id);
  if (!dropdown) return;
  const menu = dropdown.querySelector('.custom-dropdown-menu');
  const trigger = dropdown.querySelector('.custom-dropdown-trigger');
  const isOpen = menu.classList.contains('visible');
  // 先关闭所有其他下拉
  closeAllDropdowns();
  if (!isOpen) {
    menu.classList.add('visible');
    trigger.classList.add('open');
    trigger.querySelector('svg').style.transform = 'rotate(180deg)';
  }
}

function closeAllDropdowns() {
  document.querySelectorAll('.custom-dropdown-menu.visible').forEach(m => {
    m.classList.remove('visible');
    const trigger = m.parentElement.querySelector('.custom-dropdown-trigger');
    if (trigger) {
      trigger.classList.remove('open');
      trigger.querySelector('svg').style.transform = '';
    }
  });
}

function selectDropdownItem(dropdownId, modelId) {
  closeAllDropdowns();
  const dropdown = document.getElementById(dropdownId);
  if (dropdown) dropdown.dataset.value = modelId;
  // 根据 dropdown 的类型触发不同的回调
  if (dropdownId === 'create-model-dropdown') {
    onCreateModelChange(modelId);
    // 更新 trigger 显示
    const model = models.find(m => m.id === modelId);
    const trigger = dropdown?.querySelector('.custom-dropdown-trigger span');
    if (trigger && model) trigger.textContent = `${model.name}（上下文窗口 ${model.context}）`;
    // 更新选中状态
    dropdown?.querySelectorAll('.custom-dropdown-item').forEach(item => {
      item.classList.toggle('selected', item.dataset.value === modelId);
      const check = item.querySelector('.item-check');
      if (item.dataset.value === modelId && !check) {
        item.insertAdjacentHTML('beforeend', '<svg class="item-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>');
      } else if (item.dataset.value !== modelId && check) {
        check.remove();
      }
    });
  } else if (dropdownId === 'config-model-dropdown') {
    onConfigModelChange(modelId);
  }
}

// 点击外部关闭下拉
document.addEventListener('click', (e) => {
  if (!e.target.closest('.custom-dropdown')) {
    closeAllDropdowns();
  }
});

// AppID 存储：所有高级模型共享同一个 AppID
let sharedAppId = (() => {
  try {
    return localStorage.getItem('sharedAppId') || '';
  } catch (e) { return ''; }
})();
function saveSharedAppId() {
  localStorage.setItem('sharedAppId', sharedAppId);
}
// 兼容旧接口
const modelAppIds = new Proxy({}, {
  get(_, key) { return sharedAppId; },
  set(_, key, val) { sharedAppId = val; saveSharedAppId(); return true; }
});
function saveModelAppIds() { saveSharedAppId(); }

// 星号加密显示 AppID
function maskAppId(appId) {
  if (!appId || appId.length <= 4) return '****';
  return appId.slice(0, 2) + '*'.repeat(appId.length - 4) + appId.slice(-2);
}

// 弹出 AppID 输入弹窗
function showAppIdModal(modelId, context) {
  const model = models.find(m => m.id === modelId);
  if (!model) return;
  const existing = document.getElementById('appid-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'appid-modal';
  modal.className = 'fixed inset-0 z-[200] flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="absolute inset-0 bg-black/30 backdrop-blur-sm" onclick="closeAppIdModal('${context}')"></div>
    <div class="glass-card rounded-md p-6 w-full max-w-sm relative">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-bold text-gray-900 text-base">输入 AppID</h3>
        <button onclick="closeAppIdModal('${context}')" class="w-7 h-7 rounded bg-white/50 flex items-center justify-center hover:bg-white/80 transition-colors">
          <i data-lucide="x" class="w-4 h-4 text-gray-500"></i>
        </button>
      </div>
      <p class="text-xs text-gray-500 mb-4">使用高级模型需要提供 <a href="https://friday.sankuai.com/budget/serviceManage" target="_blank" class="text-blue-500 hover:text-blue-700 font-medium">AppID</a> 进行接入验证，输入一次即可用于所有高级模型</p>
      <input type="text" id="appid-input" placeholder="请输入 AppID"
        value="${sharedAppId || ''}"
        class="w-full h-10 px-4 rounded bg-white/60 border border-gray-200 focus:border-blue-400 focus:bg-white outline-none text-sm transition-all mb-2">
      <div id="appid-error" class="text-xs text-red-500 mb-3 min-h-[16px]"></div>
      <div class="flex gap-2">
        <button onclick="closeAppIdModal('${context}')" class="flex-1 h-10 rounded bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
          取消
        </button>
        <button id="appid-confirm-btn" onclick="confirmAppId('${modelId}', '${context}')" class="flex-1 h-10 rounded gradient-btn text-white text-sm font-medium hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
          确认
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  lucide.createIcons();
  setTimeout(() => document.getElementById('appid-input')?.focus(), 100);
}

function closeAppIdModal(context) {
  const modal = document.getElementById('appid-modal');
  if (modal) modal.remove();
  // 如果取消，恢复下拉框选择显示
  if (context === 'create') {
    const dropdown = document.getElementById('create-model-dropdown');
    if (dropdown) {
      const prevModel = models.find(m => m.id === selectedNewModel);
      const trigger = dropdown.querySelector('.custom-dropdown-trigger span');
      if (trigger && prevModel) trigger.textContent = `${prevModel.name}（上下文窗口 ${prevModel.context}）`;
      dropdown.dataset.value = selectedNewModel;
    }
  } else if (context === 'config') {
    safeRender();
  }
}

async function validateAppId(appId, modelId) {
  // 模拟后台校验：实际项目中替换为真实 API 调用
  return new Promise((resolve) => {
    setTimeout(() => {
      // 校验规则：AppID 长度 >= 6 且不含空格即为合法
      const valid = appId.length >= 6 && !/\s/.test(appId);
      resolve({ valid, message: valid ? '' : 'AppID 格式不正确，请检查后重试' });
    }, 800);
  });
}

async function confirmAppId(modelId, context) {
  const input = document.getElementById('appid-input');
  const appId = input?.value?.trim();
  if (!appId) {
    input?.classList.add('border-red-400');
    input?.setAttribute('placeholder', 'AppID 不能为空');
    return;
  }

  // 显示校验中状态
  const confirmBtn = document.getElementById('appid-confirm-btn');
  const errorEl = document.getElementById('appid-error');
  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin inline-block mr-1"></i>校验中...';
    lucide.createIcons();
  }
  if (errorEl) errorEl.textContent = '';

  // 后台校验
  const result = await validateAppId(appId, modelId);

  if (!result.valid) {
    // 校验失败
    if (confirmBtn) {
      confirmBtn.disabled = false;
      confirmBtn.textContent = '确认';
    }
    if (errorEl) {
      errorEl.textContent = result.message;
    } else {
      input?.classList.add('border-red-400');
    }
    return;
  }

  // 校验通过，存储 AppID
  modelAppIds[modelId] = appId;
  saveModelAppIds();
  const model = models.find(m => m.id === modelId);

  if (context === 'create') {
    selectedNewModel = modelId;
    // 更新自定义下拉框显示
    const dropdown = document.getElementById('create-model-dropdown');
    if (dropdown) {
      dropdown.dataset.value = modelId;
      const trigger = dropdown.querySelector('.custom-dropdown-trigger span');
      if (trigger && model) trigger.textContent = `${model.name}（上下文窗口 ${model.context}）`;
      dropdown.querySelectorAll('.custom-dropdown-item').forEach(item => {
        item.classList.toggle('selected', item.dataset.value === modelId);
      });
    }
    updateCreateModalAppIdDisplay(modelId);
  } else if (context === 'config') {
    if (state.editingAgent) {
      state.editingAgent.model = model?.name || modelId;
      state.editingAgent.appId = appId;
      saveState();
    }
    safeRender();
  }

  const modal = document.getElementById('appid-modal');
  if (modal) modal.remove();
  showToast(`AppID 校验通过，已切换至 ${model?.name}`);
}

function updateCreateModalAppIdDisplay(modelId) {
  const container = document.getElementById('create-appid-display');
  if (!container) return;
  const appId = modelAppIds[modelId];
  if (appId) {
    container.innerHTML = `
      <div class="flex items-center gap-2 mt-2 px-3 py-2 bg-blue-50/60 rounded text-xs">
        <i data-lucide="key" class="w-3.5 h-3.5 text-blue-400"></i>
        <span class="text-gray-500">AppID：</span>
        <span class="font-mono text-gray-700">${maskAppId(appId)}</span>
        <button onclick="showAppIdModal('${modelId}', 'create')" class="ml-auto text-blue-500 hover:text-blue-700 font-medium flex items-center gap-0.5">
          <i data-lucide="edit-2" class="w-3 h-3"></i> 修改
        </button>
      </div>
    `;
    lucide.createIcons();
  } else {
    container.innerHTML = '';
  }
}

// 创建弹窗中模型选择变化
function onCreateModelChange(modelId) {
  const model = models.find(m => m.id === modelId);
  if (model && model.needAppId) {
    if (!sharedAppId) {
      showAppIdModal(modelId, 'create');
    } else {
      selectedNewModel = modelId;
      updateCreateModalAppIdDisplay(modelId);
    }
  } else {
    selectedNewModel = modelId;
    const container = document.getElementById('create-appid-display');
    if (container) container.innerHTML = '';
  }
}

// 快捷配置页模型选择变化
function onConfigModelChange(modelId) {
  const model = models.find(m => m.id === modelId);
  if (model && model.needAppId) {
    if (!sharedAppId) {
      showAppIdModal(modelId, 'config');
    } else {
      if (state.editingAgent) {
        state.editingAgent.model = model.name;
        state.editingAgent.appId = sharedAppId;
        saveState();
        safeRender();
      }
    }
  } else {
    if (state.editingAgent) {
      state.editingAgent.model = model?.name || modelId;
      state.editingAgent.appId = null;
      saveState();
      safeRender();
    }
  }
}

// 修改 AppID（快捷配置页）
function editConfigAppId() {
  const agent = state.editingAgent;
  if (!agent) return;
  const model = models.find(m => m.name === agent.model);
  if (model) {
    showAppIdModal(model.id, 'config');
  }
}

function safeRender() {
  if (isRendering) return;
  isRendering = true;
  requestAnimationFrame(() => {
    render();
    isRendering = false;
  });
}

function navigate(page, agentId = null) {
  state.currentPage = page;
  if (agentId) {
    state.editingAgent = state.agents.find(a => a.id === agentId) || null;
  } else if (page === 'config' && !state.editingAgent) {
    const newId = Math.max(...state.agents.map(a => a.id), 0) + 1;
    state.editingAgent = {
      id: newId,
      name: '新 Agent',
      desc: '描述这个 Agent 的功能...',
      icon: 'bot',
      color: 'icon-gradient-blue',
      status: 'paused',
      tags: [],
      model: 'Claude 4 Sonnet',
      prompt: '你是一个专业的AI助手，请用简洁、准确的方式回答用户问题。',
      capabilities: { autoReply: false, knowledge: false, human: false }
    };
  }
  saveState();
  safeRender();
}

// 线上/线下状态
let isOnline = true;
let showEnvDropdown = false;
let showAgentSwitcher = false;
let sidebarCollapsed = (() => {
  try {
    return localStorage.getItem('sidebarCollapsed') === 'true';
  } catch (e) {
    return false;
  }
})();

function sidebarWidthClass() {
  return sidebarCollapsed ? 'w-[72px]' : 'w-56';
}

function sidebarLeftClass() {
  return sidebarCollapsed ? 'left-[72px]' : 'left-56';
}

function sidebarContentClass() {
  return sidebarCollapsed ? 'ml-[72px]' : 'ml-56';
}

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  try {
    localStorage.setItem('sidebarCollapsed', String(sidebarCollapsed));
  } catch (e) {}
  safeRender();
}

function toggleEnvDropdown() {
  showEnvDropdown = !showEnvDropdown;
  safeRender();
}

function selectEnv(env) {
  isOnline = env === 'online';
  showEnvDropdown = false;
  safeRender();
  showToast(`已切换至${isOnline ? '线上' : '线下'}环境`);
}

function toggleAgentSwitcher(event) {
  if (event) event.stopPropagation();
  showAgentSwitcher = !showAgentSwitcher;
  safeRender();
}

function switchHeaderAgent(agentId) {
  const agent = state.agents.find(a => a.id === agentId);
  if (!agent) return;
  showAgentSwitcher = false;
  recordAgentView(agentId);
  navigate('config', agentId);
}

// 菜单展开状态
let expandedMenus = new Set();
let expandedSections = new Set();

function toggleMenuExpand(menuId) {
  if (expandedMenus.has(menuId)) {
    expandedMenus.delete(menuId);
  } else {
    expandedMenus.add(menuId);
  }
  // 保存滚动位置后再渲染
  saveScrollPosition();
  safeRender();
  // 渲染后恢复滚动位置
  setTimeout(restoreScrollPosition, 0);
}

function toggleSectionExpand(sectionId) {
  if (expandedSections.has(sectionId)) {
    expandedSections.delete(sectionId);
  } else {
    expandedSections.add(sectionId);
  }
  saveScrollPosition();
  safeRender();
  setTimeout(restoreScrollPosition, 0);
}

// 全局顶部导航栏
function TopHeader() {
  const contexts = {
    home: { title: '首页', meta: '', icon: 'home' },
    'agent-manage': { title: 'Agent 管理', meta: `共 ${state.agents.length} 个 Agent`, icon: 'bot' },
    'agent-monitor': { title: 'Agent 观测', meta: '实时监控中', icon: 'activity' }
  };
  const currentAgent = state.editingAgent;
  const context = state.currentPage === 'config'
    ? { title: currentAgent?.name || 'Agent 配置', meta: '', icon: 'bot' }
    : (contexts[state.currentPage] || { title: '1024 Agent', meta: '', icon: 'layout-dashboard' });

  return `
    <header class="fixed top-0 ${sidebarLeftClass()} right-0 z-[60] h-14 top-nav">
      <div class="w-full h-full flex items-center justify-between px-6">
        <div class="min-w-0 flex items-center gap-3">
          <div class="top-context-icon">
            <i data-lucide="${state.currentPage === 'config' ? 'bot' : context.icon}" class="w-3.5 h-3.5"></i>
          </div>
          ${state.currentPage === 'config' && currentAgent ? `
            <div class="relative agent-switcher">
              <button onclick="toggleAgentSwitcher(event)" class="h-9 px-3 rounded-md bg-white/80 border border-slate-200 hover:border-blue-200 hover:bg-blue-50 flex items-center gap-2 text-slate-900 transition-colors max-w-[280px]">
                <span class="top-context-title truncate">${currentAgent.name}</span>
                <i data-lucide="chevron-down" class="w-4 h-4 text-blue-500 shrink-0"></i>
              </button>
              ${showAgentSwitcher ? `
                <div class="absolute left-0 top-full mt-2 w-72 glass-card rounded-lg p-1.5 z-[80] shadow-xl">
                  ${state.agents.map(agent => `
                    <button onclick="switchHeaderAgent(${agent.id})" class="w-full px-3 py-2 rounded-md flex items-center gap-2 text-left transition-colors ${agent.id === currentAgent.id ? 'bg-blue-50 text-blue-600' : 'hover:bg-slate-50 text-slate-700'}">
                      <div class="w-7 h-7 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                        <i data-lucide="${agent.icon || 'bot'}" class="w-3.5 h-3.5 text-blue-600"></i>
                      </div>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-medium truncate">${agent.name}</div>
                        <div class="text-[11px] text-slate-400 truncate">${agent.model || '未选择模型'}</div>
                      </div>
                      ${agent.id === currentAgent.id ? '<i data-lucide="check" class="w-4 h-4 text-blue-600 shrink-0"></i>' : ''}
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="top-context-title truncate">${context.title}</div>
          `}
          ${state.currentPage === 'config' && currentAgent ? `
            <div class="flex items-center gap-2 top-context-meta min-w-0">
              <span class="inline-flex items-center gap-1 text-emerald-600 shrink-0">
                <span class="w-1.5 h-1.5 rounded-full ${currentAgent.status === 'running' ? 'bg-emerald-500' : 'bg-slate-400'}"></span>
                ${currentAgent.status === 'running' ? '运行中' : '已暂停'}
              </span>
              <span class="text-slate-300 shrink-0">·</span>
              <span class="truncate">${currentAgent.model || '未选择模型'}</span>
            </div>
          ` : context.meta ? `
            <div class="top-context-meta truncate">${context.meta}</div>
          ` : ''}
        </div>

        <div class="flex items-center gap-3.5">
          <!-- 线上/线下状态切换 -->
          <div class="relative">
            <button onclick="toggleEnvDropdown()" class="h-8 flex items-center gap-1.5 px-3 rounded-md bg-white/70 border border-slate-200/80 hover:bg-blue-50 hover:border-blue-100 transition-colors text-xs shadow-sm">
              <span class="w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-green-500' : 'bg-orange-500'}"></span>
              <span class="font-medium ${isOnline ? 'text-green-600' : 'text-orange-600'}">${isOnline ? '线上' : '线下'}</span>
              <i data-lucide="chevron-down" class="w-3 h-3 text-gray-500"></i>
            </button>
            ${showEnvDropdown ? `
              <div class="absolute right-0 top-full mt-1 w-24 glass-card rounded-md shadow-xl overflow-hidden z-50">
                <button onclick="selectEnv('online')" class="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-100 flex items-center gap-1.5 ${isOnline ? 'text-green-600 font-medium' : ''}">
                  <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  线上
                </button>
                <button onclick="selectEnv('offline')" class="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-100 flex items-center gap-1.5 ${!isOnline ? 'text-orange-600 font-medium' : ''}">
                  <span class="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  线下
                </button>
              </div>
            ` : ''}
          </div>

          <!-- 帮助图标 -->
          <div class="relative group">
            <button class="w-8 h-8 rounded-md bg-white/70 border border-slate-200/80 hover:bg-blue-50 hover:border-blue-100 flex items-center justify-center text-slate-500 transition-colors shadow-sm">
              <i data-lucide="help-circle" class="w-4 h-4"></i>
            </button>
            <!-- Hover tooltip -->
            <div class="absolute right-0 top-full mt-2 w-52 glass-card rounded-lg p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 shadow-xl">
              <p class="text-xs text-gray-500 mb-2 font-medium">遇到问题？</p>
              <div class="space-y-0.5">
                <a href="#" class="flex items-center gap-2 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 px-2 py-1.5 rounded-md transition-colors">
                  <i data-lucide="ticket" class="w-3.5 h-3.5"></i>
                  提个TT
                </a>
                <a href="#" class="flex items-center gap-2 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 px-2 py-1.5 rounded-md transition-colors">
                  <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
                  加入大象群
                </a>
                <a href="#" class="flex items-center gap-2 text-xs text-gray-500 hover:text-blue-600 hover:bg-blue-50 px-2 py-1.5 rounded-md transition-colors">
                  <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                  查看使用指南
                </a>
              </div>
            </div>
          </div>

          <!-- 用户信息 -->
          <div class="flex items-center gap-2 pl-3 border-l border-slate-200/80">
            <div class="w-6 h-6 rounded user-avatar-blue flex items-center justify-center">
              <span class="text-white text-[10px] font-bold">Ad</span>
            </div>
            <span class="text-xs font-semibold text-slate-700">admin001</span>
          </div>
        </div>
      </div>
    </header>
  `;
}

// Agent 类型标签
const agentTypeTags = [
  { id: 'all', label: '全部', color: 'bg-gray-100 text-gray-600' },
  { id: '对内-会员营销', label: '对内-会员营销', color: 'bg-blue-50 text-blue-600' },
  { id: '对内-非会员营销', label: '对内-非会员营销', color: 'bg-green-50 text-green-600' },
  { id: '对内-bd', label: '对内-bd', color: 'bg-orange-50 text-orange-600' },
  { id: '对内-数字员工', label: '对内-数字员工', color: 'bg-purple-50 text-purple-600' },
  { id: '对外-商家直连', label: '对外-商家直连', color: 'bg-pink-50 text-pink-600' },
  { id: '对外-代运营', label: '对外-代运营', color: 'bg-teal-50 text-teal-600' }
];

// 保存滚动位置
let savedScrollPosition = 0;

// Agent 管理页面状态
let agentManageState = {
  searchQuery: '',
  selectedTag: 'all',
  currentPage: 1,
  pageSize: 9,
  viewMode: 'card'
};

function setAgentPage(page) {
  const totalPages = getAgentTotalPages();
  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;
  agentManageState.currentPage = page;
  safeRender();
}

function getFilteredAgents() {
  return state.agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(agentManageState.searchQuery.toLowerCase()) ||
                         agent.desc.toLowerCase().includes(agentManageState.searchQuery.toLowerCase());
    const matchesTag = agentManageState.selectedTag === 'all' ||
                      (agent.tags && agent.tags.includes(agentManageState.selectedTag));
    return matchesSearch && matchesTag;
  });
}

function getAgentTotalPages() {
  const filtered = getFilteredAgents();
  return Math.max(1, Math.ceil(filtered.length / agentManageState.pageSize));
}

function jumpToAgentPage() {
  const input = document.getElementById('page-jump-input');
  const page = parseInt(input?.value);
  if (!isNaN(page)) {
    setAgentPage(page);
  }
}

function setAgentViewMode(mode) {
  agentManageState.viewMode = mode;
  safeRender();
}

function renderPaginationButtons(current, total) {
  const buttons = [];
  const maxVisible = 5;

  let start = Math.max(1, current - Math.floor(maxVisible / 2));
  let end = Math.min(total, start + maxVisible - 1);
  if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);

  if (start > 1) {
    buttons.push(`<button onclick="setAgentPage(1)" class="w-8 h-8 rounded border border-blue-100 text-blue-600 text-sm hover:bg-blue-50 hover:border-blue-200 transition-colors">1</button>`);
    if (start > 2) buttons.push(`<span class="text-blue-300 text-sm px-1">...</span>`);
  }

  for (let i = start; i <= end; i++) {
    if (i === current) {
      buttons.push(`<button class="w-8 h-8 rounded gradient-btn text-white text-sm font-medium shadow-sm">${i}</button>`);
    } else {
      buttons.push(`<button onclick="setAgentPage(${i})" class="w-8 h-8 rounded border border-blue-100 text-blue-600 text-sm hover:bg-blue-50 hover:border-blue-200 transition-colors">${i}</button>`);
    }
  }

  if (end < total) {
    if (end < total - 1) buttons.push(`<span class="text-blue-300 text-sm px-1">...</span>`);
    buttons.push(`<button onclick="setAgentPage(${total})" class="w-8 h-8 rounded border border-blue-100 text-blue-600 text-sm hover:bg-blue-50 hover:border-blue-200 transition-colors">${total}</button>`);
  }

  return buttons.join('');
}

// 全局 Agent 卡片渲染函数
function renderAgentCard(agent, index = 0) {
  const typeTag = agentTypeTags.find(t => agent.tags && agent.tags.includes(t.id)) || agentTypeTags[0];
  return `
    <div class="glass-card agent-card-ai rounded-lg p-4 group transition-all duration-200" style="animation: slideUp 0.45s ease ${index * 0.06}s both;">
      <div class="flex items-start justify-between mb-3">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center shrink-0">
              <i data-lucide="${agent.icon || 'bot'}" class="w-3.5 h-3.5 text-blue-600"></i>
            </div>
            <h3 class="font-bold text-slate-900 text-sm truncate">${agent.name}</h3>
          </div>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium mt-2 bg-blue-50 text-blue-600 border border-blue-100">
            ${typeTag.label}
          </span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${agent.status === 'running' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-50 text-slate-500 border border-slate-200'}">
            <span class="w-1.5 h-1.5 rounded-full ${agent.status === 'running' ? 'bg-green-500' : 'bg-gray-400'} ${agent.status === 'running' ? 'animate-pulse' : ''}"></span>
            ${agent.status === 'running' ? '运行中' : '已暂停'}
          </span>
          <div class="relative" style="z-index: 20;">
            <button class="w-8 h-8 rounded-md hover:bg-white/80 flex items-center justify-center cursor-pointer" onclick="event.preventDefault(); event.stopPropagation(); toggleAgentMenu(${agent.id}, event)" style="position: relative; z-index: 20;">
              <i data-lucide="more-vertical" class="w-4 h-4 text-slate-400 pointer-events-none"></i>
            </button>
          </div>
        </div>
      </div>

      <p class="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-3">${agent.desc}</p>

      <div class="b-divider-top flex items-center gap-2 pt-3 border-t border-blue-100">
        <button onclick="event.stopPropagation(); navigateToAgentConfig(${agent.id})" class="flex-1 h-8 rounded-md bg-white border border-blue-100 text-blue-600 text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-blue-50 transition-colors">
          <i data-lucide="settings" class="w-3.5 h-3.5"></i>
          配置
        </button>
        <button onclick="event.stopPropagation(); navigateToAgentObserve(${agent.id})" class="flex-1 h-8 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-slate-50 hover:text-slate-900 transition-colors">
          <i data-lucide="activity" class="w-3.5 h-3.5"></i>
          观测
        </button>
      </div>
    </div>
  `;
}

function renderAgentList(agents) {
  if (agents.length === 0) {
    return `
      <div class="glass-card rounded-lg text-center py-16">
        <div class="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
          <i data-lucide="search-x" class="w-10 h-10 text-blue-300"></i>
        </div>
        <p class="text-gray-500">没有找到匹配的 Agent</p>
      </div>
    `;
  }

  return `
    <div class="glass-card rounded-lg overflow-hidden">
      <div class="grid grid-cols-[minmax(240px,1fr)_115px_130px_90px_145px] gap-3 px-4 py-3.5 text-xs font-semibold text-slate-600 bg-blue-50/45 b-divider-bottom border-b border-blue-100">
        <div>Agent</div>
        <div>类型</div>
        <div>模型</div>
        <div>状态</div>
        <div class="text-left">操作</div>
      </div>
      ${agents.map(agent => {
        const typeTag = agentTypeTags.find(t => agent.tags && agent.tags.includes(t.id)) || agentTypeTags[0];
        return `
          <div class="group grid grid-cols-[minmax(240px,1fr)_115px_130px_90px_145px] gap-3 px-4 py-3 items-center b-divider-bottom border-b border-blue-100 last:border-b-0 hover:bg-[#F3F8FF] transition-colors">
            <div class="min-w-0 flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                <i data-lucide="${agent.icon || 'bot'}" class="w-4 h-4 text-blue-600"></i>
              </div>
              <div class="min-w-0">
                <div class="font-semibold text-slate-900 text-sm truncate">${agent.name}</div>
                <div title="${agent.desc}" class="text-xs text-slate-500 truncate mt-1 group-hover:whitespace-normal group-hover:overflow-visible group-hover:text-slate-600">${agent.desc}</div>
              </div>
            </div>
            <div>
              <span class="inline-flex items-center px-2 py-1 rounded-md text-[11px] font-medium bg-blue-50 text-blue-600 border border-blue-100">${typeTag.label}</span>
            </div>
            <div class="text-xs text-slate-500 truncate">${agent.model || '未选择模型'}</div>
            <div>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${agent.status === 'running' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-50 text-slate-500 border border-slate-200'}">
                <span class="w-1.5 h-1.5 rounded-full ${agent.status === 'running' ? 'bg-green-500' : 'bg-gray-400'}"></span>
                ${agent.status === 'running' ? '运行中' : '已暂停'}
              </span>
            </div>
            <div class="flex items-center justify-start gap-1.5">
              <button onclick="event.stopPropagation(); navigateToAgentConfig(${agent.id})" class="h-8 px-2.5 rounded-md bg-white border border-blue-100 text-blue-600 text-xs font-medium flex items-center justify-center gap-1 hover:bg-blue-50 transition-colors whitespace-nowrap">
                <i data-lucide="settings" class="w-3.5 h-3.5"></i>
                配置
              </button>
              <button onclick="event.stopPropagation(); navigateToAgentObserve(${agent.id})" class="h-8 px-2.5 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-medium flex items-center justify-center gap-1 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap">
                <i data-lucide="activity" class="w-3.5 h-3.5"></i>
                观测
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Agent 操作菜单
function toggleAgentMenu(agentId, e) {
  const existing = document.getElementById(`agent-menu-${agentId}`);
  if (existing) {
    existing.remove();
    return;
  }

  // 移除其他菜单
  document.querySelectorAll('.agent-action-menu').forEach(el => el.remove());

  const agent = state.agents.find(a => a.id === agentId);
  if (!agent) return;

  const menu = document.createElement('div');
  menu.id = `agent-menu-${agentId}`;
  menu.className = 'agent-action-menu fixed z-50 glass-card rounded-md py-1 shadow-xl';
  menu.style.minWidth = '120px';
  menu.innerHTML = `
    <button onclick="duplicateAgent(${agentId}); document.querySelectorAll('.agent-action-menu').forEach(el => el.remove());"
      class="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
      <i data-lucide="copy" class="w-4 h-4 text-gray-400"></i>
      复制
    </button>
    <button onclick="toggleAgentStatus(${agentId}); document.querySelectorAll('.agent-action-menu').forEach(el => el.remove());"
      class="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors">
      <i data-lucide="${agent.status === 'running' ? 'pause' : 'play'}" class="w-4 h-4 text-gray-400"></i>
      ${agent.status === 'running' ? '暂停' : '启动'}
    </button>
    <div class="h-px bg-gray-100 my-1"></div>
    <button onclick="deleteAgentById(${agentId}); document.querySelectorAll('.agent-action-menu').forEach(el => el.remove());"
      class="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors">
      <i data-lucide="trash-2" class="w-4 h-4 text-red-400"></i>
      删除
    </button>
  `;

  document.body.appendChild(menu);
  lucide.createIcons();

  // 定位菜单
  const btn = e && e.target ? e.target.closest('button') : null;
  if (btn) {
    const rect = btn.getBoundingClientRect();
    menu.style.top = `${rect.bottom + 4}px`;
    menu.style.right = `${window.innerWidth - rect.right}px`;
  }

  // 点击外部关闭
  setTimeout(() => {
    document.addEventListener('click', function closeMenu(e) {
      if (!menu.contains(e.target)) {
        menu.remove();
        document.removeEventListener('click', closeMenu);
      }
    });
  }, 0);
}

function duplicateAgent(agentId) {
  const agent = state.agents.find(a => a.id === agentId);
  if (!agent) return;

  // Generate a unique copy name
  let baseName = `${agent.name}_Copy`;
  let copyName = baseName;
  let counter = 2;
  while (state.agents.some(a => a.name.toLowerCase() === copyName.toLowerCase())) {
    copyName = `${baseName}${counter}`;
    counter++;
  }

  const newId = Math.max(...state.agents.map(a => a.id), 0) + 1;
  const newAgent = {
    ...agent,
    id: newId,
    name: copyName,
    status: 'paused'
  };
  state.agents.push(newAgent);
  saveState();
  safeRender();
  showToast(`Agent 已复制为 ${copyName}`);
}

function toggleAgentStatus(agentId) {
  const agent = state.agents.find(a => a.id === agentId);
  if (!agent) return;
  const action = agent.status === 'running' ? '暂停' : '启动';
  showConfirm(`确定要${action}该 Agent 吗？`, () => {
    agent.status = agent.status === 'running' ? 'paused' : 'running';
    saveState();
    safeRender();
    showToast(`Agent 已${action}`);
  });
}

// 记录最近查看的 Agent
function recordAgentView(agentId) {
  let recentViews = JSON.parse(localStorage.getItem('recentAgentViews') || '[]');
  recentViews = recentViews.filter(id => id !== agentId);
  recentViews.unshift(agentId);
  recentViews = recentViews.slice(0, 4);
  localStorage.setItem('recentAgentViews', JSON.stringify(recentViews));
}

function getRecentAgents() {
  const recentViews = JSON.parse(localStorage.getItem('recentAgentViews') || '[]');
  return recentViews.map(id => state.agents.find(a => a.id === id)).filter(Boolean);
}

function saveScrollPosition() {
  const content = document.getElementById('config-content');
  if (content) {
    savedScrollPosition = content.scrollTop;
  }
  // 保存侧边栏内滚动容器的滚动位置
  const sidebarContent = document.querySelector('.flex-1.overflow-auto.py-2');
  if (sidebarContent) {
    window.sidebarScrollPosition = sidebarContent.scrollTop;
  }
}

function restoreScrollPosition() {
  const content = document.getElementById('config-content');
  if (content) {
    content.scrollTop = savedScrollPosition;
  }
  // 恢复侧边栏内滚动容器的滚动位置
  const sidebarContent = document.querySelector('.flex-1.overflow-auto.py-2');
  if (sidebarContent && window.sidebarScrollPosition !== undefined) {
    sidebarContent.scrollTop = window.sidebarScrollPosition;
  }
}

function setMenu(menuId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  state.currentMenu = menuId;
  saveState();
  // 保存滚动位置后再渲染
  saveScrollPosition();
  safeRender();
  // 渲染后恢复滚动位置
  setTimeout(restoreScrollPosition, 0);
}

// Markdown 编辑器状态和工具函数
let promptEditing = false; // 是否处于编辑会话
let promptDisplayMode = 'write'; // 编辑会话内的显示模式: 'write' | 'preview' | 'split'
let isPromptExpanded = false;

function enterPromptEdit() {
  promptEditing = true;
  promptDisplayMode = 'write';
  safeRender();
}

function setPromptMode(mode) {
  promptDisplayMode = mode;
  safeRender();
}

function renderMarkdownPreview(text) {
  if (!text) return '<p class="text-gray-400 italic">暂无内容，在编辑模式中输入 Markdown 格式的提示词...</p>';
  try {
    return marked.parse(text);
  } catch (e) {
    return '<p class="text-red-400">Markdown 解析错误</p>';
  }
}

function mdInsert(type) {
  const textarea = document.getElementById('prompt-textarea');
  if (!textarea) return;
  // 切换到编写模式（如果当前是预览）
  if (promptDisplayMode === 'preview') {
    promptDisplayMode = 'write';
    safeRender();
    setTimeout(() => mdInsert(type), 50);
    return;
  }

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;
  const selected = text.substring(start, end);
  let insert = '';
  let cursorOffset = 0;

  switch (type) {
    case 'heading':
      insert = `## ${selected || '标题'}`;
      cursorOffset = selected ? insert.length : 3;
      break;
    case 'bold':
      insert = `**${selected || '粗体文本'}**`;
      cursorOffset = selected ? insert.length : 2;
      break;
    case 'italic':
      insert = `*${selected || '斜体文本'}*`;
      cursorOffset = selected ? insert.length : 1;
      break;
    case 'code':
      insert = `\`${selected || '代码'}\``;
      cursorOffset = selected ? insert.length : 1;
      break;
    case 'codeblock':
      insert = `\n\`\`\`\n${selected || '// 代码块'}\n\`\`\`\n`;
      cursorOffset = selected ? insert.length : 5 + (selected || '// 代码块').length;
      break;
    case 'ul':
      insert = selected ? selected.split('\n').map(l => `- ${l}`).join('\n') : '- 列表项';
      cursorOffset = insert.length;
      break;
    case 'ol':
      insert = selected ? selected.split('\n').map((l, i) => `${i + 1}. ${l}`).join('\n') : '1. 列表项';
      cursorOffset = insert.length;
      break;
    case 'quote':
      insert = selected ? selected.split('\n').map(l => `> ${l}`).join('\n') : '> 引用文本';
      cursorOffset = insert.length;
      break;
    case 'link':
      insert = selected ? `[${selected}](url)` : '[链接文本](url)';
      cursorOffset = insert.length - 1;
      break;
    case 'table':
      insert = `\n| 列1 | 列2 | 列3 |\n| --- | --- | --- |\n| 内容 | 内容 | 内容 |\n`;
      cursorOffset = insert.length;
      break;
    case 'hr':
      insert = `\n---\n`;
      cursorOffset = insert.length;
      break;
  }

  textarea.value = text.substring(0, start) + insert + text.substring(end);
  textarea.focus();
  const newPos = start + cursorOffset;
  textarea.setSelectionRange(newPos, newPos);
  updatePrompt(textarea.value);
}

function togglePromptExpand() {
  const card = document.getElementById('prompt-card');
  const textarea = document.getElementById('prompt-textarea');
  const btn = document.getElementById('expand-prompt-btn');
  const configContent = document.getElementById('config-content');

  isPromptExpanded = !isPromptExpanded;

  if (isPromptExpanded) {
    // 展开状态 - 全屏固定，占满右侧区域
    card.style.position = 'fixed';
    card.style.top = '97px';
    card.style.left = '225px';
    card.style.right = '0';
    card.style.bottom = '0';
    card.style.zIndex = '100';
    card.style.borderRadius = '16px';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.boxShadow = '0 4px 24px rgba(0, 0, 0, 0.1)';
    // 禁止外层滚动
    if (configContent) configContent.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    // 内容区域 flex 拉伸
    const contentArea = document.getElementById('prompt-content-area');
    if (contentArea) {
      contentArea.style.flex = '1';
      contentArea.style.display = 'flex';
      contentArea.style.flexDirection = 'column';
      contentArea.style.minHeight = '0';
      contentArea.style.padding = '10px';
    }
    // 编辑区域占满剩余空间
    const editorWrap = contentArea?.querySelector('.flex.gap-2');
    if (editorWrap) {
      editorWrap.style.flex = '1';
      editorWrap.style.minHeight = '0';
    }
    if (textarea) {
      textarea.style.height = '100%';
    }
    btn.innerHTML = '<i data-lucide="minimize-2" class="w-4 h-4 text-gray-500"></i>';
    btn.title = '收起';
    lucide.createIcons();
  } else {
    // 收起状态 - 恢复
    card.style.position = '';
    card.style.top = '';
    card.style.left = '';
    card.style.right = '';
    card.style.bottom = '';
    card.style.zIndex = '';
    card.style.borderRadius = '16px';
    card.style.display = '';
    card.style.flexDirection = '';
    card.style.boxShadow = '';
    // 恢复滚动
    if (configContent) configContent.style.overflow = '';
    document.body.style.overflow = '';
    // 恢复内容区域
    const contentArea = document.getElementById('prompt-content-area');
    if (contentArea) {
      contentArea.style.flex = '';
      contentArea.style.display = '';
      contentArea.style.flexDirection = '';
      contentArea.style.minHeight = '';
      contentArea.style.padding = '16px';
    }
    const editorWrap = contentArea?.querySelector('.flex.gap-2');
    if (editorWrap) {
      editorWrap.style.flex = '';
      editorWrap.style.minHeight = '';
      editorWrap.style.height = '240px';
    }
    if (textarea) {
      textarea.style.height = '100%';
    }
    btn.innerHTML = '<i data-lucide="maximize-2" class="w-4 h-4 text-gray-500"></i>';
    btn.title = '展开';
    lucide.createIcons();
  }
}

function updateSidebarActiveState() {
  // 移除所有激活状态
  // nav-item 类样式由 CSS 控制，这里仅做兼容
}

function updateAgent(field, value) {
  if (state.editingAgent) {
    state.editingAgent[field] = value;
    const index = state.agents.findIndex(a => a.id === state.editingAgent.id);
    if (index >= 0) {
      state.agents[index] = { ...state.editingAgent };
    } else {
      state.agents.push(state.editingAgent);
    }
    saveState();
  }
}

function updatePrompt(value) {
  updateAgent('prompt', value);
  // 实时更新预览而非全量 re-render
  const preview = document.getElementById('prompt-preview');
  if (preview && promptDisplayMode !== 'write') {
    preview.innerHTML = renderMarkdownPreview(value);
  }
}

function clearPrompt() {
  showConfirm('确定要清空提示词吗？', () => {
    updateAgent('prompt', '');
    safeRender();
  });
}

function savePrompt() {
  saveState();
  promptEditing = false;
  safeRender();
  showToast('提示词已保存');
}

function toggleSkill(skillId) {
  const skill = state.skills.find(s => s.id === skillId);
  if (skill) {
    skill.enabled = !skill.enabled;
    saveState();
    safeRender();
  }
}

function selectModel(modelId) {
  const model = models.find(m => m.id === modelId);
  if (model && state.editingAgent) {
    updateAgent('model', model.name);
    closeModelModal();
    safeRender();
  }
}

function showModelModal() {
  if (document.getElementById('model-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'model-modal';
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="absolute inset-0 bg-black/30 backdrop-blur-sm" onclick="closeModelModal()"></div>
    <div class="glass-card rounded p-6 w-full max-w-md relative">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-bold text-gray-900 text-lg">选择模型</h3>
        <button onclick="closeModelModal()" class="w-8 h-8 rounded bg-white/50 flex items-center justify-center hover:bg-white/80 transition-colors">
          <i data-lucide="x" class="w-4 h-4 text-gray-500"></i>
        </button>
      </div>
      <div class="space-y-4 max-h-[400px] overflow-auto">
        <div>
          <div class="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">平台模型</div>
          <div class="space-y-2">
            ${platformModels.map(m => `
              <button onclick="selectModel('${m.id}')"
                class="w-full p-3 rounded-md ${state.editingAgent?.model === m.name ? 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200' : 'bg-white/50 border border-transparent'} flex items-center gap-3 hover:bg-white/80 transition-all glass-button">
                <div class="w-9 h-9 rounded-md bg-blue-500 flex items-center justify-center">
                  <i data-lucide="cpu" class="w-4 h-4 text-white"></i>
                </div>
                <div class="text-left flex-1">
                  <div class="font-medium text-gray-900 text-sm">${m.name}（上下文窗口 ${m.context}）</div>
                </div>
                ${state.editingAgent?.model === m.name ? '<i data-lucide="check" class="w-5 h-5 text-blue-500"></i>' : ''}
              </button>
            `).join('')}
          </div>
        </div>
        <div>
          <div class="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">高级模型（需自定义AppID）</div>
          <div class="space-y-2">
            ${advancedModels.map(m => `
              <button onclick="selectModel('${m.id}')"
                class="w-full p-3 rounded-md ${state.editingAgent?.model === m.name ? 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200' : 'bg-white/50 border border-transparent'} flex items-center gap-3 hover:bg-white/80 transition-all glass-button">
                <div class="w-9 h-9 rounded-md bg-purple-500 flex items-center justify-center">
                  <i data-lucide="sparkles" class="w-4 h-4 text-white"></i>
                </div>
                <div class="text-left flex-1">
                  <div class="font-medium text-gray-900 text-sm">${m.name}（上下文窗口 ${m.context}）</div>
                </div>
                ${state.editingAgent?.model === m.name ? '<i data-lucide="check" class="w-5 h-5 text-blue-500"></i>' : ''}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  lucide.createIcons();
}

function closeModelModal() {
  const modal = document.getElementById('model-modal');
  if (modal) modal.remove();
}

// 创建 Agent 弹窗
function showCreateAgentModal() {
  if (document.getElementById('create-agent-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'create-agent-modal';
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="absolute inset-0 bg-black/30 backdrop-blur-sm" onclick="closeCreateAgentModal()"></div>
    <div class="glass-card rounded p-6 w-full max-w-md relative">
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-bold text-gray-900 text-xl">创建 Agent</h3>
        <button onclick="closeCreateAgentModal()" class="w-8 h-8 rounded bg-white/50 flex items-center justify-center hover:bg-white/80 transition-colors">
          <i data-lucide="x" class="w-4 h-4 text-gray-500"></i>
        </button>
      </div>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Agent 名称</label>
          <div class="relative">
            <input type="text" id="new-agent-name" maxlength="50" placeholder="请输入Agent英文名称，如：Rhino"
              oninput="updateNameCharCount(this)"
              class="w-full h-9 px-3 pr-16 rounded border border-gray-200 bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-50 outline-none text-sm transition-all">
            <span id="name-char-count" class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">0/50</span>
          </div>
          <p class="text-[11px] text-gray-400 mt-1.5">Agent的英文标识，创建后不可修改</p>
          <p id="name-error-msg" class="text-[11px] text-red-500 mt-1 hidden"></p>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">选择模型</label>
          ${renderCustomDropdown('create-model-dropdown', 'deepseek-flash', 44)}
          <div id="create-appid-display"></div>
          <div class="flex items-center gap-1.5 mt-2 text-[11px] text-gray-400">
            <i data-lucide="info" class="w-3 h-3"></i>
            默认使用 Deepseek-v4-flash，切换高级模型需提供 AppID（仅需输入一次）
          </div>
        </div>
        <button onclick="createNewAgent()" class="w-full h-10 rounded gradient-btn text-white font-medium text-sm mt-3">
          创建并配置
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  lucide.createIcons();
}

let selectedNewModel = 'deepseek-flash';

function selectNewAgentModel(modelId) {
  selectedNewModel = modelId;
  document.querySelectorAll('.model-select-btn').forEach(btn => {
    btn.classList.remove('border-blue-400', 'bg-blue-50');
    btn.classList.add('border-transparent');
  });
  const btn = document.getElementById(`model-btn-${modelId}`);
  if (btn) {
    btn.classList.remove('border-transparent');
    btn.classList.add('border-blue-400', 'bg-blue-50');
  }
}

function closeCreateAgentModal() {
  const modal = document.getElementById('create-agent-modal');
  if (modal) modal.remove();
}

function updateNameCharCount(input) {
  const count = input.value.length;
  const counter = document.getElementById('name-char-count');
  if (counter) counter.textContent = `${count}/50`;
  // 清除错误状态
  const errorEl = document.getElementById('name-error-msg');
  if (errorEl) { errorEl.textContent = ''; errorEl.classList.add('hidden'); }
  input.classList.remove('border-red-400');
  input.classList.add('border-gray-200');
}

function validateAgentName(name) {
  if (!name) return { valid: false, message: '请输入 Agent 名称' };
  const nameRegex = /^[A-Za-z][A-Za-z0-9_-]*$/;
  if (!nameRegex.test(name)) return { valid: false, message: '名称仅支持英文字母、数字、下划线和连字符，且必须以字母开头' };
  if (name.length < 2) return { valid: false, message: '名称长度不能少于2个字符' };
  // 检查是否已存在
  const exists = state.agents.some(a => a.name.toLowerCase() === name.toLowerCase());
  if (exists) return { valid: false, message: '该名称已存在，请更换一个' };
  return { valid: true };
}

function showNameError(message) {
  const input = document.getElementById('new-agent-name');
  const errorEl = document.getElementById('name-error-msg');
  if (input) { input.classList.remove('border-gray-200'); input.classList.add('border-red-400'); }
  if (errorEl) { errorEl.textContent = message; errorEl.classList.remove('hidden'); }
}

function createNewAgent() {
  const name = document.getElementById('new-agent-name')?.value?.trim();
  const validation = validateAgentName(name);
  if (!validation.valid) {
    showNameError(validation.message);
    return;
  }
  const model = models.find(m => m.id === selectedNewModel);
  const newId = Math.max(...state.agents.map(a => a.id), 0) + 1;
  state.editingAgent = {
    id: newId,
    name: name,
    desc: '描述这个 Agent 的功能...',
    icon: 'bot',
    color: 'icon-gradient-blue',
    status: 'paused',
    tags: [],
    model: model?.name || 'Deepseek-v4-flash',
    prompt: '你是一个专业的AI助手，请用简洁、准确的方式回答用户问题。',
    capabilities: { autoReply: false, knowledge: false, human: false }
  };
  state.agents.push(state.editingAgent);
  state.currentPage = 'config';
  state.currentMenu = 'quick';
  closeCreateAgentModal();
  saveState();
  safeRender();
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const message = input?.value?.trim();
  if (message && state.editingAgent) {
    state.chatHistory.push({ type: 'user', content: message });
    input.value = '';
    safeRender();

    setTimeout(() => {
      const responses = [
        '好的，我来帮您处理这个问题。',
        '明白了，请问还有其他需要帮忙的吗？',
        '收到，我会尽快为您解决。'
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      state.chatHistory.push({ type: 'ai', content: randomResponse });
      saveState();
      safeRender();
    }, 800);
  }
}

function quickTest(message) {
  const input = document.getElementById('chat-input');
  if (input) {
    input.value = message;
    sendMessage();
  }
}

function clearChat() {
  showConfirm('确定要清空对话吗？', () => {
    state.chatHistory = [{ type: 'ai', content: `你好！我是${state.editingAgent?.name || '助手'}，有什么可以帮您的吗？` }];
    saveState();
    safeRender();
  });
}

function saveAndReturn() {
  if (state.editingAgent) {
    const index = state.agents.findIndex(a => a.id === state.editingAgent.id);
    if (index >= 0) {
      state.agents[index] = { ...state.editingAgent };
    } else {
      state.agents.push(state.editingAgent);
    }
    saveState();
    showToast('保存成功！');
  }
}

function publishAgent() {
  if (state.editingAgent) {
    state.editingAgent.status = 'running';
    saveAndReturn();
    showToast('Agent 已发布！');
    setTimeout(() => navigate('home'), 800);
  }
}

function deleteAgent() {
  if (!state.editingAgent) return;
  showConfirm('确定要删除这个 Agent 吗？', () => {
    state.agents = state.agents.filter(a => a.id !== state.editingAgent.id);
    state.editingAgent = null;
    saveState();
    showToast('Agent 已删除');
    navigate('home');
  });
}

function deleteAgentById(agentId) {
  showConfirm('确定要删除这个 Agent 吗？', () => {
    state.agents = state.agents.filter(a => a.id !== agentId);
    if (state.editingAgent && state.editingAgent.id === agentId) {
      state.editingAgent = null;
    }
    saveState();
    showToast('Agent 已删除');
    safeRender();
  });
}

// 显示 Agent 观测弹窗
function showAgentMonitor(agentId) {
  const agent = state.agents.find(a => a.id === agentId);
  if (!agent) return;

  if (document.getElementById('monitor-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'monitor-modal';
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="absolute inset-0 bg-black/30 backdrop-blur-sm" onclick="closeMonitorModal()"></div>
    <div class="glass-card rounded p-6 w-full max-w-2xl relative">
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 ${agent.color} rounded-md flex items-center justify-center">
            <i data-lucide="${agent.icon}" class="w-6 h-6 text-white"></i>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 text-lg">${agent.name}</h3>
            <p class="text-xs text-gray-500">实时监控与统计</p>
          </div>
        </div>
        <button onclick="closeMonitorModal()" class="w-8 h-8 rounded bg-white/50 flex items-center justify-center hover:bg-white/80 transition-colors">
          <i data-lucide="x" class="w-4 h-4 text-gray-500"></i>
        </button>
      </div>
      <div class="grid grid-cols-4 gap-4 mb-6">
        <div class="bg-blue-50 rounded-md p-4 text-center">
          <div class="text-2xl font-bold text-blue-600">1.2K</div>
          <div class="text-xs text-blue-400 mt-1">今日对话</div>
        </div>
        <div class="bg-green-50 rounded-md p-4 text-center">
          <div class="text-2xl font-bold text-green-600">98.5%</div>
          <div class="text-xs text-green-400 mt-1">成功率</div>
        </div>
        <div class="bg-purple-50 rounded-md p-4 text-center">
          <div class="text-2xl font-bold text-purple-600">256ms</div>
          <div class="text-xs text-purple-400 mt-1">平均响应</div>
        </div>
        <div class="bg-orange-50 rounded-md p-4 text-center">
          <div class="text-2xl font-bold text-orange-600">24h</div>
          <div class="text-xs text-orange-400 mt-1">运行时长</div>
        </div>
      </div>
      <div class="bg-gray-50 rounded-md p-4">
        <h4 class="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <i data-lucide="activity" class="w-4 h-4 text-gray-500"></i>
          实时日志
        </h4>
        <div class="space-y-2 text-xs text-gray-600 font-mono max-h-32 overflow-auto">
          <div class="flex gap-2"><span class="text-gray-400">[10:23:45]</span> <span class="text-green-600">INFO</span> Agent 启动成功</div>
          <div class="flex gap-2"><span class="text-gray-400">[10:24:12]</span> <span class="text-blue-600">REQ</span> 收到用户请求 #12984</div>
          <div class="flex gap-2"><span class="text-gray-400">[10:24:13]</span> <span class="text-green-600">INFO</span> 处理完成，响应时间 245ms</div>
          <div class="flex gap-2"><span class="text-gray-400">[10:25:01]</span> <span class="text-blue-600">REQ</span> 收到用户请求 #12985</div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  lucide.createIcons();
}

function closeMonitorModal() {
  const modal = document.getElementById('monitor-modal');
  if (modal) modal.remove();
}

// 自定义确认弹窗（替代原生 confirm）
function showConfirm(message, onConfirm) {
  const existing = document.getElementById('custom-confirm-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'custom-confirm-modal';
  modal.className = 'fixed inset-0 z-[300] flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="absolute inset-0 bg-black/30 backdrop-blur-sm" onclick="closeConfirmModal()"></div>
    <div class="glass-card rounded-xl p-6 w-full max-w-sm relative animate-scale-in">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
          <i data-lucide="alert-circle" class="w-5 h-5 text-orange-500"></i>
        </div>
        <h3 class="font-semibold text-gray-900 text-base">确认操作</h3>
      </div>
      <p class="text-sm text-gray-600 mb-6 pl-[52px]">${message}</p>
      <div class="flex gap-3 justify-end">
        <button onclick="closeConfirmModal()" class="px-5 h-9 rounded-lg bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
          取消
        </button>
        <button id="confirm-modal-ok" class="px-5 h-9 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors shadow-sm">
          确定
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  lucide.createIcons();
  document.getElementById('confirm-modal-ok').onclick = () => {
    closeConfirmModal();
    if (onConfirm) onConfirm();
  };
}

function closeConfirmModal() {
  const modal = document.getElementById('custom-confirm-modal');
  if (modal) modal.remove();
}

function showToast(message) {
  const existing = document.querySelector('.toast-message');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-message fixed top-6 left-1/2 -translate-x-1/2 z-[200]';
  toast.innerHTML = `
    <div class="glass-card px-6 py-3 rounded-md flex items-center gap-3 shadow-xl">
      <i data-lucide="check-circle" class="w-5 h-5 text-green-500"></i>
      <span class="font-medium text-gray-900">${message}</span>
    </div>
  `;
  document.body.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// 菜单配置
const menuConfig = {
  core: [
    { id: 'quick', label: '快捷配置', icon: 'zap' },
    { id: 'model', label: '模型选择', icon: 'cpu' },
    { id: 'prompt', label: '提示词管理', icon: 'file-text' },
    { id: 'skill', label: 'Skill', icon: 'code' },
    { id: 'mcp', label: 'MCP', icon: 'plug' },
    { id: 'knowledge', label: '知识库', icon: 'database' }
  ],
  extend: [
    { id: 'task', label: 'AI定时任务', icon: 'clock' },
    { id: 'multi', label: '多Agent管理', icon: 'users' },
    { id: 'callback', label: '事件回调', icon: 'webhook' },
    { id: 'channel', label: '渠道接入', icon: 'radio' },
    { id: 'component', label: '组件信息', icon: 'box' },
    { id: 'code-index', label: '代码索引', icon: 'git-branch' }
  ],
  observe: [
    { id: 'observability', label: '可观测性', icon: 'activity' },
    { id: 'log', label: '日志', icon: 'file-text', children: [
      { id: 'chat-log', label: '会话日志', icon: 'message-circle' },
      { id: 'op-log', label: '操作日志', icon: 'clock' }
    ]}
  ],
  permission: [
    { id: 'permission', label: '权限管理', icon: 'shield' }
  ]
};

function SidebarBrand() {
  return `
    <div class="h-16 px-3 flex items-center ${sidebarCollapsed ? 'justify-center' : 'gap-2'} border-b border-slate-100 relative">
      <img src="logo.png" alt="1024" class="brand-logo-img shrink-0">
      ${sidebarCollapsed ? '' : `
        <div class="flex items-baseline gap-1 min-w-0 whitespace-nowrap">
          <span class="brand-1024">1024</span>
          <span class="brand-agent-text">Agent</span>
        </div>
        <button onclick="toggleSidebar()" title="收起菜单"
          class="sidebar-brand-toggle ml-auto w-7 h-7 rounded-md flex items-center justify-center transition-colors">
          <i data-lucide="panel-left-close" class="w-4 h-4"></i>
        </button>
      `}
    </div>
  `;
}

function SidebarCollapsedToggle() {
  if (!sidebarCollapsed) return '';
  return `
    <button onclick="toggleSidebar()" title="展开菜单"
      class="sidebar-nav-toggle w-full h-8 rounded-md flex items-center justify-center transition-colors mb-1">
      <i data-lucide="panel-left-open" class="w-4 h-4"></i>
    </button>
  `;
}

// 企业级 SaaS 配置侧边栏
function ConfigSidebar() {
  const renderMenuItem = (item) => {
    const isActive = state.currentMenu === item.id;
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = hasChildren && expandedMenus.has(item.id);

    return `
      <div>
        <button onclick="event.stopPropagation(); ${hasChildren ? `toggleMenuExpand('${item.id}')` : `setMenu('${item.id}', event)`}" data-menu-id="${item.id}"
          class="config-menu-item w-full flex items-center ${sidebarCollapsed ? 'justify-center px-0' : 'gap-2.5 px-3'} py-2 rounded-md text-[13px] transition-colors ${isActive ? 'config-menu-active' : 'text-slate-600 hover:bg-blue-50/60 hover:text-slate-900'}">
          <span class="w-6 h-6 rounded-md flex items-center justify-center ${isActive ? 'text-blue-600' : 'text-slate-500'}">
            <i data-lucide="${item.icon}" class="w-3.5 h-3.5"></i>
          </span>
          ${sidebarCollapsed ? '' : `<span class="flex-1 text-left">${item.label}</span>`}
          ${hasChildren && !sidebarCollapsed ? `<i data-lucide="chevron-down" class="w-3.5 h-3.5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}"></i>` : ''}
        </button>
        ${hasChildren && isExpanded && !sidebarCollapsed ? `
          <div class="config-child-line mt-0.5 space-y-0.5 pl-3 border-l border-gray-200 ml-3">
            ${item.children.map(child => {
              const isChildActive = state.currentMenu === child.id;
              return `
                <button onclick="event.stopPropagation(); setMenu('${child.id}', event);" data-menu-id="${child.id}"
                  class="config-menu-item w-full flex items-center gap-2 px-3 py-2 rounded-md text-[13px] transition-colors ${isChildActive ? 'config-menu-active' : 'text-slate-600 hover:bg-blue-50/60 hover:text-slate-900'}">
                  <span class="w-5 h-5 rounded-md flex items-center justify-center ${isChildActive ? 'text-blue-600' : 'text-slate-500'}">
                    <i data-lucide="${child.icon}" class="w-2.5 h-2.5"></i>
                  </span>
                  <span class="flex-1 text-left">${child.label}</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `;
  };

  const agent = state.editingAgent;

  return `
    <aside class="${sidebarWidthClass()} sidebar-shell b-sidebar h-screen flex flex-col fixed left-0 top-0 z-40">
      ${SidebarBrand()}
      <div class="${sidebarCollapsed ? 'px-2 pt-2' : 'hidden'}">
        ${SidebarCollapsedToggle()}
      </div>
      <div class="${sidebarCollapsed ? 'px-2' : 'px-3'} py-2 border-b border-slate-100">
        <button onclick="navigate('agent-manage')" title="返回 Agent 列表" class="${sidebarCollapsed ? 'w-full justify-center' : ''} text-sm text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <i data-lucide="chevron-left" class="w-4 h-4"></i>
          ${sidebarCollapsed ? '' : '返回 Agent 列表'}
        </button>
      </div>
      <div class="flex-1 overflow-auto py-2 px-2 space-y-2">
        <div>
          ${sidebarCollapsed ? '' : '<div class="config-section-title">核心配置</div>'}
          <div class="space-y-0.5 mt-0.5">
            ${menuConfig.core.map(renderMenuItem).join('')}
          </div>
        </div>

        <div>
          ${sidebarCollapsed ? '' : `<button onclick="toggleSectionExpand('extend')" class="w-full flex items-center justify-between px-3 py-1.5 group">
            <span class="config-section-title !px-0 !py-0">更多配置</span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-gray-400 transition-transform ${expandedSections.has('extend') ? 'rotate-180' : ''}"></i>
          </button>`}
          ${expandedSections.has('extend') && !sidebarCollapsed ? `
          <div class="space-y-0.5 mt-1">
            ${menuConfig.extend.map(renderMenuItem).join('')}
          </div>
          ` : ''}
        </div>

        <div>
          ${sidebarCollapsed ? '' : '<div class="config-section-title">可观测性</div>'}
          <div class="space-y-0.5 mt-0.5">
            ${menuConfig.observe.map(renderMenuItem).join('')}
          </div>
        </div>

        <div>
          ${sidebarCollapsed ? '' : '<div class="config-section-title">权限</div>'}
          <div class="space-y-0.5 mt-0.5">
            ${menuConfig.permission.map(renderMenuItem).join('')}
          </div>
        </div>
      </div>
    </aside>
  `;
}

// 首页左侧导航
function HomeSidebar() {
  const isHome = state.currentPage === 'home';
  const isManage = state.currentPage === 'agent-manage';
  const isMonitor = state.currentPage === 'agent-monitor';

  const navItem = (active, onclick, icon, label) => `
    <button onclick="${onclick}" title="${sidebarCollapsed ? label : ''}"
      class="relative w-full h-10 rounded-md flex items-center ${sidebarCollapsed ? 'justify-center px-0' : 'gap-3 px-3'} text-sm font-medium transition-colors ${active ? 'nav-item-active text-blue-600 bg-blue-50/70' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}">
      <span class="w-5 h-5 flex items-center justify-center shrink-0">
        <i data-lucide="${icon}" class="w-4 h-4"></i>
      </span>
      ${sidebarCollapsed ? '' : `<span class="truncate">${label}</span>`}
    </button>
  `;

  const productLink = (icon, label) => `
    <a href="#" title="${sidebarCollapsed ? label : ''}" class="w-full h-9 rounded-md flex items-center ${sidebarCollapsed ? 'justify-center px-0' : 'gap-3 px-3'} text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors">
      <span class="w-5 h-5 flex items-center justify-center shrink-0"><i data-lucide="${icon}" class="w-4 h-4"></i></span>
      ${sidebarCollapsed ? '' : `
        <span class="flex-1 truncate">${label}</span>
        <i data-lucide="external-link" class="w-3.5 h-3.5 text-slate-300 shrink-0"></i>
      `}
    </a>
  `;

  return `
    <aside class="${sidebarWidthClass()} sidebar-shell b-sidebar h-screen flex flex-col fixed left-0 top-0 z-40 overflow-hidden transition-all duration-200">
      ${SidebarBrand()}

      <nav class="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        ${SidebarCollapsedToggle()}
        ${navItem(isHome, "navigate('home')", 'home', '首页')}
        ${navItem(isManage, "navigate('agent-manage')", 'bot', 'Agent 管理')}
        ${navItem(isMonitor, "navigate('agent-monitor')", 'activity', 'Agent 观测')}
      </nav>

      <div class="px-2 py-3 border-t border-slate-100 space-y-1">
        ${sidebarCollapsed ? '' : '<div class="px-3 pb-1 text-[11px] font-semibold text-slate-400">更多AI产品</div>'}
        ${productLink('sparkles', 'Skills 广场')}
        ${productLink('plug', 'MCP 平台')}
        ${productLink('box', 'Sandbox')}
        ${productLink('database', 'Milvus')}
        ${productLink('brain', 'AI Base')}
        ${productLink('cloud', 'OpenViking 云记忆')}
        ${productLink('factory', '应用工厂')}
      </div>
    </aside>
  `;
}

// Agent 管理页面
function AgentManagePage() {
  const filteredAgents = getFilteredAgents();
  const totalPages = Math.max(1, Math.ceil(filteredAgents.length / agentManageState.pageSize));
  // Clamp current page
  if (agentManageState.currentPage > totalPages) agentManageState.currentPage = totalPages;
  const startIdx = (agentManageState.currentPage - 1) * agentManageState.pageSize;
  const pagedAgents = filteredAgents.slice(startIdx, startIdx + agentManageState.pageSize);

  const renderTagFilter = () => {
    return agentTypeTags.map(tag => {
      const isActive = agentManageState.selectedTag === tag.id;
      return `
        <button onclick="setAgentTagFilter('${tag.id}')"
          class="px-3 py-1 rounded text-xs font-medium border transition-all ${
            isActive ? tag.color + ' border-current border-opacity-30' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }">
          ${tag.label}
        </button>
      `;
    }).join('');
  };

  return `
    <div class="min-h-screen">
      ${TopHeader()}
      ${HomeSidebar()}

      <div class="${sidebarContentClass()} pt-24 px-8 py-6 flex flex-col min-h-screen transition-all duration-200">
        <div class="w-full flex-1">
        <!-- 搜索和筛选 -->
        <div class="mb-5">
          <div class="flex items-center gap-3 mb-3">
            <div class="relative w-64">
              <i data-lucide="search" class="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
              <input type="text" id="agent-search" placeholder="搜索 Agent 名称或描述"
                value="${agentManageState.searchQuery}"
                oninput="setAgentSearch(this.value)"
                class="w-full h-8 pl-9 pr-3 rounded border border-gray-200 bg-white focus:border-blue-400 outline-none text-xs transition-all focus:ring-2 focus:ring-blue-50">
            </div>
            <div class="flex-1"></div>
            <button onclick="showCreateAgentModal()" class="gradient-btn text-white px-4 py-2 rounded flex items-center gap-1.5 font-medium text-sm transition-all">
              <i data-lucide="plus" class="w-4 h-4"></i>
              创建 Agent
            </button>
            <div class="h-9 p-1 rounded-md bg-white border border-slate-200 flex items-center gap-1">
              <button onclick="setAgentViewMode('card')" title="卡片视图"
                class="w-7 h-7 rounded flex items-center justify-center transition-colors ${agentManageState.viewMode === 'card' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}">
                <i data-lucide="layout-grid" class="w-4 h-4"></i>
              </button>
              <button onclick="setAgentViewMode('list')" title="列表视图"
                class="w-7 h-7 rounded flex items-center justify-center transition-colors ${agentManageState.viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}">
                <i data-lucide="list" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            ${renderTagFilter()}
          </div>
        </div>

        <!-- Agent 列表 -->
        ${agentManageState.viewMode === 'list' ? renderAgentList(pagedAgents) : `
        <div class="grid grid-cols-3 gap-4">
          ${pagedAgents.length > 0 ? pagedAgents.map((agent, i) => renderAgentCard(agent, i)).join('') : `
            <div class="col-span-3 text-center py-16">
              <div class="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
                <i data-lucide="search-x" class="w-10 h-10 text-blue-300"></i>
              </div>
              <p class="text-gray-500">没有找到匹配的 Agent</p>
            </div>
          `}
        </div>
        `}

        </div>
        <!-- 页码 -->
        <div class="flex items-center justify-center gap-2 py-6 w-full mt-auto">
          <button onclick="setAgentPage(${agentManageState.currentPage - 1})" ${agentManageState.currentPage <= 1 ? 'disabled' : ''}
            class="w-8 h-8 rounded border border-blue-100 flex items-center justify-center transition-colors ${agentManageState.currentPage <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-blue-400 hover:bg-blue-50 hover:border-blue-200'}">
            <i data-lucide="chevron-left" class="w-4 h-4"></i>
          </button>
          ${renderPaginationButtons(agentManageState.currentPage, totalPages)}
          <button onclick="setAgentPage(${agentManageState.currentPage + 1})" ${agentManageState.currentPage >= totalPages ? 'disabled' : ''}
            class="w-8 h-8 rounded border border-blue-100 flex items-center justify-center transition-colors ${agentManageState.currentPage >= totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-blue-400 hover:bg-blue-50 hover:border-blue-200'}">
            <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </button>
          <span class="text-xs text-gray-400 ml-4">共 ${filteredAgents.length} 条 · 第 ${agentManageState.currentPage}/${totalPages} 页</span>
          ${totalPages > 1 ? `
          <div class="flex items-center gap-1.5 ml-3">
            <span class="text-xs text-gray-500">跳至</span>
            <input type="number" id="page-jump-input" min="1" max="${totalPages}" value="${agentManageState.currentPage}"
              onkeydown="if(event.key==='Enter') jumpToAgentPage()"
              class="w-12 h-7 px-2 rounded border border-gray-200 bg-white/60 text-xs text-center outline-none focus:border-blue-400 transition-colors">
            <span class="text-xs text-gray-500">页</span>
            <button onclick="jumpToAgentPage()" class="h-7 px-2.5 rounded bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition-colors">确定</button>
          </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

// Agent 观测页面
// 占位卡片组件
function PlaceholderCard(title, subtitle = '功能开发中') {
  return `
    <div class="glass-card rounded-lg p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
      <div class="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
        <i data-lucide="bot" class="w-8 h-8 text-blue-400"></i>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">${title}</h3>
      <p class="text-sm text-gray-400">${subtitle}</p>
    </div>
  `;
}

function AgentMonitorPage() {
  return `
    <div class="min-h-screen">
      ${TopHeader()}
      ${HomeSidebar()}

      <div class="${sidebarContentClass()} pt-24 px-8 py-6 transition-all duration-200">
        ${PlaceholderCard('Agent 观测', '功能开发中')}
      </div>
    </div>
  `;
}

// 设置 Agent 管理筛选
function setAgentTagFilter(tagId) {
  agentManageState.selectedTag = tagId;
  agentManageState.currentPage = 1;
  safeRender();
}

function setAgentSearch(query) {
  agentManageState.searchQuery = query;
  agentManageState.currentPage = 1;
  safeRender();
}

function navigateToAgentConfig(agentId) {
  recordAgentView(agentId);
  state.currentMenu = 'quick';
  navigate('config', agentId);
}

function navigateToAgentObserve(agentId) {
  recordAgentView(agentId);
  state.currentMenu = 'observability';
  navigate('config', agentId);
}

// iOS 磨玻璃风格首页
function HomePage() {
  const recentAgents = getRecentAgents();

  return `
    <div class="min-h-screen">
      ${TopHeader()}
      ${HomeSidebar()}

      ${state.agents.length === 0 ? `
      <div class="${sidebarContentClass()} pt-24 flex items-center justify-center transition-all duration-200" style="min-height: calc(100vh - 56px);">
        <div class="text-center animate-fade-in">
          <div class="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
            <i data-lucide="bot" class="w-8 h-8 text-blue-400"></i>
          </div>
          <h1 class="text-2xl font-bold mb-2 text-slate-900 tracking-tight">
            业务智能化，从 <span class="shimmer-text">1024 Agent</span> 开始
          </h1>
          <p class="text-sm text-slate-500 max-w-md mx-auto mb-5 leading-relaxed">
            创建、配置和管理您的 AI Agent，让智能助手为您的业务赋能
          </p>
          <div class="flex items-center justify-center gap-2">
            <button onclick="showCreateAgentModal()" class="gradient-btn text-white px-5 py-2.5 rounded flex items-center gap-1.5 font-medium text-sm transition-all">
              <i data-lucide="plus" class="w-4 h-4"></i>
              创建 Agent
            </button>
            <button class="glass-button px-5 py-2.5 rounded flex items-center gap-1.5 font-medium text-sm text-gray-600 transition-all">
              <i data-lucide="book-open" class="w-4 h-4 text-gray-400"></i>
              使用指南
            </button>
          </div>
        </div>
      </div>
      ` : `
      <div class="${sidebarContentClass()} pt-24 px-8 py-7 transition-all duration-200">
       <div class="w-full space-y-7">
        <div class="home-hero-open animate-fade-in">
          <div class="flex items-center justify-between gap-8">
            <div class="min-w-0">
              <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                业务智能化，从 <span class="shimmer-text">1024 Agent</span> 开始
              </h1>
              <p class="text-base text-slate-500 mt-3 leading-relaxed">
                创建、配置和管理您的 AI Agent，让智能助手为您的业务赋能
              </p>
            </div>
            <div class="flex items-center gap-3 flex-shrink-0">
              <button onclick="showCreateAgentModal()" class="gradient-btn text-white px-5 py-2.5 rounded-md flex items-center gap-2 font-semibold text-sm transition-all">
                <i data-lucide="sparkles" class="w-4 h-4"></i>
                创建 Agent
              </button>
              <button class="glass-button px-5 py-2.5 rounded-md flex items-center gap-2 font-semibold text-sm text-slate-700 transition-all">
                <i data-lucide="book-open" class="w-4 h-4 text-slate-500"></i>
                使用指南
              </button>
            </div>
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-baseline gap-3">
              <h2 class="text-lg font-bold text-slate-900">Agent 观测</h2>
              <p class="text-sm text-slate-400">近 24 小时运行指标</p>
            </div>
            <button onclick="navigate('agent-monitor')" class="text-sm text-blue-600 font-medium hover:opacity-80 flex items-center gap-1">
              查看全部
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="grid grid-cols-4 gap-4">
            <div class="glass-card stat-card rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs text-gray-500">今日调用量</span>
                <span class="text-[10px] text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded">+12%</span>
              </div>
              <div class="text-2xl font-bold text-gray-900">12,345</div>
              <div class="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                <i data-lucide="activity" class="w-3 h-3 text-blue-400"></i>
                较昨日 +1,332 次
              </div>
            </div>

            <div class="glass-card stat-card rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs text-gray-500">平均延迟</span>
                <span class="text-[10px] text-orange-500 font-medium bg-orange-50 px-1.5 py-0.5 rounded">+0.2s</span>
              </div>
              <div class="text-2xl font-bold text-gray-900">2.1s</div>
              <div class="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                <i data-lucide="timer" class="w-3 h-3 text-blue-400"></i>
                P95: 5.3s · P99: 9.1s
              </div>
            </div>

            <div class="glass-card stat-card rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs text-gray-500">成功率</span>
                <span class="text-[10px] text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded">+0.3%</span>
              </div>
              <div class="text-2xl font-bold text-gray-900">98.7%</div>
              <div class="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                <i data-lucide="check-circle" class="w-3 h-3 text-green-400"></i>
                成功 12,184 / 总计 12,345
              </div>
            </div>

            <div class="glass-card stat-card rounded-lg p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs text-gray-500">Token 消耗</span>
                <span class="text-[10px] text-blue-600 font-medium bg-blue-50 px-1.5 py-0.5 rounded">+8%</span>
              </div>
              <div class="text-2xl font-bold text-gray-900">1.2M</div>
              <div class="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                <i data-lucide="coins" class="w-3 h-3 text-blue-400"></i>
                ¥360 · 均价 ¥0.0003/token
              </div>
            </div>
          </div>
        </div>

        ${recentAgents.length > 0 ? `
        <div>
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-baseline gap-3">
              <h2 class="text-lg font-bold text-slate-900">最近查看</h2>
              <p class="text-sm text-slate-400">按最近访问排序</p>
            </div>
            <button onclick="navigate('agent-manage')" class="text-sm text-blue-600 font-medium hover:opacity-80 flex items-center gap-1">
              查看全部
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="grid grid-cols-3 gap-4">
            ${recentAgents.map((agent, i) => renderAgentCard(agent, i)).join('')}
          </div>
        </div>
        ` : ''}

       </div>
      </div>
      `}
    </div>
  `;
}

// iOS 磨玻璃风格快捷配置页
function QuickConfigPage() {
  const agent = state.editingAgent;
  if (!agent) {
    navigate('home');
    return '';
  }

  const isNew = !state.agents.find(a => a.id === agent.id);
  const enabledSkills = state.skills.filter(s => s.enabled).length;
  const tokenCount = Math.ceil((agent.prompt || '').length / 2);

  const menuLabels = {
    'quick': '快捷配置',
    'model': '模型选择',
    'prompt': '提示词管理',
    'skill': 'Skill',
    'mcp': 'MCP',
    'knowledge': '知识库',
    'task': 'AI定时任务',
    'multi': '多Agent管理',
    'callback': '事件回调',
    'channel': '渠道接入',
    'observability': '可观测性',
    'log': '日志',
    'chat-log': '会话日志',
    'op-log': '操作日志',
    'component': '组件信息',
    'code-index': '代码索引',
    'permission': '权限管理'
  };

  const currentMenuLabel = menuLabels[state.currentMenu] || '配置';
  const currentMenuSubtitle = state.currentMenu === 'quick'
    ? '核心配置入口，支持模型、提示词与 Skill 快速调整'
    : '配置与管理当前 Agent';

  // 根据当前菜单返回对应内容
  const renderContent = () => {
    if (state.currentMenu === 'quick') {
      return renderQuickConfig(agent, isNew, enabledSkills, tokenCount);
    }
    return PlaceholderCard(currentMenuLabel, '功能开发中');
  };

  return `
    <div class="flex min-h-screen">
      ${TopHeader()}
      ${ConfigSidebar()}
      <div class="flex-1 ${sidebarContentClass()} flex flex-col pt-14 transition-all duration-200">
        <div class="flex-1 overflow-auto px-8 py-7" id="config-content" style="${isPromptExpanded ? 'overflow: hidden;' : ''}">
          <div class="flex items-baseline gap-3 mb-5">
            <h1 class="text-xl font-bold text-slate-900">${currentMenuLabel}</h1>
            <span class="text-sm text-slate-400">${currentMenuSubtitle}</span>
          </div>
          ${renderContent()}
        </div>
      </div>
    </div>
  `;
}

// 快捷配置页面内容
function renderQuickConfig(agent, isNew, enabledSkills, tokenCount) {
  return `
    <div class="w-full space-y-3" id="config-cards">
      <!-- 提示条 -->
      <div class="glass-card rounded-md px-4 py-2.5 flex items-center gap-2.5 border-l-4 border-l-blue-400">
        <i data-lucide="info" class="w-4 h-4 text-blue-500 flex-shrink-0"></i>
        <p class="text-xs text-gray-600 flex-1">
          这里可以快速完成核心配置，左侧菜单可进入各模块的详细设置
        </p>
        <button class="w-6 h-6 rounded hover:bg-white/50 flex items-center justify-center transition-colors">
          <i data-lucide="x" class="w-3.5 h-3.5 text-gray-400"></i>
        </button>
      </div>

      <!-- 模型选择 -->
      <div class="glass-card rounded-lg" style="overflow: visible; position: relative; z-index: 10;">
        <div class="px-4 py-2.5 b-divider-bottom border-b border-blue-100 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i data-lucide="cpu" class="w-4 h-4 text-blue-400"></i>
            <span class="font-medium text-gray-900 text-sm">模型选择</span>
            <span class="text-xs text-gray-400 ml-1">选择适合您需求的AI模型</span>
          </div>
        </div>
        <div class="p-4">
          <div class="flex items-center gap-3">
            <div style="width: 400px;">
              ${renderCustomDropdown('config-model-dropdown', agent.model, 36)}
            </div>
            ${(() => {
              const currentModel = models.find(m => m.name === agent.model);
              if (currentModel && currentModel.needAppId && sharedAppId) {
                return `<div class="flex items-center gap-2 text-sm text-gray-600 shrink-0">
                  <span class="text-xs text-gray-400">AppID：</span>
                  <span class="font-mono text-xs text-gray-600">${maskAppId(sharedAppId)}</span>
                  <button onclick="editConfigAppId()" class="text-blue-500 hover:text-blue-700 text-xs font-medium flex items-center gap-0.5 px-1.5 py-0.5 rounded hover:bg-blue-50 transition-colors">
                    <i data-lucide="edit-2" class="w-3 h-3"></i> 修改
                  </button>
                </div>`;
              }
              return '';
            })()}
          </div>
          <div class="flex items-center gap-1.5 mt-2 text-[11px] text-gray-400">
            <i data-lucide="info" class="w-3 h-3"></i>
            可下拉选择其他模型，高级模型共享同一个 AppID（仅需输入一次）
          </div>
        </div>
      </div>

      <!-- 系统提示词 -->
      <div class="glass-card overflow-hidden" id="prompt-card" style="${isPromptExpanded ? 'position: fixed; top: 97px; left: 225px; right: 0; bottom: 0; z-index: 100; border-radius: 12px; display: flex; flex-direction: column; box-shadow: 0 4px 24px rgba(0,0,0,0.1);' : 'border-radius: 12px;'}">
        <div class="px-4 py-2.5 b-divider-bottom border-b border-blue-100 flex items-center justify-between" style="flex-shrink: 0;">
          <div class="flex items-center gap-2">
            <i data-lucide="file-text" class="w-4 h-4 text-blue-400"></i>
            <span class="font-medium text-gray-900 text-sm">系统提示词</span>
            <span class="text-xs text-gray-400 ml-1">定义Agent的角色和行为</span>
          </div>
          <div class="flex items-center gap-2">
            ${!promptEditing ? `
            <button onclick="enterPromptEdit()" class="text-xs text-blue-500 hover:text-blue-700 font-medium flex items-center gap-1 px-2 py-1 rounded-md hover:bg-blue-50 transition-colors">
              <i data-lucide="edit-2" class="w-3 h-3"></i>
              编辑
            </button>
            ` : ''}
            <button onclick="togglePromptExpand()" id="expand-prompt-btn" class="w-7 h-7 rounded-md hover:bg-blue-50 flex items-center justify-center transition-colors" title="${isPromptExpanded ? '收起' : '展开'}">
              <i data-lucide="${isPromptExpanded ? 'minimize-2' : 'maximize-2'}" class="w-3.5 h-3.5 text-blue-400"></i>
            </button>
            <button onclick="setMenu('prompt')" class="text-xs text-blue-500 hover:text-blue-700 font-medium flex items-center gap-1 px-2 py-1 rounded-md hover:bg-blue-50 transition-colors">
              详细设置
              <i data-lucide="arrow-right" class="w-3 h-3"></i>
            </button>
          </div>
        </div>
        ${!promptEditing ? `
        <!-- 预览模式：纯 Markdown 渲染 -->
        <div class="p-4" style="${isPromptExpanded ? 'flex: 1; overflow: auto;' : 'height: 200px; overflow: auto;'}">
          <div class="md-preview">
            ${renderMarkdownPreview(agent.prompt || '')}
          </div>
        </div>
        ` : `
        <!-- 编辑模式 -->
        <div id="prompt-content-area" style="${isPromptExpanded ? 'flex: 1; display: flex; flex-direction: column; min-height: 0; padding: 8px;' : 'padding: 12px;'}">
          <!-- Markdown 工具栏 -->
          <div class="flex items-center gap-0.5 pb-2 b-divider-bottom border-b border-blue-100 mb-2" style="flex-shrink: 0;">
            <div class="flex items-center gap-0.5">
              <button onclick="mdInsert('heading')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="标题">
                <i data-lucide="heading" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('bold')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="加粗">
                <i data-lucide="bold" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('italic')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="斜体">
                <i data-lucide="italic" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('code')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="行内代码">
                <i data-lucide="code" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('codeblock')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="代码块">
                <i data-lucide="file-code" class="w-3.5 h-3.5"></i>
              </button>
              <div class="w-px h-4 bg-gray-200 mx-1"></div>
              <button onclick="mdInsert('ul')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="无序列表">
                <i data-lucide="list" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('ol')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="有序列表">
                <i data-lucide="list-ordered" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('quote')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="引用">
                <i data-lucide="quote" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('link')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="链接">
                <i data-lucide="link" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('table')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="表格">
                <i data-lucide="table" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="mdInsert('hr')" class="md-toolbar-btn w-7 h-7 rounded flex items-center justify-center text-gray-500" title="分隔线">
                <i data-lucide="minus" class="w-3.5 h-3.5"></i>
              </button>
            </div>
            <div class="ml-auto flex items-center gap-1 bg-gray-100 rounded p-0.5">
              <button onclick="setPromptMode('write')" class="md-toolbar-btn px-2.5 py-1 rounded text-xs font-medium ${promptDisplayMode === 'write' ? 'active bg-white shadow-sm' : 'text-gray-500'}">
                编辑
              </button>
              <button onclick="setPromptMode('preview')" class="md-toolbar-btn px-2.5 py-1 rounded text-xs font-medium ${promptDisplayMode === 'preview' ? 'active bg-white shadow-sm' : 'text-gray-500'}">
                预览
              </button>
              <button onclick="setPromptMode('split')" class="md-toolbar-btn px-2.5 py-1 rounded text-xs font-medium ${promptDisplayMode === 'split' ? 'active bg-white shadow-sm' : 'text-gray-500'}">
                分屏
              </button>
            </div>
          </div>
          <!-- 编辑/预览区域 -->
          <div class="flex gap-2" style="${isPromptExpanded ? 'flex: 1; min-height: 0;' : 'height: 240px;'}">
            ${promptDisplayMode !== 'preview' ? `
              <textarea id="prompt-textarea"
              class="w-full p-3 rounded border border-gray-200 bg-white focus:border-blue-400 outline-none resize-none text-sm leading-relaxed transition-all font-mono focus:ring-2 focus:ring-blue-50"
              style="${promptDisplayMode === 'split' ? 'width:50%;' : 'width:100%;'} height: 100%;"
              placeholder="支持 Markdown 格式编写系统提示词..."
              oninput="updatePrompt(this.value)">${agent.prompt || ''}</textarea>
            ` : ''}
            ${promptDisplayMode !== 'write' ? `
            <div id="prompt-preview"
              class="md-preview p-3 rounded border border-gray-100 bg-gray-50 overflow-auto"
              style="${promptDisplayMode === 'split' ? 'width:50%;' : 'width:100%;'} height: 100%;">
              ${renderMarkdownPreview(agent.prompt || '')}
            </div>
            ` : ''}
          </div>
          <div class="flex items-center justify-between mt-2" style="flex-shrink: 0;">
            <span class="text-xs text-gray-400 flex items-center gap-1">
              <i data-lucide="file-code" class="w-3.5 h-3.5"></i>
              约 <span class="font-medium text-gray-500">${tokenCount}</span> tokens
            </span>
            <div class="flex gap-2">
              <button onclick="clearPrompt()" class="px-3 py-1.5 rounded text-blue-500 hover:bg-blue-50 text-xs font-medium transition-colors flex items-center gap-1">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                清空
              </button>
              <button onclick="savePrompt()" class="px-3 py-1.5 rounded gradient-btn text-white text-xs font-medium flex items-center gap-1 hover:opacity-90 transition-all">
                <i data-lucide="save" class="w-3.5 h-3.5"></i>
                保存
              </button>
            </div>
          </div>
        </div>
        `}
      </div>

      <!-- Skill 配置 -->
      <div class="glass-card rounded-lg overflow-hidden">
        <div class="px-4 py-2.5 b-divider-bottom border-b border-blue-100 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-md bg-blue-50 flex items-center justify-center">
              <i data-lucide="code" class="w-3.5 h-3.5 text-blue-500"></i>
            </div>
            <div>
              <span class="font-medium text-gray-900 text-sm">Skill</span>
              <span class="text-[11px] text-gray-400 ml-2">已启用 ${enabledSkills}/${state.skills.length}</span>
            </div>
          </div>
          <button onclick="setMenu('skill')" class="text-xs text-blue-500 hover:text-blue-700 font-medium flex items-center gap-1 px-2 py-1 rounded-md hover:bg-blue-50 transition-colors">
            详细设置
            <i data-lucide="arrow-right" class="w-3 h-3"></i>
          </button>
        </div>
        <div class="p-3 space-y-2.5">
          <!-- 搜索框和操作按钮 -->
          <div class="flex items-center gap-2">
            <div class="relative" style="width: 240px;">
              <i data-lucide="search" class="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2"></i>
              <input type="text" placeholder="搜索 Skill..." class="w-full h-8 pl-8 pr-3 rounded border border-gray-200 bg-white focus:border-blue-400 outline-none text-xs transition-all focus:ring-2 focus:ring-blue-50" />
            </div>
            <div class="flex-1"></div>
            <button class="h-8 px-3 rounded-md gradient-btn text-white text-xs font-medium hover:opacity-90 transition-all flex items-center gap-1 whitespace-nowrap">
              <i data-lucide="download" class="w-3 h-3"></i>
              从 Skill 广场导入
            </button>
            <button class="h-8 px-3 rounded-md bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition-colors flex items-center gap-1 whitespace-nowrap">
              <i data-lucide="upload" class="w-3 h-3"></i>
              上传 Skill
            </button>
          </div>
          <!-- Skill 列表 -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
            ${state.skills.map(skill => `
              <div class="flex items-center gap-2.5 p-3 rounded ${skill.enabled ? 'bg-gray-50' : 'bg-white/60'} border border-gray-100 transition-all cursor-pointer hover:border-gray-200" onclick="toggleSkill(${skill.id})">
                <div class="w-8 h-8 rounded-md bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <i data-lucide="${skill.icon}" class="w-4 h-4 text-blue-500"></i>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span class="text-sm font-medium text-gray-800">${skill.name}</span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 font-medium">预装</span>
                  </div>
                  <div class="text-xs text-gray-400 mt-0.5 truncate">${skill.desc}</div>
                </div>
                <div class="relative w-9 h-5 rounded-full ${skill.enabled ? 'bg-blue-500' : 'bg-gray-300'} transition-colors flex-shrink-0" style="padding: 2px;">
                  <div class="absolute top-[2px] w-4 h-4 rounded-full bg-white shadow transition-all ${skill.enabled ? 'right-[2px]' : 'left-[2px]'}"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function render() {
  const app = document.getElementById('app');
  if (!app) {
    console.error('App element not found');
    return;
  }

  try {
    if (state.currentPage === 'home') {
      app.innerHTML = HomePage();
    } else if (state.currentPage === 'agent-manage') {
      app.innerHTML = AgentManagePage();
    } else if (state.currentPage === 'agent-monitor') {
      app.innerHTML = AgentMonitorPage();
    } else if (state.currentPage === 'config') {
      app.innerHTML = QuickConfigPage();
    }

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // 恢复滚动位置
    restoreScrollPosition();

    const chatContainer = document.getElementById('chat-container');
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  } catch (e) {
    console.error('Render error:', e);
    app.innerHTML = '<div style="padding: 20px; color: red;">Error: ' + e.message + '</div>';
  }
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', render);

setInterval(saveState, 60000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveState();
});
