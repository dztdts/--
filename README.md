# 轻量化个人博客系统

基于 **Vite + Vue 3 + Element Plus + Pinia + Vue Router 4** 构建的轻量化个人博客系统，使用 LocalStorage 模拟数据持久化，无需后端服务即可运行。

---

## 一、项目运行环境

| 项目 | 说明 |
|------|------|
| 操作系统 | Windows / macOS / Linux |
| Node.js | >= 18.0.0 |
| 包管理器 | npm >= 9.0.0 |
| 构建工具 | Vite 6.x |
| 前端框架 | Vue 3.5.x |
| UI 组件库 | Element Plus 2.9.x |
| 状态管理 | Pinia 3.x |
| 路由 | Vue Router 4.5.x |
| HTTP 工具 | Axios 1.7.x |
| Markdown 渲染 | marked 15.x |
| CSS 预处理器 | Sass |

---

## 二、操作说明

### 2.1 安装依赖

```bash
cd blog
npm install
```

### 2.2 启动开发服务器

```bash
npm run dev
```

启动后访问 `http://localhost:3000` 即可看到博客首页。

### 2.3 构建生产版本

```bash
npm run build
```

构建产物输出到 `dist/` 目录。

### 2.4 预览生产版本

```bash
npm run preview
```

### 2.5 预置测试账号

系统预置了 3 个用户，密码均为 `123456`：

| 用户名 | 角色 |
|--------|------|
| admin | 博主（拥有最多文章） |
| zhangsan | 前端开发工程师 |
| lisi | 全栈开发爱好者 |

---

## 三、项目目录结构

```
blog/
├── src/
│   ├── api/                  # API 接口模块
│   │   ├── request.js        # Axios 实例配置
│   │   ├── article.js        # 文章增删改查
│   │   ├── comment.js        # 评论增删查
│   │   ├── category.js       # 分类标签查询
│   │   └── user.js           # 登录注册、用户信息
│   ├── assets/styles/        # 全局样式
│   │   ├── global.scss       # 全局样式 + Markdown 样式
│   │   └── variables.scss    # SCSS 变量
│   ├── components/           # 公共组件
│   │   ├── AppHeader.vue     # 顶部导航栏
│   │   ├── AppFooter.vue     # 底部信息栏
│   │   ├── ArticleCard.vue   # 文章卡片
│   │   └── TagList.vue       # 标签列表
│   ├── composables/          # 组合式函数
│   │   └── useAuth.js        # 登录状态判断
│   ├── layouts/              # 布局组件
│   │   └── DefaultLayout.vue # 默认页面骨架
│   ├── mock/                 # 模拟数据
│   │   └── initData.js       # 种子数据初始化
│   ├── router/               # 路由配置
│   │   └── index.js          # 路由定义 + 导航守卫
│   ├── stores/               # Pinia 状态管理
│   │   ├── article.js        # 文章状态
│   │   ├── user.js           # 用户状态
│   │   └── category.js       # 分类标签状态
│   ├── utils/                # 工具函数
│   │   ├── storage.js        # LocalStorage 封装
│   │   └── helpers.js        # 日期格式化等
│   ├── views/                # 业务页面（8 个）
│   │   ├── Home.vue          # 首页 - 文章列表
│   │   ├── ArticleDetail.vue # 文章详情页
│   │   ├── ArticlePublish.vue# 发布/编辑文章
│   │   ├── CategoryPage.vue  # 分类标签页
│   │   ├── SearchPage.vue    # 搜索筛选页
│   │   ├── UserCenter.vue    # 用户中心
│   │   ├── Login.vue         # 登录/注册页
│   │   └── NotFound.vue      # 404 页面
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
└── package.json
```

---

## 四、主要功能介绍

### 4.1 首页 — 文章列表

展示所有已发布的文章，支持按分类筛选、按标签筛选，并提供分页功能。右侧边栏显示分类列表和热门标签。

![首页截图](docs/screenshots/01-home.png)

**核心逻辑**：通过 Pinia `useArticleStore` 管理文章列表、分页与筛选状态，`Home.vue` 组件负责渲染与交互。

```javascript
// stores/article.js - 文章状态管理核心
export const useArticleStore = defineStore('article', () => {
  const articles = ref([])
  const total = ref(0)
  const page = ref(1)
  const pageSize = ref(10)
  const filter = ref({ categoryId: '', tagId: '', keyword: '' })

  async function fetchArticles() {
    loading.value = true
    try {
      const res = await getArticles({
        page: page.value,
        pageSize: pageSize.value,
        ...filter.value
      })
      articles.value = res.records
      total.value = res.total
    } finally {
      loading.value = false
    }
  }

  function setFilter(f) {
    filter.value = { ...filter.value, ...f }
    page.value = 1
    fetchArticles()
  }

  return { articles, total, page, pageSize, filter, fetchArticles, setFilter }
})
```

