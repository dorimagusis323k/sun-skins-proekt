<template>
  <div class="skin-card">
    <div class="skin-image" :style="{ backgroundImage: skinImage ? `url(${skinImage})` : 'none' }">
      <div class="skin-image-placeholder" v-if="!skinImage">
        <i :class="weaponIcon"></i>
      </div>
      <div class="skin-rarity" :class="rarityClass"></div>
    </div>
    <div class="skin-info">
      <div class="skin-name">{{ skin.name }}</div>
      <div class="skin-details">
        <span class="skin-weapon">{{ skin.weapon }}</span>
        <span class="skin-quality" :class="qualityClass">{{ skin.quality }}</span>
      </div>
      <div class="skin-footer">
        <div class="skin-price">{{ formattedPrice }} ₽</div>
        <button class="btn btn-primary" @click="$emit('buy')">
          <i class="fas fa-shopping-cart"></i> Купить
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType, computed } from 'vue'

interface Skin {
  id: number
  name: string
  weapon: string
  quality: string
  price: number
  image?: string
}

export default defineComponent({
  name: 'SkinCard',
  props: {
    skin: {
      type: Object as PropType<Skin>,
      required: true
    }
  },
  emits: ['buy'],
  setup(props) {
    const weaponIcon = computed(() => {
      const weapon = props.skin.weapon.toLowerCase()
      if (weapon.includes('ak')) return 'fas fa-crosshairs'
      if (weapon.includes('awp')) return 'fas fa-bullseye'
      if (weapon.includes('m4')) return 'fas fa-gun'
      if (weapon.includes('glock')) return 'fas fa-dot-circle'
      if (weapon.includes('usp')) return 'fas fa-crosshairs'
      if (weapon.includes('desert') || weapon.includes('eagle')) return 'fas fa-dot-circle'
      if (weapon.includes('нож') || weapon.includes('knife')) return 'fas fa-khanda'
      if (weapon.includes('перчатк') || weapon.includes('gloves')) return 'fas fa-hand-paper'
      if (weapon.includes('p90') || weapon.includes('mp') || weapon.includes('mac')) return 'fas fa-subway'
      if (weapon.includes('nova') || weapon.includes('xm1014') || weapon.includes('sawed') || weapon.includes('mag')) return 'fas fa-shield-alt'
      if (weapon.includes('negev') || weapon.includes('m249')) return 'fas fa-broadcast-tower'
      if (weapon.includes('famas') || weapon.includes('galil') || weapon.includes('sg')) return 'fas fa-gun'
      return 'fas fa-gun'
    })

    const skinImage = computed(() => {
      // Сначала проверяем, есть ли изображение в данных скина
      if (props.skin.image) {
        return props.skin.image
      }
      
      // Если нет, используем стандартные изображения
      const skinName = props.skin.name.toLowerCase()
      if (skinName.includes('красная линия')) return 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV092lnYmGmOHLPr7Vn35cpsQm2LnD9932ilDl_hJvMW_7LY6QcVU4aFvW-Fm9x-u6g8O8vM7XiSw0gqQ8bSw/360fx360f'
      if (skinName.includes('драгон лор')) return 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot621FAR17PLfYQJD_9W7m5a0mvLwOq7c2D1SvpYgj-rF992mjQO3-hBqMWj7J46WclI4Y13W-Fm8xO-6g8O8vM7Kz3s1siVz4X7D30vg-0jL_0s/360fx360f'
      if (skinName.includes('водная стихия')) return 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgposbaqKAxf0v73fi9D4uO6nYeHg-L3DLbUkmJe5tpwhgYMsqZz3qW6qRc-ZmD7JY6QJgM4aFqE-Fm9xO-6g8O8vM7XiSw0X_2hKSw/360fx360f'
      if (skinName.includes('кактус')) return 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpou-6kejhz2v_Nfz5H_uO1n4-0mvLwOq7c2GkHvZMnj-uW8I2t2Q3s_hZvMTr7I46QJgM4YF3W-Fm9xO-6g8O8vM7XiSw0qK08p6c/360fx360f'
      if (skinName.includes('азимов')) return 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV092lnYmGmOHLPr7Vn35cpsQm2LnD9932ilDl_hJvMW_7LY6QcVU4aFvW-Fm9x-u6g8O8vM7XiSw0gqQ8bSw/360fx360f'
      if (skinName.includes('fade') && skinName.includes('karambit')) return 'https://community.cloudflare.steamstatic.com/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpovbSsLwJf0ebcZThS6eO6nYeHg-L3DLbUkmJe5tpwhgYMsqZz3qW6qRc-ZmD7JY6QJgM4aFqE-Fm9xO-6g8O8vM7XiSw0rC88p6c/360fx360f'
      return ''
    })

    const rarityClass = computed(() => {
      const name = props.skin.name.toLowerCase()
      const weapon = props.skin.weapon.toLowerCase()
      if (weapon.includes('нож') || weapon.includes('knife') || name.includes('драгон') || name.includes('медуза') || name.includes('дикий лотос')) return 'rarity-ancient'
      if (weapon.includes('перчатк') || weapon.includes('gloves')) return 'rarity-ancient'
      if (weapon.includes('ak') || weapon.includes('awp') || weapon.includes('m4') || weapon.includes('usp-s') || weapon.includes('desert') || weapon.includes('famas') || weapon.includes('galil')) return 'rarity-classified'
      return 'rarity-restricted'
    })

    const qualityClass = computed(() => {
      const quality = props.skin.quality.toLowerCase()
      if (quality.includes('завода') || quality.includes('factory') || quality.includes('fn')) return 'quality-fn'
      if (quality.includes('боев') || quality.includes('battle') || quality.includes('ft')) return 'quality-ww'
      if (quality.includes('фабричное') || quality.includes('mw')) return 'quality-mw'
      return 'quality-ft'
    })

    const formattedPrice = computed(() => {
      return props.skin.price.toLocaleString('ru-RU')
    })

    return { weaponIcon, skinImage, rarityClass, qualityClass, formattedPrice }
  }
})
</script>

