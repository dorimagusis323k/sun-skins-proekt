<template>
  <div class="container">
    <h1 class="page-title">Продать скин</h1>
    <p class="page-subtitle">Выберите скин из инвентаря и установите цену</p>
    
    <div class="card">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
        <div>
          <h3 style="margin-bottom: 20px;">Форма продажи</h3>
          
          <div class="form-group">
            <label class="form-label">Выберите скин</label>
            <select class="form-input" v-model="selectedSkin">
              <option value="">Выберите скин</option>
              <option value="AK-47 | Красная линия">AK-47 | Красная линия</option>
              <option value="M4A4 | Кактус в горшке">M4A4 | Кактус в горшке</option>
            </select>
          </div>
          
          <div class="form-group">
            <label class="form-label">Цена (₽)</label>
            <input type="text" class="form-input" v-model="price" placeholder="Введите цену">
          </div>
          
          <button class="btn btn-primary" style="width: 100%; padding: 15px;" @click="showSellAlert">
            <i class="fas fa-dollar-sign"></i> Выставить на продажу
          </button>
        </div>
        
        <div>
          <h3 style="margin-bottom: 20px;">Информация о продаже</h3>
          <div style="background: #0f172a; padding: 20px; border-radius: 8px;">
            <div style="margin-bottom: 15px;">
              <div style="color: #64748b; font-size: 14px;">Скин:</div>
              <div style="font-weight: 600;">{{ selectedSkin || 'Не выбран' }}</div>
            </div>
            <div style="margin-bottom: 15px;">
              <div style="color: #64748b; font-size: 14px;">Ваша цена:</div>
              <div style="font-weight: 600;">{{ price || '0' }} ₽</div>
            </div>
            <div>
              <div style="color: #64748b; font-size: 14px;">Вы получите:</div>
              <div style="font-weight: 600; color: #10b981; font-size: 20px;">
                {{ price || '0' }} ₽
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'SellSkinPage',
  setup() {
    const selectedSkin = ref('')
    const price = ref('')

    const showSellAlert = () => {
      if (!selectedSkin.value || !price.value) {
        alert('Заполните все поля')
        return
      }
      alert(`Скин "${selectedSkin.value}" выставлен на продажу за ${price.value}₽ (заглушка)`)
      selectedSkin.value = ''
      price.value = ''
    }

    return {
      selectedSkin,
      price,
      showSellAlert
    }
  }
})
</script>