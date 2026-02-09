// 本地存储管理
const Storage = {
    // 存储键名
    KEYS: {
        VISIT_RECORDS: 'math_navigator_visits',
        LAST_UPDATE: 'math_navigator_update'
    },

    // 获取访问记录
    getVisits() {
        const data = localStorage.getItem(this.KEYS.VISIT_RECORDS);
        return data ? JSON.parse(data) : {};
    },

    // 保存访问记录
    saveVisits(visits) {
        localStorage.setItem(this.KEYS.VISIT_RECORDS, JSON.stringify(visits));
    },

    // 记录一次访问
    recordVisit(resourceId) {
        const visits = this.getVisits();
        const now = new Date().toISOString();
        const today = new Date().toLocaleDateString('zh-CN');

        if (!visits[resourceId]) {
            visits[resourceId] = {
                clickCount: 0,
                firstVisit: today,
                lastVisit: today,
                visits: []
            };
        }

        visits[resourceId].clickCount++;
        visits[resourceId].lastVisit = today;
        visits[resourceId].visits.push(now);

        this.saveVisits(visits);
        return visits[resourceId];
    },

    // 获取特定资源的访问记录
    getResourceVisits(resourceId) {
        const visits = this.getVisits();
        return visits[resourceId] || null;
    },

    // 获取所有已学习的知识点
    getLearnedResources() {
        const visits = this.getVisits();
        const learned = [];
        for (const id in visits) {
            if (visits[id].clickCount > 0) {
                learned.push(id);
            }
        }
        return learned;
    },

    // 获取累计点击次数
    getTotalClicks() {
        const visits = this.getVisits();
        let total = 0;
        for (const id in visits) {
            total += visits[id].clickCount || 0;
        }
        return total;
    },

    // 清除所有记录
    clearAll() {
        localStorage.removeItem(this.KEYS.VISIT_RECORDS);
    },

    // 格式化时间显示
    formatTime(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) {
            const hours = Math.floor(diff / (1000 * 60 * 60));
            if (hours === 0) {
                const minutes = Math.floor(diff / (1000 * 60));
                return minutes < 1 ? '刚刚' : `${minutes}分钟前`;
            }
            return `${hours}小时前`;
        } else if (days === 1) {
            return '昨天';
        } else if (days < 7) {
            return `${days}天前`;
        } else if (days < 30) {
            const weeks = Math.floor(days / 7);
            return `${weeks}周前`;
        } else {
            const months = Math.floor(days / 30);
            return `${months}个月前`;
        }
    },

    // 格式化日期显示（上次学习时间）
    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return '今天';
        } else if (date.toDateString() === yesterday.toDateString()) {
            return '昨天';
        } else {
            return `${date.getMonth() + 1}月${date.getDate()}日`;
        }
    }
};
