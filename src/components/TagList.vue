<template>
  <div class="tag-list">
    <el-tag
      v-for="tag in tags"
      :key="tag"
      size="small"
      :type="type"
      :class="{ clickable }"
      @click="clickable && $emit('select', tag)"
    >
      {{ tag }}
    </el-tag>
  </div>
</template>

<script setup>
defineProps({
  tags: { type: Array, default: () => [] },
  clickable: { type: Boolean, default: true },
  type: { type: String, default: '' }
})

defineEmits(['select'])
</script>

<style lang="scss" scoped>
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  .clickable { cursor: pointer; }
}
</style>
