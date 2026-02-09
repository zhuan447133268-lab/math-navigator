# 🌈 小学数学乐园 - 知识点导航

一个活泼可爱的小学数学学习导航门户，学生可以根据年级选择知识点进行学习。

## ✨ 功能特性

- 📚 **年级导航** - 一到六年级，轻松找到对应年级的学习内容
- 🔍 **智能搜索** - 实时搜索知识点名称、描述、关键词
- 📊 **学习记录** - 自动记录点击次数、上次学习时间（本地存储）
- 🌟 **热门推荐** - 基于学习次数推荐热门知识点
- 🎨 **活泼界面** - 卡通可爱风格，动画交互，适合小学生
- 📱 **响应式设计** - 完美适配电脑、平板、手机

## 🚀 快速开始

### 在线访问

项目已部署到 GitHub Pages，访问：
```
https://zhuan447133268-lab.github.io/math-navigator/
```

### 本地运行

1. 克隆或下载项目
2. 用浏览器打开 `index.html` 文件
3. 开始使用！

## 📁 项目结构

```
math-navigator/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── data.js         # 🔧 知识点数据（主要编辑文件）
│   ├── app.js          # 核心逻辑
│   └── storage.js      # 本地存储管理
└── README.md           # 使用说明
```

## 🛠️ 添加新知识点

### 步骤

1. 打开 `js/data.js` 文件
2. 找到对应的年级部分（如 `// ==================== 一年级 ====================`）
3. 按照以下模板添加新知识点：

```javascript
{
    id: 'g1-数字标识',              // 唯一标识（年级-分类-数字）
    grade: 1,                        // 年级：1-6
    category: 'number',             // 分类：number/operation/geometry/measurement
    categoryName: '数字认知',       // 分类显示名称
    title: '20以内数字探险',        // 知识点标题
    description: '认识0-20的数字',   // 描述
    icon: '🔢',                      // 图标（Emoji）
    url: 'https://example.com',     // 链接地址
    keywords: ['数字', '数数'],     // 搜索关键词
    difficulty: 'easy',              // 难度：easy/medium/hard
    difficultyName: '入门',          // 难度显示名称
    estimatedTime: '15分钟'         // 预计学习时间
}
```

### 分类选项

| category值 | 说明 |
|-----------|------|
| `number` | 数字认知 |
| `operation` | 四则运算 |
| `geometry` | 图形几何 |
| `measurement` | 测量单位 |
| `fraction` | 分数 |
| `algebra` | 代数初步 |
| `data` | 统计图表 |

### 难度选项

| difficulty值 | difficultyName |
|-------------|----------------|
| `easy` | 入门 |
| `medium` | 中等 |
| `hard` | 较难 |

### 完整示例

```javascript
{
    id: 'g3-fractions',
    grade: 3,
    category: 'fraction',
    categoryName: '分数',
    title: '分数初步认识',
    description: '认识简单的分数（1/2、1/3、1/4等），理解分数的意义',
    icon: '🥧',
    url: 'https://your-project-url.com',
    keywords: ['分数', '认识', '一半', '平均分'],
    difficulty: 'medium',
    difficultyName: '中等',
    estimatedTime: '20分钟'
}
```

## 📊 数据说明

### 学习记录存储

学习记录存储在浏览器的 `localStorage` 中，键名为 `math_navigator_visits`。

**数据结构：**
```javascript
{
  "g1-number-20": {
    "clickCount": 5,           // 点击次数
    "firstVisit": "2026-02-09", // 首次访问
    "lastVisit": "2026-02-09",  // 最后访问
    "visits": ["2026-02-09T...", "2026-02-10T..."] // 所有访问记录
  }
}
```

**特点：**
- ✅ 自动记录，无需手动操作
- ✅ 换设备数据不互通（符合隐私要求）
- ✅ 清除浏览器缓存会丢失数据

### 页面统计

页面顶部显示三项统计数据：
- 📊 共 X 个知识点
- 🎯 你已学习 X 个
- 💪 累计点击 X 次

**热门推荐：**
- 基于个人学习次数排序
- 每次访问会自动更新

## 🎨 自定义样式

如需修改配色或样式，编辑 `css/style.css` 文件。

### 主要配色

```css
/* 头部渐变：蓝色系 */
.header-gradient {
    background: linear-gradient(135deg, #60a5fa 0%, #818cf8 50%, #a78bfa 100%);
}

/* 活泼黄色：按钮、高亮 */
#f59e0b (amber-500)

/* 页脚渐变：紫色系 */
.footer-gradient {
    background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 50%, #7c3aed 100%);
}
```

## 📱 部署到 GitHub Pages

### 方法一：直接部署此仓库

1. 创建 GitHub 仓库 `math-navigator`
2. 上传所有文件
3. Settings → Pages
4. Source 选择 `main` 分支，Folder 选择 `/ (root)`
5. 等待部署完成
6. 访问 `https://username.github.io/math-navigator/`

### 方法二：作为子目录部署

如果你有其他项目，可以将 `math-navigator` 作为子目录部署。

## 🔧 开发与维护

### 技术栈

- **HTML5** - 语义化标签
- **Tailwind CSS** - 快速样式开发（CDN引入）
- **原生 JavaScript** - 无需构建工具
- **localStorage** - 本地数据存储

### 添加初中/高中内容

1. 在 `js/data.js` 的 `gradeNames` 中添加年级名称：
```javascript
const gradeNames = {
    // ...
    7: '初一',
    8: '初二',
    9: '初三',
    10: '高一',
    11: '高二',
    12: '高三'
};
```

2. 在 `index.html` 的导航区添加按钮：
```html
<button onclick="filterGrade(7)" class="grade-btn" data-grade="7">📖 初一</button>
```

3. 在数据中添加对应年级的知识点。

## ❓ 常见问题

### Q: 为什么换设备后学习记录丢失了？
A: 学习记录存储在本地浏览器中，不同设备数据不互通。这是隐私保护的设计，确保学生数据安全。

### Q: 如何查看全站统计数据？
A: 当前版本仅记录个人学习数据。如需全站统计，可以集成 Google Analytics 或百度统计。

### Q: 搜索不准确怎么办？
A: 在添加知识点时，确保 `keywords` 字段包含相关的搜索词，比如：
```javascript
keywords: ['数字', '数数', '认读', '0-20', '比大小']
```

### Q: 如何更改图标？
A: 使用 Emoji 图标，在 `icon` 字段替换即可：
```javascript
icon: '🔢'  // 可以换成其他Emoji
```

## 📄 许可证

本项目仅供个人学习和教育使用。

## 🙏 致谢

感谢所有为小学教育事业做出贡献的开发者和教育者！

---

**有问题或建议？欢迎反馈！** 🌈
