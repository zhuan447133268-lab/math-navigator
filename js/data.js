// 知识点数据
// 🔧 维护提示：添加新知识点时，按照下面的格式添加到数组中

const mathResources = [
    // ==================== 一年级 ====================
    {
        id: 'g1-number-20',
        grade: 1,
        category: 'number',
        categoryName: '数字认知',
        title: '20以内数字探险乐园',
        description: '认识0-20的数字，学习数数、认读、数的组成和比大小',
        icon: '🔢',
        url: 'https://zhuan447133268-lab.github.io/Primary_math/',
        keywords: ['数字', '数数', '认读', '0-20', '比大小', '数的组成'],
        difficulty: 'easy',
        difficultyName: '入门',
        estimatedTime: '15分钟'
    },
    {
        id: 'g1-shapes',
        grade: 1,
        category: 'geometry',
        categoryName: '图形认知',
        title: '图形认知大挑战',
        description: '认识圆形、正方形、三角形等基本图形，培养空间想象力',
        icon: '📐',
        url: '#',
        keywords: ['图形', '认识', '几何', '圆形', '正方形', '三角形'],
        difficulty: 'easy',
        difficultyName: '入门',
        estimatedTime: '10分钟'
    },
    {
        id: 'g1-addition-10',
        grade: 1,
        category: 'operation',
        categoryName: '加减法',
        title: '10以内加减法',
        description: '学习10以内的加减运算，通过游戏掌握基本计算能力',
        icon: '➕',
        url: '#',
        keywords: ['加法', '减法', '计算', '10以内', '运算'],
        difficulty: 'easy',
        difficultyName: '入门',
        estimatedTime: '20分钟'
    },

    // ==================== 二年级 ====================
    {
        id: 'g2-addition-100',
        grade: 2,
        category: 'operation',
        categoryName: '加减法',
        title: '100以内加减法',
        description: '掌握100以内的进位加法和退位减法，提高计算速度',
        icon: '➕',
        url: '#',
        keywords: ['加法', '减法', '进位', '退位', '100以内'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '25分钟'
    },
    {
        id: 'g2-multiplication',
        grade: 2,
        category: 'operation',
        categoryName: '乘法',
        title: '乘法口诀大冒险',
        description: '学习1-9乘法口诀表，通过趣味游戏快速记忆',
        icon: '✖️',
        url: '#',
        keywords: ['乘法', '口诀表', '九九乘法', '记忆'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '30分钟'
    },
    {
        id: 'g2-measurement',
        grade: 2,
        category: 'measurement',
        categoryName: '测量',
        title: '长度单位认识',
        description: '认识厘米、米、分米等长度单位，学会测量物体长度',
        icon: '📏',
        url: '#',
        keywords: ['长度', '测量', '厘米', '米', '分米'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '15分钟'
    },

    // ==================== 三年级 ====================
    {
        id: 'g3-division',
        grade: 3,
        category: 'operation',
        categoryName: '除法',
        title: '除法入门',
        description: '理解除法的意义，学习表内除法和有余数的除法',
        icon: '➗',
        url: '#',
        keywords: ['除法', '平均分', '余数', '运算'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '25分钟'
    },
    {
        id: 'g3-fractions',
        grade: 3,
        category: 'number',
        categoryName: '分数',
        title: '分数初步认识',
        description: '认识简单的分数（1/2、1/3、1/4等），理解分数的意义',
        icon: '🥧',
        url: '#',
        keywords: ['分数', '认识', '一半', '平均分'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '20分钟'
    },
    {
        id: 'g3-time',
        grade: 3,
        category: 'measurement',
        categoryName: '时间',
        title: '时间认识',
        description: '认识时、分、秒，学会看时钟和计算经过时间',
        icon: '⏰',
        url: '#',
        keywords: ['时间', '时钟', '小时', '分钟', '秒'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '15分钟'
    },

    // ==================== 四年级 ====================
    {
        id: 'g4-large-numbers',
        grade: 4,
        category: 'number',
        categoryName: '大数',
        title: '大数的认识',
        description: '认识万以上的大数，学习大数的读写和比较大小',
        icon: '🔢',
        url: '#',
        keywords: ['大数', '万', '亿', '读写', '比较'],
        difficulty: 'hard',
        difficultyName: '较难',
        estimatedTime: '25分钟'
    },
    {
        id: 'g4-angle',
        grade: 4,
        category: 'geometry',
        categoryName: '几何',
        title: '角的认识',
        description: '认识角、直角、锐角、钝角，学会用量角器测量角度',
        icon: '📐',
        url: '#',
        keywords: ['角', '直角', '锐角', '钝角', '量角器'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '20分钟'
    },
    {
        id: 'g4-multiplication-long',
        grade: 4,
        category: 'operation',
        categoryName: '运算',
        title: '三位数乘两位数',
        description: '掌握三位数乘两位数的计算方法和技巧',
        icon: '✖️',
        url: '#',
        keywords: ['乘法', '三位数', '两位数', '计算'],
        difficulty: 'hard',
        difficultyName: '较难',
        estimatedTime: '30分钟'
    },

    // ==================== 五年级 ====================
    {
        id: 'g5-decimals',
        grade: 5,
        category: 'number',
        categoryName: '小数',
        title: '小数的认识与运算',
        description: '认识小数，学习小数的加减乘除运算',
        icon: '🔵',
        url: '#',
        keywords: ['小数', '小数点', '加减', '乘除', '运算'],
        difficulty: 'hard',
        difficultyName: '较难',
        estimatedTime: '35分钟'
    },
    {
        id: 'g5-equation',
        grade: 5,
        category: 'algebra',
        categoryName: '代数',
        title: '简易方程',
        description: '初步认识方程，学会用字母表示数和简单方程的解法',
        icon: '✖️',
        url: '#',
        keywords: ['方程', '字母', '未知数', '解方程'],
        difficulty: 'hard',
        difficultyName: '较难',
        estimatedTime: '30分钟'
    },
    {
        id: 'g5-area',
        grade: 5,
        category: 'geometry',
        categoryName: '几何',
        title: '多边形的面积',
        description: '计算三角形、平行四边形、梯形的面积',
        icon: '📐',
        url: '#',
        keywords: ['面积', '三角形', '平行四边形', '梯形', '计算'],
        difficulty: 'medium',
        difficultyName: '中等',
        estimatedTime: '25分钟'
    },

    // ==================== 六年级 ====================
    {
        id: 'g6-percent',
        grade: 6,
        category: 'number',
        categoryName: '百分数',
        title: '百分数',
        description: '认识百分数，学习百分数与分数、小数的互化',
        icon: '💯',
        url: '#',
        keywords: ['百分数', '百分比', '转化', '计算'],
        difficulty: 'hard',
        difficultyName: '较难',
        estimatedTime: '25分钟'
    },
    {
        id: 'g6-ratio',
        grade: 6,
        category: 'number',
        categoryName: '比',
        title: '比和比例',
        description: '理解比的意义，学习比的基本性质和化简',
        icon: '📊',
        url: '#',
        keywords: ['比', '比例', '化简', '比值'],
        difficulty: 'hard',
        difficultyName: '较难',
        estimatedTime: '30分钟'
    },
    {
        id: 'g6-volume',
        grade: 6,
        category: 'geometry',
        categoryName: '几何',
        title: '圆柱和圆锥的体积',
        description: '掌握圆柱和圆锥的体积公式，解决实际问题',
        icon: '🔺',
        url: '#',
        keywords: ['体积', '圆柱', '圆锥', '公式', '计算'],
        difficulty: 'hard',
        difficultyName: '较难',
        estimatedTime: '35分钟'
    }
];

// 分类名称映射
const categoryNames = {
    'number': '数字认知',
    'operation': '四则运算',
    'geometry': '图形几何',
    'measurement': '测量单位',
    'fraction': '分数',
    'algebra': '代数初步',
    'data': '统计图表'
};

// 难度名称映射
const difficultyNames = {
    'easy': '入门',
    'medium': '中等',
    'hard': '较难'
};

// 年级名称
const gradeNames = {
    1: '一年级',
    2: '二年级',
    3: '三年级',
    4: '四年级',
    5: '五年级',
    6: '六年级'
};
