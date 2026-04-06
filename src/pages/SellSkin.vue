<template>
  <div class="sell-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">Продать скин</h1>
        <p class="page-subtitle">Выберите скин из инвентаря Steam и установите свою цену</p>
      </div>

      <div class="sell-layout">
        <!-- Left Panel - Skin Selection -->
        <div class="panel panel-left">
          <div class="panel-header">
            <i class="fas fa-box-open"></i>
            <h3>Ваш инвентарь</h3>
          </div>
          
          <div class="search-box">
            <i class="fas fa-search"></i>
            <input 
              type="text" 
              v-model="searchQuery" 
              placeholder="Поиск скина..." 
              class="search-input"
            >
          </div>

          <div class="inventory-grid">
            <div 
              v-for="skin in filteredInventory" 
              :key="skin.id"
              class="inventory-item-wrapper"
              :class="{ selected: selectedSkin?.id === skin.id }"
              @click="selectSkin(skin)"
            >
              <div class="inventory-item">
                <div class="item-image" :style="{ backgroundImage: skin.image ? `url(${skin.image})` : 'none' }">
                  <div class="item-rarity" :class="getRarityClass(skin.rarity)"></div>
                </div>
                <div class="item-info">
                  <div class="item-name">{{ skin.name }}</div>
                  <div class="item-float">Float: {{ skin.float }}</div>
                </div>
                <div class="item-check" v-if="selectedSkin?.id === skin.id">
                  <i class="fas fa-check"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Panel - Sale Form -->
        <div class="panel panel-right">
          <div class="panel-header">
            <i class="fas fa-tags"></i>
            <h3>Настройка продажи</h3>
          </div>

          <div v-if="selectedSkin" class="sale-form">
            <!-- Skin Preview -->
            <div class="skin-preview">
              <div class="preview-image" :style="{ backgroundImage: `url(${selectedSkin.image})` }">
                <div class="preview-overlay"></div>
              </div>
              <div class="preview-info">
                <h2 class="preview-name">{{ selectedSkin.name }}</h2>
                <div class="preview-badges">
                  <span class="badge badge-weapon">{{ selectedSkin.weapon }}</span>
                  <span class="badge badge-quality" :class="getQualityClass(selectedSkin.quality)">
                    {{ selectedSkin.quality }}
                  </span>
                  <span class="badge badge-float">Float: {{ selectedSkin.float }}</span>
                </div>
                <div class="market-price">
                  <span class="price-label">Средняя цена на рынке:</span>
                  <span class="price-value">{{ selectedSkin.marketPrice }} ₽</span>
                </div>
              </div>
            </div>

            <!-- Price Input -->
            <div class="form-section">
              <label class="form-label">
                <i class="fas fa-ruble-sign"></i>
                Ваша цена (₽)
              </label>
              <div class="price-input-wrapper">
                <input 
                  type="number" 
                  v-model.number="price"
                  placeholder="Введите цену"
                  class="price-input"
                  :min="minPrice"
                >
                <div class="price-presets">
                  <button 
                    v-for="preset in pricePresets" 
                    :key="preset.value"
                    class="preset-btn"
                    @click="applyPreset(preset.value)"
                  >
                    {{ preset.label }}
                  </button>
                </div>
              </div>
              <div class="price-comparison" v-if="price && selectedSkin">
                <div class="comparison-item">
                  <span class="comp-label">Цена на рынке:</span>
                  <span class="comp-value">{{ selectedSkin.marketPrice }} ₽</span>
                </div>
                <div class="comparison-item">
                  <span class="comp-label">Ваша цена:</span>
                  <span class="comp-value highlight">{{ price }} ₽</span>
                </div>
                <div class="comparison-item">
                  <span class="comp-label">Разница:</span>
                  <span class="comp-value" :class="priceDiffClass">
                    {{ priceDiff }}%
                  </span>
                </div>
              </div>
            </div>

            <!-- Commission Info -->
            <div class="commission-info">
              <div class="commission-row">
                <span>Комиссия площадки (5%):</span>
                <span class="commission-value">- {{ commission }} ₽</span>
              </div>
              <div class="commission-row total">
                <span>Вы получите:</span>
                <span class="total-value">{{ receiveAmount }} ₽</span>
              </div>
            </div>

            <!-- Submit Button -->
            <button class="btn-submit" @click="submitSale" :disabled="!price || price < minPrice">
              <i class="fas fa-check-circle"></i>
              Выставить на продажу
            </button>

            <p class="form-hint">
              <i class="fas fa-info-circle"></i>
              Скин будет заблокирован до момента продажи или отмены объявления
            </p>
          </div>

          <div v-else class="no-selection">
            <div class="no-selection-icon">
              <i class="fas fa-hand-pointer"></i>
            </div>
            <h3>Выберите скин</h3>
            <p>Кликните на скин в инвентаре слева, чтобы начать продажу</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue'
import { skins } from '../data/skins'

interface Skin {
  id: number
  name: string
  weapon: string
  quality: string
  float: number
  rarity: string
  marketPrice: number
  image: string
}

