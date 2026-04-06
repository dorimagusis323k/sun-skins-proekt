// Comprehensive skins database with popular items
export interface Skin {
  id: number
  name: string
  weapon: string
  quality: string
  price: number
  image?: string
  float?: number
  rarity?: string
  marketPrice?: number
}

export const skins: Skin[] = [
  // AK-47 Skins
  { id: 1, name: 'AK-47 | Красная линия', weapon: 'AK-47', quality: 'Прямо с завода', price: 1500, image: '/src/assets/images/skins/ak47-redline.png' },
  { id: 2, name: 'AK-47 | Азимов', weapon: 'AK-47', quality: 'Фабричное', price: 2800, image: '/src/assets/images/skins/ak47-azimov.png' },
  { id: 3, name: 'AK-47 | Вулкан', weapon: 'AK-47', quality: 'Прямо с завода', price: 3500, image: '/src/assets/images/skins/ak-47-vulkan.png' },
  { id: 4, name: 'AK-47 | Гиперзверь', weapon: 'AK-47', quality: 'Прямо с завода', price: 1200, image: '/src/assets/images/skins/ak47-гиперзверь.png' },

  // AWP Skins
  { id: 5, name: 'AWP | Драгон Лор', weapon: 'AWP', quality: 'Закаленное в боях', price: 85000, image: '/src/assets/images/skins/awp-dragon-lore.png' },
  { id: 6, name: 'AWP | Азимов', weapon: 'AWP', quality: 'Прямо с завода', price: 4500, image: '/src/assets/images/skins/awp-azimov.png' },
  { id: 7, name: 'AWP | Красная линия', weapon: 'AWP', quality: 'Прямо с завода', price: 2200, image: '/src/assets/images/skins/awp-redline.png' },
  { id: 8, name: 'AWP | Гиперзверь', weapon: 'AWP', quality: 'Фабричное', price: 1100, image: '/src/assets/images/skins/awp-гиперзверь.png' },

  // M4A4 Skins
  { id: 9, name: 'M4A4 | Кактус в горшке', weapon: 'M4A4', quality: 'Прямо с завода', price: 3200, image: '/src/assets/images/skins/m4a4-кактус.png' },
  { id: 10, name: 'M4A4 | Азимов', weapon: 'M4A4', quality: 'Фабричное', price: 2100, image: '/src/assets/images/skins/m4a4-azimov.png' },
  { id: 11, name: 'M4A4 | Гиперзверь', weapon: 'M4A4', quality: 'Прямо с завода', price: 950, image: '/src/assets/images/skins/m4a4-гиперзверь.png' },

  // Glock-18 Skins
  { id: 13, name: 'Glock-18 | Фейд', weapon: 'Glock-18', quality: 'Прямо с завода', price: 12500, image: '/src/assets/images/skins/glock18-fade.png' },

  // Knife Skins
  { id: 18, name: 'Karambit | Fade', weapon: 'Нож', quality: 'Прямо с завода', price: 125000, image: '/src/assets/images/skins/karambit-fade.png' },
  { id: 19, name: 'Karambit | Doppler', weapon: 'Нож', quality: 'Прямо с завода', price: 85000, image: '/src/assets/images/skins/karambit-doppler.png' },
  { id: 20, name: 'M9 Bayonet | Fade', weapon: 'Нож', quality: 'Прямо с завода', price: 95000, image: '/src/assets/images/skins/m9baynet-fade.png' },
  { id: 21, name: 'Butterfly Knife | Fade', weapon: 'Нож', quality: 'Прямо с завода', price: 145000, image: '/src/assets/images/skins/butterfly-fade.png' },
  { id: 22, name: 'Bayonet | Fade', weapon: 'Нож', quality: 'Прямо с завода', price: 45000, image: '/src/assets/images/skins/bayonet-fade.png' },

  // Gloves
  { id: 23, name: 'Sport Gloves | Pandora', weapon: 'Перчатки', quality: 'Прямо с завода', price: 85000, image: '/src/assets/images/skins/gloves-pandora.png' },
  { id: 24, name: 'Driver Gloves | King Snake', weapon: 'Перчатки', quality: 'Прямо с завода', price: 55000, image: '/src/assets/images/skins/gloves-king-snake.png' },
  { id: 25, name: 'Specialist Gloves | Crimson Kimono', weapon: 'Перчатки', quality: 'Прямо с завода', price: 75000, image: '/src/assets/images/skins/gloves-crimson-cimono.png' },
]

export const getFilteredSkins = (weapon: string = '', quality: string = ''): Skin[] => {
  return skins.filter(skin => {
    if (weapon && skin.weapon !== weapon) return false
    if (quality && skin.quality !== quality) return false
    return true
  })
}

export const getSkinById = (id: number): Skin | undefined => {
  return skins.find(skin => skin.id === id)
}