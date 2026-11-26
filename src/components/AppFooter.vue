<template>
  <footer class="app-footer">
    <div class="container">
      <p>&copy; {{ new Date().getFullYear() }} 轻量博客 - 基于 Vue 3 + Element Plus 构建</p>
    </div>
  </footer>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.app-footer {
  background: #fafafa;
  border-top: 1px solid #e4e7ed;
  padding: 20px 0;
  text-align: center;
  color: #909399;
  font-size: 14px;
}
</style>