export default defineComponent({
  name: 'SellSkinPage',
  setup() {
    const searchQuery = ref('')
    const selectedSkin = ref<Skin | null>(null)
    const price = ref<number | null>(null)

    // Используем скины из базы данных и добавляем недостающие поля
    const inventory = ref<Skin[]>(skins.map((skin, index) => ({
      id: skin.id,
      name: skin.name,
      weapon: skin.weapon,
      quality: skin.quality,
      float: Math.random() * 0.3, // Случайный float от 0 до 0.3
      rarity: skin.weapon.includes('Нож') || skin.weapon.includes('Перчатки') || 
              skin.name.includes('Драгон') || skin.name.includes('Фейд') ? 'ancient' : 
              skin.weapon.includes('AK') || skin.weapon.includes('AWP') || skin.weapon.includes('M4') ? 'classified' : 'restricted',
      marketPrice: skin.price,
      image: skin.image || ''
    })))

    const filteredInventory = computed(() => {
      if (!searchQuery.value) return inventory.value
      return inventory.value.filter(skin => 
        skin.name.toLowerCase().includes(searchQuery.value.toLowerCase())
      )
    })

    const minPrice = computed(() => {
      if (!selectedSkin.value) return 0
      return Math.floor(selectedSkin.value.marketPrice * 0.5)
    })

    const commission = computed(() => {
      if (!price.value) return 0
      return Math.floor(price.value * 0.05)
    })

    const receiveAmount = computed(() => {
      if (!price.value) return 0
      return price.value - commission.value
    })

    const priceDiff = computed(() => {
      if (!price.value || !selectedSkin.value) return 0
      return Math.round(((price.value - selectedSkin.value.marketPrice) / selectedSkin.value.marketPrice) * 100)
    })

    const priceDiffClass = computed(() => {
      if (!priceDiff.value) return ''
      return priceDiff.value > 0 ? 'diff-high' : priceDiff.value < 0 ? 'diff-low' : ''
    })

    const pricePresets = [
      { label: '-10%', value: 0.9 },
      { label: 'Рынок', value: 1.0 },
      { label: '+10%', value: 1.1 },
      { label: '+25%', value: 1.25 }
    ]

    const selectSkin = (skin: Skin) => {
      selectedSkin.value = skin
      price.value = skin.marketPrice
    }

    const applyPreset = (multiplier: number) => {
      if (selectedSkin.value) {
        price.value = Math.floor(selectedSkin.value.marketPrice * multiplier)
      }
    }

    const getRarityClass = (rarity: string) => {
      const map: Record<string, string> = {
        ancient: 'rarity-ancient',
        classified: 'rarity-classified',
        restricted: 'rarity-restricted',
        milspec: 'rarity-milspec'
      }
      return map[rarity] || ''
    }

    const getQualityClass = (quality: string) => {
      const q = quality.toLowerCase()
      if (q.includes('завода')) return 'quality-fn'
      if (q.includes('боев')) return 'quality-ww'
      return 'quality-ft'
    }

    const submitSale = () => {
      if (!selectedSkin.value || !price.value) return
      alert(`Скин "${selectedSkin.value.name}" выставлен на продажу за ${price.value}₽\nВы получите: ${receiveAmount.value}₽`)
      selectedSkin.value = null
      price.value = null
    }

    return {
      searchQuery,
      selectedSkin,
      price,
      inventory,
      filteredInventory,
      minPrice,
      commission,
      receiveAmount,
      priceDiff,
      priceDiffClass,
      pricePresets,
      selectSkin,
      applyPreset,
      getRarityClass,
      getQualityClass,
      submitSale
    }
  }
})
</script>

<style scoped>
.sell-page {
  min-height: calc(100vh - 140px);
  padding: 40px 0;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: #f1f5f9;
  margin-bottom: 10px;
}

.page-subtitle {
  font-size: 16px;
  color: #64748b;
}

/* Layout */
.sell-layout {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 30px;
  min-height: 600px;
}

/* Panels */
.panel {
  background: #1e293b;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.panel-header i {
  font-size: 20px;
  color: #f97316;
}

.panel-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #f1f5f9;
}

/* Left Panel - Inventory */
.panel-left {
  display: flex;
  flex-direction: column;
}

.search-box {
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  position: relative;
}

.search-box i {
  position: absolute;
  left: 36px;
  top: 50%;
  transform: translateY(-50%);
  color: #64748b;
}

.search-input {
  width: 100%;
  padding: 12px 12px 12px 40px;
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  color: #f1f5f9;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: #f97316;
}

.search-input::placeholder {
  color: #64748b;
}

.inventory-grid {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.inventory-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  background: #0f172a;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
}

.inventory-item:hover {
  border-color: rgba(249, 115, 22, 0.3);
  background: rgba(15, 23, 42, 0.8);
}

.inventory-item.selected {
  border-color: #f97316;
  background: rgba(249, 115, 22, 0.1);
}