---

### 4.2 文章详情页

展示文章 Markdown 渲染内容、作者信息、标签，底部提供评论区。文章作者可编辑或删除文章。

![文章详情截图](docs/screenshots/02-article-detail.png)

**核心逻辑**：使用 `marked` 库将 Markdown 内容渲染为 HTML，评论区支持发表和删除评论。

```javascript
// views/ArticleDetail.vue - Markdown 渲染
const renderedContent = computed(() => {
  if (!article.value?.content) return ''
  return marked(article.value.content)
})

// 发表评论
async function handleComment() {
  await createComment({
    articleId: route.params.id,
    userId: userStore.currentUser.id,
    content: commentText.value
  })
  comments.value = await getCommentsByArticle(route.params.id)
  ElMessage.success('评论成功')
}
```

---

### 4.3 发布 / 编辑文章

提供完整的文章编辑表单，包含标题、分类选择、标签多选、摘要和 Markdown 正文。编辑模式下自动预填已有数据。

![发布文章截图](docs/screenshots/06-publish.png)

**核心逻辑**：发布和编辑复用同一组件 `ArticlePublish.vue`，通过路由名称判断当前模式。

```javascript
// views/ArticlePublish.vue - 发布/编辑复用
const isEdit = computed(() => route.name === 'Edit')

onMounted(async () => {
  await categoryStore.fetchAll()
  if (isEdit.value) {
    const article = await getArticleById(route.params.id)
    if (article) {
      form.value = {
        title: article.title,
        categoryId: article.categoryId,
        tags: article.tags || [],
        summary: article.summary || '',
        content: article.content
      }
    }
  }
})
```

---

### 4.4 分类标签页

以卡片网格展示所有文章分类，以标签云展示所有标签，点击可查看对应分类/标签下的文章列表。

![分类标签截图](docs/screenshots/03-category.png)

---

### 4.5 搜索筛选页

支持关键词全文搜索，并可通过分类、标签、时间范围进行多维度组合筛选。

![搜索筛选截图](docs/screenshots/04-search.png)

**核心逻辑**：API 层实现多维度过滤，搜索页支持输入防抖。

```javascript
// api/article.js - 多维度搜索
export function getArticles({ page = 1, pageSize = 10, categoryId, tagId, keyword } = {}) {
  let list = storage.getList(KEY).filter(a => a.status === 'published')
  if (categoryId) list = list.filter(a => a.categoryId === categoryId)
  if (tagId) list = list.filter(a => a.tags && a.tags.includes(tagId))
  if (keyword) {
    const kw = keyword.toLowerCase()
    list = list.filter(a =>
      a.title.toLowerCase().includes(kw) ||
      (a.summary && a.summary.toLowerCase().includes(kw)) ||
      a.content.toLowerCase().includes(kw)
    )
  }
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  return Promise.resolve({ records: paginated, total, page, pageSize })
}
```

---

### 4.6 用户中心

登录后进入用户中心，包含三个 Tab：个人信息编辑、我的文章管理（编辑/删除）、我的评论管理（删除）。

![用户中心截图](docs/screenshots/07-user-center.png)

---

### 4.7 登录 / 注册页

提供登录与注册表单切换，支持表单校验（用户名长度、密码长度、确认密码一致性）。登录成功后自动跳转回之前的页面。

![登录页截图](docs/screenshots/05-login.png)

---

### 4.8 404 页面

访问不存在的路由时显示友好的 404 引导页，提供返回首页按钮。

![404页面截图](docs/screenshots/08-404.png)

---

## 五、核心架构代码

### 5.1 路由配置与导航守卫

使用 Vue Router 4 配置所有页面路由，通过嵌套路由实现布局复用。导航守卫检查登录状态，未登录用户访问受保护页面时自动跳转登录页。

```javascript
// router/index.js
const routes = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('@/views/Home.vue') },
      { path: 'article/:id', name: 'ArticleDetail', component: () => import('@/views/ArticleDetail.vue') },
      { path: 'publish', name: 'Publish', component: () => import('@/views/ArticlePublish.vue'), meta: { requiresAuth: true } },
      { path: 'edit/:id', name: 'Edit', component: () => import('@/views/ArticlePublish.vue'), meta: { requiresAuth: true } },
      { path: 'category', name: 'Category', component: () => import('@/views/CategoryPage.vue') },
      { path: 'search', name: 'Search', component: () => import('@/views/SearchPage.vue') },
      { path: 'user', name: 'User', component: () => import('@/views/UserCenter.vue'), meta: { requiresAuth: true } }
    ]
  },
  { path: '/login', name: 'Login', component: () => import('@/views/Login.vue') },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('@/views/NotFound.vue') }
]

// 导航守卫 - 登录状态校验
router.beforeEach((to, from, next) => {
  const currentUser = storage.get('current_user')
  if (to.meta.requiresAuth && !currentUser) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})
```

