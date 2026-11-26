import { storage } from '@/utils/storage'

const USERS = [
  { id: 'u1', username: 'admin', password: '123456', avatar: '', bio: '博主，热爱技术分享', createdAt: '2025-01-01T00:00:00' },
  { id: 'u2', username: 'zhangsan', password: '123456', avatar: '', bio: '前端开发工程师', createdAt: '2025-02-15T00:00:00' },
  { id: 'u3', username: 'lisi', password: '123456', avatar: '', bio: '全栈开发爱好者', createdAt: '2025-03-10T00:00:00' }
]

const CATEGORIES = [
  { id: 'c1', name: '前端开发', description: 'HTML/CSS/JavaScript/Vue/React 等前端技术' },
  { id: 'c2', name: '后端开发', description: 'Java/Python/Node.js 等后端技术' },
  { id: 'c3', name: '数据库', description: 'MySQL/PostgreSQL/Redis 等数据库技术' },
  { id: 'c4', name: 'DevOps', description: 'Docker/K8s/CI-CD 等运维技术' },
  { id: 'c5', name: '技术随笔', description: '技术思考与经验分享' }
]

const TAGS = [
  { id: 't1', name: 'Vue' }, { id: 't2', name: 'React' },
  { id: 't3', name: 'JavaScript' }, { id: 't4', name: 'TypeScript' },
  { id: 't5', name: 'Spring Boot' }, { id: 't6', name: 'Docker' },
  { id: 't7', name: 'CSS' }, { id: 't8', name: '性能优化' },
  { id: 't9', name: 'MySQL' }, { id: 't10', name: 'Redis' }
]

