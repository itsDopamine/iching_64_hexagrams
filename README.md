# 易经64卦 Vue 3 项目

一个基于 Vue 3 + TypeScript + Tailwind CSS 构建的易经64卦查询应用，提供卦象展示、详细解释和拼音标注功能。

## 功能特点

- ✅ 64卦完整展示，每个卦象包含卦名、卦象图、卦辞、爻辞和现代解读
- ✅ 卦名拼音标注，使用 ruby 标签显示在卦名上方
- ✅ 响应式设计，适配不同设备屏幕
- ✅ 平滑的页面过渡动画
- ✅ 搜索功能，支持按卦名搜索
- ✅ 详细的卦象详情页

## 技术栈

- **前端框架**：Vue 3 + Composition API + TypeScript
- **状态管理**：Pinia
- **路由管理**：Vue Router
- **样式方案**：Tailwind CSS + SCSS
- **构建工具**：Vite
- **代码质量**：ESLint + Prettier

## 项目结构

```
src/
├── assets/           # 静态资源
│   └── main.scss     # 全局样式
├── components/       # 组件
│   ├── AppHeader.vue      # 页面头部
│   ├── AppFooter.vue      # 页面底部
│   ├── HexagramCard.vue   # 卦象卡片
│   ├── HexagramGrid.vue   # 卦象网格
│   ├── IntroductionSection.vue  # 介绍部分
│   └── SearchInput.vue    # 搜索输入框
├── composables/      # 组合式函数
├── data/             # 数据
│   └── hexagrams.ts  # 卦象数据
├── router/           # 路由配置
│   └── index.ts
├── stores/           # 状态管理
│   └── hexagram.ts
├── types/            # TypeScript 类型定义
│   └── hexagram.ts
├── views/            # 页面视图
│   ├── HomeView.vue          # 首页
│   └── HexagramDetailView.vue # 卦象详情页
├── App.vue           # 根组件
└── main.ts           # 入口文件
```

## 安装与运行

### 1. 克隆项目

```bash
git clone <repository-url>
cd iching_64_hexagrams
```

### 2. 安装依赖

```bash
npm install
```

### 3. 开发环境运行

```bash
npm run dev
```

项目将在 `http://localhost:5173` 启动

### 4. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录

## 核心功能

### 1. 卦象展示
- 首页以网格形式展示所有64卦
- 每个卦象卡片显示卦名、卦象图和卦符
- 鼠标悬停时显示动画效果

### 2. 卦象详情
- 点击卦象卡片进入详情页
- 详情页展示完整的卦象信息
- 包括卦辞、六爻爻辞和现代解读

### 3. 拼音标注
- 卦名上方显示拼音标注
- 使用 ruby 标签实现拼音在字上方的效果

### 4. 搜索功能
- 支持按卦名搜索卦象
- 实时显示搜索结果

## 技术实现亮点

1. **组件化设计**：将页面拆分为多个可复用组件，提高代码可维护性
2. **组合式API**：使用 Vue 3 Composition API 组织逻辑，代码结构清晰
3. **状态管理**：使用 Pinia 管理全局状态，包括卦象数据和搜索状态
4. **路由管理**：使用 Vue Router 实现页面间导航，支持路由懒加载
5. **响应式设计**：使用 Tailwind CSS 实现响应式布局，适配不同设备
6. **类型安全**：使用 TypeScript 确保类型安全，减少运行时错误
7. **性能优化**：实现路由懒加载，优化首屏加载速度

## 数据结构

每个卦象的数据结构如下：

```typescript
interface Hexagram {
  id: number;           // 卦象编号
  name: string;         // 卦名
  symbol: string;       // 卦符
  linesBinary: string;  // 卦象二进制表示
  judgment: string;     // 卦辞
  lines: string;        // 爻辞
  interpretation: string; // 现代解读
}
```

## 浏览器兼容性

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！
