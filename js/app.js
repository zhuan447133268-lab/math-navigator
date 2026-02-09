// 全局变量
let currentGrade = 0; // 0表示全部
let searchKeyword = '';

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
    renderPopularSection();
    renderGradeSections();
    setupSearch();
});

// 更新统计信息
function updateStats() {
    const total = mathResources.length;
    const learned = Storage.getLearnedResources().length;
    const clicks = Storage.getTotalClicks();

    document.getElementById('totalCount').textContent = total;
    document.getElementById('learnedCount').textContent = learned;
    document.getElementById('totalClicks').textContent = clicks;
}

// 年级筛选
function filterGrade(grade) {
    currentGrade = grade;
    
    // 更新按钮状态
    document.querySelectorAll('.grade-btn').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.grade) === grade) {
            btn.classList.add('active');
        }
    });

    // 重新渲染
    renderPopularSection();
    renderGradeSections();
    updateStats();
}

// 搜索功能
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function(e) {
        searchKeyword = e.target.value.trim().toLowerCase();
        
        // 重新渲染
        renderPopularSection();
        renderGradeSections();
        updateStats();
    });
}

// 获取筛选后的资源
function getFilteredResources() {
    let filtered = mathResources;

    // 年级筛选
    if (currentGrade !== 0) {
        filtered = filtered.filter(r => r.grade === currentGrade);
    }

    // 搜索筛选
    if (searchKeyword) {
        filtered = filtered.filter(r => {
            return r.title.toLowerCase().includes(searchKeyword) ||
                   r.description.toLowerCase().includes(searchKeyword) ||
                   r.keywords.some(k => k.toLowerCase().includes(searchKeyword));
        });
    }

    return filtered;
}

// 渲染热门推荐
function renderPopularSection() {
    const section = document.getElementById('popularSection');
    const container = document.getElementById('popularCards');
    const filtered = getFilteredResources();

    // 如果搜索或筛选，不显示热门推荐
    if (currentGrade !== 0 || searchKeyword) {
        section.style.display = 'none';
        return;
    }

    // 按访问次数排序，取前4个
    const visits = Storage.getVisits();
    const sorted = [...filtered].sort((a, b) => {
        const visitsA = (visits[a.id] && visits[a.id].clickCount) || 0;
        const visitsB = (visits[b.id] && visits[b.id].clickCount) || 0;
        return visitsB - visitsA;
    });

    // 如果没有访问记录，取前4个作为推荐
    const popular = sorted.slice(0, 4);
    
    if (popular.length === 0) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';
    container.innerHTML = popular.map(r => createCardHTML(r, true)).join('');
}

// 渲染各年级章节
function renderGradeSections() {
    const container = document.getElementById('gradeSections');
    const emptyState = document.getElementById('emptyState');
    const filtered = getFilteredResources();

    if (filtered.length === 0) {
        container.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    // 按年级分组
    const groups = {};
    filtered.forEach(r => {
        if (!groups[r.grade]) {
            groups[r.grade] = [];
        }
        groups[r.grade].push(r);
    });

    // 生成HTML
    const grades = Object.keys(groups).map(Number).sort((a, b) => a - b);
    
    container.innerHTML = grades.map(grade => {
        const resources = groups[grade];
        return `
            <section class="grade-section mb-10">
                <h2 class="grade-title">
                    <span>${getGradeEmoji(grade)} ${gradeNames[grade]}</span>
                    <span class="badge">${resources.length}个知识点</span>
                </h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    ${resources.map(r => createCardHTML(r)).join('')}
                </div>
            </section>
        `;
    }).join('');
}

// 创建卡片HTML
function createCardHTML(resource, isPopular = false) {
    const visits = Storage.getResourceVisits(resource.id);
    const isNew = !visits || visits.clickCount === 0;
    const lastVisitText = visits && visits.lastVisit ? 
        Storage.formatDate(visits.lastVisit) : '';

    return `
        <div class="card" onclick="handleCardClick('${resource.id}')">
            ${isNew && !isPopular ? '<span class="new-badge">✨ 新</span>' : ''}
            <span class="card-icon">${resource.icon}</span>
            <h3 class="card-title">${resource.title}</h3>
            <p class="card-desc">${resource.description}</p>
            <div class="card-tags">
                <span class="tag category">${resource.categoryName || getCategoryName(resource.category)}</span>
                <span class="tag difficulty">${resource.difficultyName || getDifficultyName(resource.difficulty)}</span>
                <span class="tag time">⏱️ ${resource.estimatedTime}</span>
            </div>
            <div class="learning-record">
                ${visits && visits.clickCount > 0 ? 
                    `🎯 已学 <span class="count">${visits.clickCount}</span> 次 | 🕐 上次：<span class="time">${lastVisitText}</span>` : 
                    '🎯 新知识点'}
            </div>
        </div>
    `;
}

// 处理卡片点击
function handleCardClick(resourceId) {
    const resource = mathResources.find(r => r.id === resourceId);
    if (!resource) return;

    // 记录访问
    Storage.recordVisit(resourceId);
    
    // 更新统计
    updateStats();

    // 打开链接
    if (resource.url && resource.url !== '#') {
        window.open(resource.url, '_blank');
    } else {
        alert('🚧 该知识点正在开发中，敬请期待！');
    }
}

// 获取年级emoji
function getGradeEmoji(grade) {
    const emojis = {
        1: '🎒',
        2: '📚',
        3: '✏️',
        4: '📐',
        5: '🔬',
        6: '🎯'
    };
    return emojis[grade] || '📖';
}

// 获取分类名称
function getCategoryName(category) {
    return categoryNames[category] || category;
}

// 获取难度名称
function getDifficultyName(difficulty) {
    return difficultyNames[difficulty] || '未知';
}

// 搜索快捷功能
function searchByKeyword(keyword) {
    document.getElementById('searchInput').value = keyword;
    searchKeyword = keyword.toLowerCase();
    currentGrade = 0;
    
    document.querySelectorAll('.grade-btn').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.grade) === 0) {
            btn.classList.add('active');
        }
    });

    renderPopularSection();
    renderGradeSections();
    updateStats();
}

// 导出函数供全局使用
window.filterGrade = filterGrade;
window.handleCardClick = handleCardClick;
window.searchByKeyword = searchByKeyword;
