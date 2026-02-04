<template>
  <div class="container">
    <h1 class="page-title">Мой профиль</h1>
    
    <div class="tabs">
      <button 
        v-for="tab in tabs" 
        :key="tab.id"
        :class="['tab', { active: activeTab === tab.id }]"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>
    
    <div class="card">
      <div v-if="activeTab === 'inventory'">
        <h3 style="margin-bottom: 20px;">Инвентарь</h3>
        <div class="empty-state" v-if="inventory.length === 0">
          <i class="fas fa-box-open"></i>
          <h3>Инвентарь пуст</h3>
          <p>Здесь будут отображаться ваши скины</p>
          <router-link to="/market" class="btn btn-primary" style="margin-top: 20px;">
            <i class="fas fa-store"></i> Купить скины
          </router-link>
        </div>
      </div>
      
      <div v-if="activeTab === 'deals'">
        <h3 style="margin-bottom: 20px;">Мои сделки</h3>
        <div class="empty-state" v-if="deals.length === 0">
          <i class="fas fa-exchange-alt"></i>
          <h3>Нет сделок</h3>
          <p>Здесь будет история ваших покупок и продаж</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

interface Tab {
  id: string
  label: string
}

export default defineComponent({
  name: 'ProfilePage',
  setup() {
    const activeTab = ref('inventory')
    
    const tabs: Tab[] = [
      { id: 'inventory', label: 'Инвентарь' },
      { id: 'deals', label: 'Сделки' }
    ]

    const inventory = ref([])
    const deals = ref([])

    return {
      activeTab,
      tabs,
      inventory,
      deals
    }
  }
})
</script>

<style scoped>
.tabs {
  display: flex;
  gap: 10px;
  border-bottom: 2px solid #1e293b;
  margin-bottom: 20px;
}

.tab {
  padding: 10px 20px;
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  border-bottom: 3px solid transparent;
}

.tab.active {
  color: #f97316;
  border-bottom-color: #f97316;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #64748b;
}

.empty-state i {
  font-size: 48px;
  margin-bottom: 20px;
  color: #64748b;
}

.empty-state h3 {
  color: #f1f5f9;
  margin-bottom: 10px;
}
</style>