<template>
  <div class="skin-card">
    <div class="skin-image">
      <i class="fas fa-gun"></i>
    </div>
    <div class="skin-info">
      <div class="skin-name">{{ skin.name }}</div>
      <div class="skin-details">
        <span>{{ skin.weapon }}</span>
        <span>{{ skin.quality }}</span>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div class="skin-price">{{ skin.price }} ₽</div>
        <button class="btn btn-primary" @click="$emit('buy')">
          Купить
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'

interface Skin {
  id: number
  name: string
  weapon: string
  quality: string
  price: string
}

export default defineComponent({
  name: 'SkinCard',
  props: {
    skin: {
      type: Object as PropType<Skin>,
      required: true
    }
  },
  emits: ['buy']
})
</script>

<style scoped>
.skin-card {
  background: #1e293b;
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.3s;
}

.skin-card:hover {
  transform: translateY(-5px);
}

.skin-image {
  height: 150px;
  background: linear-gradient(45deg, #334155, #475569);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f1f5f9;
  font-size: 40px;
}

.skin-info {
  padding: 15px;
}

.skin-name {
  font-weight: 600;
  margin-bottom: 5px;
}

.skin-details {
  display: flex;
  justify-content: space-between;
  color: #64748b;
  font-size: 14px;
  margin-bottom: 10px;
}

.skin-price {
  color: #10b981;
  font-weight: 700;
  font-size: 18px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-primary {
  background: #f97316;
  color: white;
}

.btn-primary:hover {
  background: #ea580c;
}
</style>