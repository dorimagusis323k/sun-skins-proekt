<template>
  <div class="market-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">Маркет скинов</h1>
        <p class="page-subtitle">Выбирайте и покупайте скины для CS2</p>
      </div>
      
      <!-- Filters -->
      <div class="filters-card">
        <div class="filters-grid">
          <div class="form-group">
            <label class="form-label">Оружие</label>
            <select class="form-input" v-model="filters.weapon">
              <option value="">Все оружия</option>
              <option value="AK-47">AK-47</option>
              <option value="AWP">AWP</option>
              <option value="M4A4">M4A4</option>
              <option value="M4A1-S">M4A1-S</option>
              <option value="Glock-18">Glock-18</option>
              <option value="USP-S">USP-S</option>
              <option value="Desert Eagle">Desert Eagle</option>
              <option value="Нож">Ножи</option>
              <option value="Перчатки">Перчатки</option>
              <option value="FAMAS">FAMAS</option>
              <option value="Galil AR">Galil AR</option>
              <option value="P90">P90</option>
              <option value="MP7">MP7</option>
              <option value="MP9">MP9</option>
              <option value="MAC-10">MAC-10</option>
              <option value="Nova">Nova</option>
              <option value="XM1014">XM1014</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">Качество</label>
            <select class="form-input" v-model="filters.quality">
              <option value="">Все качества</option>
              <option value="Прямо с завода">Прямо с завода (FN)</option>
              <option value="Фабричное">Фабричное (MW)</option>
              <option value="Закаленное в боях">Закаленное в боях (FT)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Цена до (₽)</label>
            <input 
              type="number" 
              class="form-input" 
              v-model.number="filters.maxPrice" 
              placeholder="Макс. цена"
            >
          </div>

          <div class="form-group">
            <label class="form-label">Поиск</label>
            <input 
              type="text" 
              class="form-input" 
              v-model="filters.search" 
              placeholder="Название скина..."
            >
          </div>
        </div>

        <div class="filters-footer">
          <div class="results-count">
            Найдено: <span class="count">{{ filteredSkins.length }}</span> скинов
          </div>
          <div class="btn btn-sm btn-outline" @click.prevent="resetFilters">
            <i class="fas fa-times"></i> Сбросить фильтры
          </div>
        </div>
      </div>
      
      <!-- Skins Grid -->
      <div class="skins-grid">
        <SkinCard 
          v-for="skin in filteredSkins" 
          :key="skin.id"
          :skin="skin"
          @buy="showBuyAlert"
        />
      </div>

      <!-- Empty state -->
      <div v-if="filteredSkins.length === 0" class="empty-state">
        <div class="empty-icon">
          <i class="fas fa-search"></i>
        </div>
        <h3>Скины не найдены</h3>
        <p>Попробуйте изменить параметры фильтра</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, computed } from 'vue'
import SkinCard from '../components/SkinCard.vue'
import { skins, type Skin } from '../data/skins'

interface Filters {
  weapon: string
  quality: string
  maxPrice: number | null
  search: string
}

export default defineComponent({
  name: 'MarketPage',
  components: { SkinCard },
  setup() {
    const filters = reactive<Filters>({
      weapon: '',
      quality: '',
      maxPrice: null,
      search: ''
    })

    const filteredSkins = computed(() => {
      let result = [...skins]

      if (filters.weapon) {
        result = result.filter(skin => skin.weapon === filters.weapon)
      }

      if (filters.quality) {
        result = result.filter(skin => skin.quality === filters.quality)
      }

      if (filters.maxPrice) {
        result = result.filter(skin => skin.price <= filters.maxPrice!)
      }

      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        result = result.filter(skin => 
          skin.name.toLowerCase().includes(searchLower) ||
          skin.weapon.toLowerCase().includes(searchLower)
        )
      }

      return result
    })

    const showBuyAlert = () => {
      alert('Функция покупки временно недоступна (заглушка)')
    }

    const resetFilters = () => {
      filters.weapon = ''
      filters.quality = ''
      filters.maxPrice = null
      filters.search = ''
    }

    return {
      skins,
      filters,
      filteredSkins,
      showBuyAlert,
      resetFilters
    }
  }
})
</script>

<style scoped>
.market-page {
  min-height: calc(100vh - 140px);
  padding: 40px 0;
  background-image: url('https://cdn.cloudflare.steamstatic.com/apps/csgo/images/steam_banner.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  position: relative;
}

.market-page::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.8) 100%);
  z-index: -1;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--light);
  margin-bottom: 10px;
}

.page-subtitle {
  font-size: 16px;
  color: var(--gray-light);
}

/* Filters Card */
.filters-card {
  background: var(--dark-light);
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 30px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.filters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.filters-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.results-count {
  font-size: 15px;
  color: var(--gray-light);
}

.results-count .count {
  color: var(--primary);
  font-weight: 600;
  font-size: 18px;
}

/* Skins Grid */
.skins-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 80px 20px;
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
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 15px;
  color: var(--gray-light);
}

/* Responsive */
@media (max-width: 768px) {
  .filters-grid {
    grid-template-columns: 1fr;
  }

  .filters-footer {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }

  .skins-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
  }
}
</style>