<template>
  <div class="profile-page">
    <div class="container">
      <!-- Profile Header -->
      <div class="profile-header">
        <div class="avatar">
          <i class="fas fa-user"></i>
        </div>
        <div class="profile-info">
          <h1 class="profile-name">Гость</h1>
          <p class="profile-email">Войдите через Steam для доступа к профилю</p>
        </div>
        <div class="profile-stats">
          <div class="stat">
            <span class="stat-value">0</span>
            <span class="stat-label">Скины</span>
          </div>
          <div class="stat">
            <span class="stat-value">0</span>
            <span class="stat-label">Сделки</span>
          </div>
          <div class="stat">
            <span class="stat-value">0 ₽</span>
            <span class="stat-label">Баланс</span>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button 
          v-for="tab in tabs" 
          :key="tab.id"
          :class="['tab', { active: activeTab === tab.id }]"
          @click="activeTab = tab.id"
        >
          <i :class="tab.icon"></i>
          {{ tab.label }}
        </button>
      </div>
      
      <!-- Tab Content -->
      <div class="card">
        <div v-if="activeTab === 'inventory'">
          <div class="section-header">
            <h3><i class="fas fa-box-open"></i> Инвентарь</h3>
          </div>
          <div class="empty-state" v-if="inventory.length === 0">
            <div class="empty-icon">
              <i class="fas fa-box-open"></i>
            </div>
            <h3>Инвентарь пуст</h3>
            <p>Здесь будут отображаться ваши скины после покупки</p>
            <router-link to="/market" class="btn btn-primary" style="margin-top: 20px;">
              <i class="fas fa-store"></i> Перейти в маркет
            </router-link>
          </div>
        </div>
        
        <div v-if="activeTab === 'deals'">
          <div class="section-header">
            <h3><i class="fas fa-exchange-alt"></i> Мои сделки</h3>
          </div>
          <div class="empty-state" v-if="deals.length === 0">
            <div class="empty-icon">
              <i class="fas fa-history"></i>
            </div>
            <h3>Нет сделок</h3>
            <p>Здесь будет история ваших покупок и продаж</p>
          </div>
        </div>

        <div v-if="activeTab === 'settings'">
          <div class="section-header">
            <h3><i class="fas fa-cog"></i> Настройки</h3>
          </div>
          <div class="settings-section">
            <div class="setting-item">
              <div class="setting-info">
                <h4>Уведомления</h4>
                <p>Получать уведомления о новых сделках</p>
              </div>
              <div class="toggle">
                <input type="checkbox" id="notifications" checked>
                <label for="notifications"></label>
              </div>
            </div>
            <div class="setting-item">
              <div class="setting-info">
                <h4>Двухфакторная аутентификация</h4>
                <p>Повышенная безопасность аккаунта</p>
              </div>
              <button class="btn btn-sm btn-outline">Включить</button>
            </div>
            <div class="setting-item">
              <div class="setting-info">
                <h4>Сменить пароль</h4>
                <p>Регулярно обновляйте пароль для безопасности</p>
              </div>
              <button class="btn btn-sm btn-outline">Изменить</button>
            </div>
          </div>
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
  icon: string
}

export default defineComponent({
  name: 'ProfilePage',
  setup() {
    const activeTab = ref('inventory')
    
    const tabs: Tab[] = [
      { id: 'inventory', label: 'Инвентарь', icon: 'fas fa-box-open' },
      { id: 'deals', label: 'Сделки', icon: 'fas fa-exchange-alt' },
      { id: 'settings', label: 'Настройки', icon: 'fas fa-cog' }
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
.profile-page {
  min-height: calc(100vh - 140px);
  padding: 40px 0;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 30px;
  background: var(--dark-light);
  border-radius: 16px;
  margin-bottom: 30px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  color: white;
  flex-shrink: 0;
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 28px;
  font-weight: 700;
  color: var(--light);
  margin-bottom: 4px;
}

.profile-email {
  font-size: 14px;
  color: var(--gray);
}

.profile-stats {
  display: flex;
  gap: 30px;
}

.profile-stats .stat {
  text-align: center;
  padding: 10px 20px;
  background: rgba(249, 115, 22, 0.1);
  border-radius: 12px;
}

.profile-stats .stat-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: var(--primary);
}

.profile-stats .stat-label {
  font-size: 12px;
  color: var(--gray);
}

.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--dark-light);
  border: none;
  color: var(--gray-light);
  cursor: pointer;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.3s;
}

.tab:hover {
  background: rgba(249, 115, 22, 0.1);
  color: var(--primary);
}

.tab.active {
  background: rgba(249, 115, 22, 0.15);
  color: var(--primary);
}

.card {
  background: var(--dark-light);
  border-radius: 16px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.section-header {
  margin-bottom: 24px;
}

.section-header h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 600;
  color: var(--light);
}

.section-header h3 i {
  color: var(--primary);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 24px;
  background: rgba(249, 115, 22, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-icon i {
  font-size: 36px;
  color: var(--primary);
}

.empty-state h3 {
  font-size: 22px;
  font-weight: 600;
  color: var(--light);
  margin-bottom: 10px;
}

.empty-state p {
  font-size: 15px;
  color: var(--gray);
  margin-bottom: 0;
}

/* Settings */
.settings-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: var(--dark);
  border-radius: 12px;
}

.setting-info h4 {
  font-size: 16px;
  font-weight: 600;
  color: var(--light);
  margin-bottom: 4px;
}

.setting-info p {
  font-size: 13px;
  color: var(--gray);
}

/* Toggle Switch */
.toggle input {
  display: none;
}

.toggle label {
  display: block;
  width: 50px;
  height: 28px;
  background: var(--dark-lighter);
  border-radius: 14px;
  cursor: pointer;
  position: relative;
  transition: background 0.3s;
}

.toggle label::after {
  content: '';
  position: absolute;
  width: 22px;
  height: 22px;
  background: white;
  border-radius: 50%;
  top: 3px;
  left: 3px;
  transition: transform 0.3s;
}

.toggle input:checked + label {
  background: var(--primary);
}

.toggle input:checked + label::after {
  transform: translateX(22px);
}

/* Responsive */
@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }

  .profile-stats {
    width: 100%;
    justify-content: center;
  }

  .tabs {
    flex-wrap: wrap;
  }

  .tab {
    flex: 1;
    justify-content: center;
    min-width: 120px;
  }

  .setting-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
}
</style>