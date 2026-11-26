<template>
  <header class="app-header">
    <div class="header-inner container">
      <div class="logo" @click="router.push('/')">
        <el-icon><Document /></el-icon>
        <span>轻量博客</span>
      </div>
      <nav class="nav-menu">
        <router-link to="/" class="nav-item">首页</router-link>
        <router-link to="/category" class="nav-item">分类标签</router-link>
        <router-link to="/search" class="nav-item">搜索</router-link>
      </nav>
      <div class="header-actions">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索文章..."
          prefix-icon="Search"
          clearable
          style="width: 200px"
          @keyup.enter="handleSearch"
        />
        <template v-if="userStore.isLoggedIn">
          <el-button type="primary" @click="router.push('/publish')">发布文章</el-button>
          <el-dropdown @command="handleCommand">
            <span class="user-info">
              <el-avatar :size="32">{{ userStore.currentUser?.username?.charAt(0)?.toUpperCase() }}</el-avatar>
              <span class="username">{{ userStore.currentUser?.username }}</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="user">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <template v-else>
          <el-button type="primary" @click="router.push('/login')">登录</el-button>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Document } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const searchKeyword = ref('')

function handleSearch() {
  if (searchKeyword.value.trim()) {
    router.push({ path: '/search', query: { keyword: searchKeyword.value } })
  }
}

async function handleCommand(command) {
  if (command === 'user') {
    router.push('/user')
  } else if (command === 'logout') {
    await userStore.logout()
    router.push('/')
  }
}
</script>

<style lang="scss" scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 1000;
}
.header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: #409eff;
  cursor: pointer;
}
.nav-menu {
  display: flex;
  gap: 24px;
  .nav-item {
    color: #606266;
    font-size: 15px;
    transition: color 0.2s;
    &:hover, &.router-link-active { color: #409eff; }
  }
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  .username { font-size: 14px; color: #303133; }
}
</style>