<style scoped>
.skin-card {
  background: var(--dark-light);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.skin-card:hover {
  transform: translateY(-8px);
  border-color: rgba(249, 115, 22, 0.3);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(249, 115, 22, 0.1);
}

.skin-image {
  height: 180px;
  background: linear-gradient(135deg, #334155 0%, #475569 50%, #334155 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background-size: cover;
  background-position: center;
  overflow: hidden;
}

.skin-image::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 60%, #1e293b 100%);
}

.skin-image-placeholder {
  font-size: 50px;
  color: rgba(241, 245, 249, 0.3);
  z-index: 1;
}

.skin-rarity {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;
}

.rarity-ancient {
  background: linear-gradient(90deg, #e4ae39, #ffd700, #e4ae39);
  box-shadow: 0 0 10px rgba(228, 174, 57, 0.5);
}

.rarity-classified {
  background: linear-gradient(90deg, #d32ce6, #eb4bcb);
  box-shadow: 0 0 10px rgba(211, 44, 230, 0.5);
}

.rarity-restricted {
  background: linear-gradient(90deg, #8847ff, #6a0dad);
  box-shadow: 0 0 10px rgba(136, 71, 255, 0.5);
}

.skin-info {
  padding: 18px;
}

.skin-name {
  font-weight: 600;
  font-size: 15px;
  color: var(--light);
  margin-bottom: 8px;
  line-height: 1.4;
  height: 42px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.skin-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.skin-weapon {
  font-size: 13px;
  color: var(--gray);
  background: rgba(100, 116, 139, 0.2);
  padding: 4px 10px;
  border-radius: 4px;
}

.skin-quality {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 500;
}

.quality-fn {
  color: #10b981;
  background: rgba(16, 185, 129, 0.15);
}

.quality-mw {
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.15);
}

.quality-ww {
  color: #6366f1;
  background: rgba(99, 102, 241, 0.15);
}

.quality-ft {
  color: #8b5cf6;
  background: rgba(139, 92, 246, 0.15);
}

.skin-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skin-price {
  color: #10b981;
  font-weight: 700;
  font-size: 20px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-primary {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%);
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(249, 115, 22, 0.4);
}
</style>