const ARTICLES = [
  {
    id: 'a1', title: 'Vue 3 Composition API 详解',
    content: '# Vue 3 Composition API 详解\n\n## 简介\n\nVue 3 引入了 Composition API，这是一种全新的组件编写方式。\n\n### setup 函数\n\n`setup` 函数是 Composition API 的入口点，在组件创建之前执行。\n\n```javascript\nimport { ref, computed } from \'vue\'\n\nexport default {\n  setup() {\n    const count = ref(0)\n    const double = computed(() => count.value * 2)\n    return { count, double }\n  }\n}\n```\n\n### `<script setup>` 语法糖\n\nVue 3.2 引入了 `<script setup>` 语法糖，让代码更加简洁。\n\n```javascript\n<script setup>\nimport { ref } from \'vue\'\nconst count = ref(0)\n</script>\n```\n\n## 响应式原理\n\nVue 3 使用 `Proxy` 来实现响应式系统，相比 Vue 2 的 `Object.defineProperty` 更加高效。\n\n### ref 与 reactive\n\n- `ref` 用于基本类型和对象\n- `reactive` 用于对象和数组\n\n## 生命周期钩子\n\n| Vue 2 | Vue 3 |\n|-------|-------|\n| beforeCreate | setup |\n| created | setup |\n| beforeMount | onBeforeMount |\n| mounted | onMounted |\n\n## 总结\n\nComposition API 让代码组织更加灵活，逻辑复用更加方便。',
    summary: 'Vue 3 Composition API 是一种全新的组件编写方式，使用 setup 函数和响应式 API 让代码更加灵活。',
    categoryId: 'c1', tags: ['t1', 't3'], authorId: 'u1', status: 'published',
    createdAt: '2025-04-01T10:00:00', updatedAt: '2025-04-01T10:00:00'
  },
  {
    id: 'a2', title: 'Spring Boot 3 微服务实战',
    content: '# Spring Boot 3 微服务实战\n\n## 环境搭建\n\n使用 Spring Initializr 快速创建项目，选择 Web、JPA、MySQL 等依赖。\n\n## 核心配置\n\n```yaml\nspring:\n  datasource:\n    url: jdbc:mysql://localhost:3306/mydb\n    username: root\n    password: root\n  jpa:\n    hibernate:\n      ddl-auto: update\n```\n\n## RESTful API 设计\n\n遵循 REST 规范，使用 HTTP 方法表示操作类型。\n\n## 总结\n\nSpring Boot 3 简化了微服务开发，配合 Spring Cloud 生态可以快速构建分布式系统。',
    summary: 'Spring Boot 3 微服务开发实战，从环境搭建到 RESTful API 设计的完整指南。',
    categoryId: 'c2', tags: ['t5'], authorId: 'u1', status: 'published',
    createdAt: '2025-04-05T14:00:00', updatedAt: '2025-04-05T14:00:00'
  },
  {
    id: 'a3', title: 'TypeScript 入门到精通',
    content: '# TypeScript 入门到精通\n\n## 为什么使用 TypeScript\n\nTypeScript 为 JavaScript 添加了类型系统，能在编译阶段发现错误，提升开发体验。\n\n## 基础类型\n\n```typescript\nlet name: string = \'Alice\'\nlet age: number = 25\nlet isStudent: boolean = true\n```\n\n## 接口与泛型\n\n```typescript\ninterface User {\n  id: number\n  name: string\n  email?: string\n}\n\nfunction fetchData<T>(url: string): Promise<T> {\n  return fetch(url).then(res => res.json())\n}\n```\n\n## 总结\n\nTypeScript 是现代前端开发的标配，值得每个开发者学习。',
    summary: 'TypeScript 为 JavaScript 添加了类型系统，从基础类型到接口与泛型的完整介绍。',
    categoryId: 'c1', tags: ['t4', 't3'], authorId: 'u2', status: 'published',
    createdAt: '2025-04-10T09:00:00', updatedAt: '2025-04-10T09:00:00'
  },
  {
    id: 'a4', title: 'React Hooks 最佳实践',
    content: '# React Hooks 最佳实践\n\n## useState\n\n最常用的 Hook，用于在函数组件中管理状态。\n\n## useEffect\n\n处理副作用的 Hook，替代了类组件的生命周期方法。\n\n## 自定义 Hook\n\n将可复用的逻辑提取为自定义 Hook，实现逻辑复用。\n\n## 常见陷阱\n\n1. 不要在循环或条件中使用 Hooks\n2. 注意依赖数组\n3. 避免不必要的重渲染\n\n## 总结\n\nReact Hooks 让函数组件更加强大，合理使用能让代码更简洁。',
    summary: 'React Hooks 最佳实践指南，涵盖 useState、useEffect 和自定义 Hook。',
    categoryId: 'c1', tags: ['t2', 't3'], authorId: 'u3', status: 'published',
    createdAt: '2025-04-15T16:00:00', updatedAt: '2025-04-15T16:00:00'
  },
  {
    id: 'a5', title: 'Docker 容器化部署指南',
    content: '# Docker 容器化部署指南\n\n## Docker 基础\n\nDocker 是一个开源的容器化平台，让应用可以在任何环境中一致运行。\n\n## Dockerfile\n\n```dockerfile\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nEXPOSE 3000\nCMD ["npm", "start"]\n```\n\n## Docker Compose\n\n使用 `docker-compose.yml` 编排多个服务。\n\n## 总结\n\nDocker 是现代应用部署的标准工具，掌握它能大幅提升开发和运维效率。',
    summary: 'Docker 容器化部署完整指南，从 Dockerfile 到 Docker Compose 的实践。',
    categoryId: 'c4', tags: ['t6'], authorId: 'u1', status: 'published',
    createdAt: '2025-04-20T11:00:00', updatedAt: '2025-04-20T11:00:00'
  },
  {
    id: 'a6', title: 'CSS Flexbox 布局完全指南',
    content: '# CSS Flexbox 布局完全指南\n\n## Flex 容器\n\n```css\n.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n```\n\n## 常用属性\n\n- `flex-direction`: 主轴方向\n- `justify-content`: 主轴对齐\n- `align-items`: 交叉轴对齐\n- `flex-wrap`: 换行\n\n## 实战案例\n\n导航栏、卡片布局、居中布局都可以用 Flexbox 轻松实现。\n\n## 总结\n\nFlexbox 是现代 CSS 布局的基础，必须熟练掌握。',
    summary: 'CSS Flexbox 布局完全指南，从基础属性到实战案例。',
    categoryId: 'c1', tags: ['t7', 't3'], authorId: 'u2', status: 'published',
    createdAt: '2025-04-25T08:00:00', updatedAt: '2025-04-25T08:00:00'
  },
  {
    id: 'a7', title: 'MySQL 性能优化实战',
    content: '# MySQL 性能优化实战\n\n## 索引优化\n\n合理使用索引是 MySQL 优化的第一步。\n\n## 慢查询分析\n\n使用 `EXPLAIN` 分析查询计划，找出性能瓶颈。\n\n## 连接池\n\n配置合理的连接池参数，避免连接耗尽。\n\n## 总结\n\nMySQL 优化需要从索引、查询、配置多个维度综合考虑。',
    summary: 'MySQL 性能优化实战，涵盖索引优化、慢查询分析和连接池配置。',
    categoryId: 'c3', tags: ['t9'], authorId: 'u3', status: 'published',
    createdAt: '2025-05-01T13:00:00', updatedAt: '2025-05-01T13:00:00'
  },
  {
    id: 'a8', title: '前端性能优化策略',
    content: '# 前端性能优化策略\n\n## 加载优化\n\n- 代码分割与懒加载\n- 图片压缩与 CDN\n- 资源预加载\n\n## 渲染优化\n\n- 减少重排重绘\n- 虚拟滚动\n- Web Worker\n\n## 监控与分析\n\n使用 Lighthouse、Performance API 等工具分析性能瓶颈。\n\n## 总结\n\n前端性能优化是一个持续的过程，需要建立完善的监控体系。',
    summary: '前端性能优化策略总结，涵盖加载优化、渲染优化和性能监控。',
    categoryId: 'c1', tags: ['t8', 't3'], authorId: 'u1', status: 'published',
    createdAt: '2025-05-05T10:00:00', updatedAt: '2025-05-05T10:00:00'
  },
  {
    id: 'a9', title: 'Redis 缓存设计方案',
    content: '# Redis 缓存设计方案\n\n## 常见缓存模式\n\n- Cache Aside\n- Read Through\n- Write Through\n\n## 缓存问题\n\n### 缓存穿透\n\n使用布隆过滤器或缓存空值解决。\n\n### 缓存击穿\n\n使用互斥锁或逻辑过期解决。\n\n### 缓存雪崩\n\n设置随机过期时间，避免同时失效。\n\n## 总结\n\nRedis 缓存设计需要考虑多种问题场景，选择合适的策略很重要。',
    summary: 'Redis 缓存设计方案，解决缓存穿透、击穿、雪崩等常见问题。',
    categoryId: 'c3', tags: ['t10'], authorId: 'u2', status: 'published',
    createdAt: '2025-05-10T15:00:00', updatedAt: '2025-05-10T15:00:00'
  },
  {
    id: 'a10', title: 'JavaScript 异步编程演进',
    content: '# JavaScript 异步编程演进\n\n## 回调函数\n\n最原始的异步处理方式，容易产生回调地狱。\n\n## Promise\n\n链式调用解决了回调地狱问题，但代码仍然不够直观。\n\n## Async/Await\n\n```javascript\nasync function fetchUser(id) {\n  const response = await fetch(`/api/users/${id}`)\n  const user = await response.json()\n  return user\n}\n```\n\n让异步代码看起来像同步代码，是目前最佳实践。\n\n## 总结\n\nAsync/Await 是当前 JavaScript 异步编程的最佳实践。',
    summary: 'JavaScript 异步编程演进历程，从回调到 Promise 再到 Async/Await。',
    categoryId: 'c1', tags: ['t3'], authorId: 'u3', status: 'published',
    createdAt: '2025-05-15T09:00:00', updatedAt: '2025-05-15T09:00:00'
  }
]

