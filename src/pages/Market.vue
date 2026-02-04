<template>
  <div class="container">
    <h1 class="page-title">Маркет скинов</h1>
    <p class="page-subtitle">Выбирайте и покупайте скины для CS2</p>
    
    <div class="card" style="margin-bottom: 30px;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
        <div class="form-group">
          <label class="form-label">Оружие</label>
          <select class="form-input" v-model="filters.weapon">
            <option value="">Все</option>
            <option value="AK-47">AK-47</option>
            <option value="AWP">AWP</option>
            <option value="M4A4">M4A4</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Качество</label>
          <select class="form-input" v-model="filters.quality">
            <option value="">Все</option>
            <option value="Фабричное">Фабричное</option>
            <option value="Прямо с завода">Прямо с завода</option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="skins-grid">
      <SkinCard 
        v-for="skin in skins" 
        :key="skin.id"
        :skin="skin"
        @buy="showBuyAlert"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from 'vue'
import SkinCard from '../components/SkinCard.vue'

interface Skin {
  id: number
  name: string
  weapon: string
  quality: string
  price: string
}

interface Filters {
  weapon: string
  quality: string
}

export default defineComponent({
  name: 'MarketPage',
  components: { SkinCard },
  setup() {
    const skins = ref<Skin[]>([
      { id: 1, name: 'AK-47 | Красная линия', weapon: 'AK-47', quality: 'Прямо с завода', price: '1,500' },
      { id: 2, name: 'AWP | Драгон Лор', weapon: 'AWP', quality: 'Закаленное в боях', price: '8,500' },
      { id: 3, name: 'Glock-18 | Водная стихия', weapon: 'Glock', quality: 'Фабричное', price: '850' },
      { id: 4, name: 'M4A4 | Кактус в горшке', weapon: 'M4A4', quality: 'Прямо с завода', price: '3,200' },
    ])

    const filters = reactive<Filters>({
      weapon: '',
      quality: ''
    })

    const showBuyAlert = () => {
      alert('Покупка скина (заглушка)')
    }

    return {
      skins,
      filters,
      showBuyAlert
    }
  }
})
</script>

<style scoped>
.page-title {
  font-size: 32px;
  margin-bottom: 10px;
}

.page-subtitle {
  color: #64748b;
  margin-bottom: 30px;
}

.card {
  background: #1e293b;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  color: #f1f5f9;
}

.form-input {
  width: 100%;
  padding: 10px;
  background: #0f172a;
  border: 2px solid #64748b;
  border-radius: 6px;
  color: #f1f5f9;
}

.form-input:focus {
  outline: none;
  border-color: #f97316;
}

.skins-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 30px;
}
</style>