.item-image {
  width: 60px;
  height: 50px;
  background: linear-gradient(135deg, #334155, #475569);
  border-radius: 8px;
  background-size: cover;
  background-position: center;
  position: relative;
  flex-shrink: 0;
}

.item-rarity {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: 0 0 8px 8px;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-name {
  font-size: 13px;
  font-weight: 500;
  color: #f1f5f9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-float {
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
}

.item-check {
  width: 24px;
  height: 24px;
  background: #f97316;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  flex-shrink: 0;
}

/* Right Panel - Sale Form */
.panel-right {
  padding: 24px;
}

.sale-form {
  max-width: 600px;
}

/* Skin Preview */
.skin-preview {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  padding: 24px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  border-radius: 16px;
  border: 1px solid rgba(249, 115, 22, 0.15);
}

.preview-image {
  width: 200px;
  height: 160px;
  background: linear-gradient(135deg, #334155, #475569);
  border-radius: 12px;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  flex-shrink: 0;
}

.preview-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, transparent 60%, rgba(15, 23, 42, 0.8));
  border-radius: 12px;
}

.preview-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.preview-name {
  font-size: 22px;
  font-weight: 700;
  color: #f1f5f9;
  margin-bottom: 12px;
  line-height: 1.3;
}

.preview-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.badge {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.badge-weapon {
  background: rgba(100, 116, 139, 0.2);
  color: #94a3b8;
}

.badge-quality.quality-fn {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.badge-quality.quality-ww {
  background: rgba(99, 102, 241, 0.15);
  color: #6366f1;
}

.badge-quality.quality-ft {
  background: rgba(59, 130, 246, 0.15);
  color: #3b82f6;
}

.badge-float {
  background: rgba(249, 115, 22, 0.15);
  color: #f97316;
}

.market-price {
  display: flex;
  align-items: center;
  gap: 10px;
}

.price-label {
  font-size: 14px;
  color: #64748b;
}

.price-value {
  font-size: 18px;
  font-weight: 700;
  color: #10b981;
}

/* Form Section */
.form-section {
  margin-bottom: 24px;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 500;
  color: #f1f5f9;
  margin-bottom: 12px;
}

.form-label i {
  color: #f97316;
}

.price-input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.price-input {
  width: 100%;
  padding: 16px 20px;
  background: #0f172a;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: #f1f5f9;
  font-size: 24px;
  font-weight: 600;
}

.price-input:focus {
  outline: none;
  border-color: #f97316;
}

.price-input::placeholder {
  color: #64748b;
  font-weight: 400;
}

.price-presets {
  display: flex;
  gap: 10px;
}

.preset-btn {
  flex: 1;
  padding: 10px;
  background: rgba(249, 115, 22, 0.1);
  border: 1px solid rgba(249, 115, 22, 0.3);
  border-radius: 8px;
  color: #f97316;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.preset-btn:hover {
  background: rgba(249, 115, 22, 0.2);
  border-color: #f97316;
}

/* Price Comparison */
.price-comparison {
  margin-top: 16px;
  padding: 16px;
  background: rgba(15, 23, 42, 0.5);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.comparison-item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.comp-label {
  color: #64748b;
}

.comp-value {
  font-weight: 600;
  color: #f1f5f9;
}

.comp-value.highlight {
  color: #f97316;
}

.diff-high {
  color: #ef4444 !important;
}

.diff-low {
  color: #10b981 !important;
}

/* Commission Info */
.commission-info {
  margin: 24px 0;
  padding: 20px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(15, 23, 42, 0.5) 100%);
  border-radius: 12px;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.commission-row {
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  color: #94a3b8;
  margin-bottom: 10px;
}

.commission-row:last-child {
  margin-bottom: 0;
}

.commission-value {
  color: #ef4444;
  font-weight: 500;
}

.commission-row.total {
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 17px;
  font-weight: 600;
}

.total-value {
  color: #10b981;
  font-size: 22px;
  font-weight: 700;
}

/* Submit Button */
.btn-submit {
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(249, 115, 22, 0.4);
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.form-hint {
  margin-top: 16px;
  font-size: 13px;
  color: #64748b;
  text-align: center;
}

.form-hint i {
  margin-right: 6px;
}

/* No Selection */
.no-selection {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  padding: 60px 20px;
}

.no-selection-icon {
  width: 100px;
  height: 100px;
  background: rgba(249, 115, 22, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.no-selection-icon i {
  font-size: 40px;
  color: #f97316;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.no-selection h3 {
  font-size: 22px;
  font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 8px;
}

.no-selection p {
  font-size: 15px;
  color: #64748b;
}

/* Rarity Colors */
.rarity-ancient { background: linear-gradient(90deg, #e4ae39, #ffd700); }
.rarity-classified { background: linear-gradient(90deg, #d32ce6, #eb4bcb); }
.rarity-restricted { background: linear-gradient(90deg, #8847ff, #6a0dad); }
.rarity-milspec { background: linear-gradient(90deg, #4b69ff, #3b4fd4); }

/* Responsive */
@media (max-width: 900px) {
  .sell-layout {
    grid-template-columns: 1fr;
  }

  .inventory-grid {
    max-height: 300px;
  }

  .skin-preview {
    flex-direction: column;
  }

  .preview-image {
    width: 100%;
    height: 200px;
  }
}
</style>