const COMMENTS = [
  { id: 'cm1', articleId: 'a1', userId: 'u2', content: '写得很详细，学到了很多！', createdAt: '2025-04-02T10:00:00' },
  { id: 'cm2', articleId: 'a1', userId: 'u3', content: 'Composition API 确实比 Options API 灵活很多', createdAt: '2025-04-03T14:00:00' },
  { id: 'cm3', articleId: 'a2', userId: 'u2', content: 'Spring Boot 3 的新特性很值得关注', createdAt: '2025-04-06T09:00:00' },
  { id: 'cm4', articleId: 'a3', userId: 'u1', content: 'TypeScript 的类型系统确实强大，开发体验提升很多', createdAt: '2025-04-11T11:00:00' },
  { id: 'cm5', articleId: 'a4', userId: 'u1', content: 'React Hooks 的依赖数组确实容易踩坑', createdAt: '2025-04-16T15:00:00' },
  { id: 'cm6', articleId: 'a5', userId: 'u2', content: 'Docker Compose 编排多服务真的很方便', createdAt: '2025-04-21T10:00:00' },
  { id: 'cm7', articleId: 'a1', userId: 'u1', content: '感谢大家的反馈，后续会继续更新！', createdAt: '2025-04-04T08:00:00' },
  { id: 'cm8', articleId: 'a8', userId: 'u3', content: '性能优化是个系统工程，需要全链路考虑', createdAt: '2025-05-06T16:00:00' },
  { id: 'cm9', articleId: 'a10', userId: 'u1', content: 'Async/Await 确实是目前最好的异步方案', createdAt: '2025-05-16T11:00:00' },
  { id: 'cm10', articleId: 'a7', userId: 'u1', content: '索引优化是 MySQL 优化的关键', createdAt: '2025-05-02T14:00:00' }
]

export function initMockData() {
  if (!storage.get('initialized')) {
    storage.set('users', USERS)
    storage.set('articles', ARTICLES)
    storage.set('comments', COMMENTS)
    storage.set('categories', CATEGORIES)
    storage.set('tags', TAGS)
    storage.set('initialized', true)
  }
}
