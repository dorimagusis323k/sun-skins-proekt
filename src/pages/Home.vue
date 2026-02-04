<template>
  <div class="container">
    <div style="text-align: center; padding: 60px 0;">
      <h1 style="font-size: 48px; color: #f97316; margin-bottom: 20px;">
        Sun Skins
      </h1>
      <p style="font-size: 20px; color: #64748b; margin-bottom: 30px;">
        Площадка для быстрой и безопасной торговли скинами CS2
      </p>
      <div style="display: flex; gap: 20px; justify-content: center; margin-top: 40px;">
        <router-link to="/market" class="btn btn-primary" style="padding: 15px 30px;">
          <i class="fas fa-store"></i> Перейти в маркет
        </router-link>
        <router-link to="/sell" class="btn btn-primary" style="padding: 15px 30px;">
          <i class="fas fa-plus-circle"></i> Продать скин
        </router-link>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'HomePage'
})
</script>