### 5.2 LocalStorage 数据层封装

将 LocalStorage 操作封装为统一的 CRUD 接口，所有 API 模块通过该工具层读写数据。

```javascript
// utils/storage.js
const PREFIX = 'blog_'

export const storage = {
  get(key) {
    const data = localStorage.getItem(PREFIX + key)
    return data ? JSON.parse(data) : null
  },
  set(key, value) {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  },
  getList(key) {
    return this.get(key) || []
  },
  pushItem(key, item) {
    const list = this.getList(key)
    list.push(item)
    this.set(key, list)
  },
  updateItem(key, id, updates) {
    const list = this.getList(key)
    const index = list.findIndex(item => item.id === id)
    if (index !== -1) {
      list[index] = { ...list[index], ...updates }
      this.set(key, list)
      return list[index]
    }
    return null
  },
  removeItem(key, id) {
    const list = this.getList(key)
    this.set(key, list.filter(item => item.id !== id))
  },
  findById(key, id) {
    return this.getList(key).find(item => item.id === id) || null
  }
}
```

### 5.3 Pinia 状态管理 — 用户 Store

管理全局用户登录状态，提供登录、注册、登出、获取用户信息等方法。

```javascript
// stores/user.js
export const useUserStore = defineStore('user', () => {
  const currentUser = ref(null)
  const isLoggedIn = computed(() => !!currentUser.value)

  async function fetchUser() {
    currentUser.value = await getCurrentUser()
  }

  async function login(username, password) {
    currentUser.value = await loginApi(username, password)
  }

  async function register(username, password) {
    currentUser.value = await registerApi(username, password)
  }

  async function logout() {
    await logoutApi()
    currentUser.value = null
  }

  return { currentUser, isLoggedIn, fetchUser, login, register, logout }
})
```

### 5.4 公共组件 — 文章卡片

封装可复用的文章展示卡片组件，通过 props 接收文章数据，点击跳转详情页。

```html
<!-- components/ArticleCard.vue -->
<template>
  <div class="article-card" @click="router.push(`/article/${article.id}`)">
    <div class="card-header">
      <h3 class="title">{{ article.title }}</h3>
      <span v-if="article.categoryName" class="category">{{ article.categoryName }}</span>
    </div>
    <p class="summary">{{ article.summary || '暂无摘要' }}</p>
    <div class="card-footer">
      <div class="meta">
        <span class="author">{{ article.authorName || '匿名用户' }}</span>
        <span class="date">{{ formatDate(article.createdAt) }}</span>
      </div>
      <TagList v-if="article.tagNames?.length" :tags="article.tagNames" :clickable="false" />
    </div>
  </div>
</template>
```

---

## 六、数据模型

系统使用 LocalStorage 存储以下数据：

| 存储键 | 数据类型 | 说明 |
|--------|---------|------|
| `blog_users` | Array | 用户列表 `{ id, username, password, avatar, bio, createdAt }` |
| `blog_articles` | Array | 文章列表 `{ id, title, content, summary, categoryId, tags[], authorId, status, createdAt, updatedAt }` |
| `blog_comments` | Array | 评论列表 `{ id, articleId, userId, content, createdAt }` |
| `blog_categories` | Array | 分类列表 `{ id, name, description }` |
| `blog_tags` | Array | 标签列表 `{ id, name }` |
| `blog_current_user` | Object | 当前登录用户 `{ id, username }` |

预置种子数据包含：3 个用户、5 个分类、10 个标签、10 篇文章、10 条评论。

---

## 七、技术要点总结

1. **Vue 3 `<script setup>` 语法糖**：所有组件统一使用 Composition API + `<script setup>` 编写
2. **组件复用**：`ArticleCard`、`TagList` 等公共组件在多个页面中复用
3. **路由守卫**：通过 `beforeEach` 实现未登录拦截，`meta.requiresAuth` 标记受保护路由
4. **Pinia 状态管理**：3 个 Store（article/user/category）实现跨页面数据共享
5. **LocalStorage 数据模拟**：封装统一 CRUD 接口，API 层返回 Promise 模拟异步请求
6. **Markdown 渲染**：使用 `marked` 库渲染文章正文，自定义 Markdown 样式主题
7. **Element Plus 集成**：使用中文语言包，表单校验、消息提示、分页、下拉菜单等组件
8. **SCSS 样式体系**：全局变量 + Markdown 主题样式 + 组件 Scoped 样式
