<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <!-- Logo with router-link -->
        <router-link to="/" class="logo">
          <svg class="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="10" fill="#f97316"/>
            <path d="M20 2 L22 14 L20 10 L18 14 Z" fill="#f97316"/>
            <path d="M20 38 L22 26 L20 30 L18 26 Z" fill="#f97316"/>
            <path d="M2 20 L14 22 L10 20 L14 18 Z" fill="#f97316"/>
            <path d="M38 20 L26 22 L30 20 L26 18 Z" fill="#f97316"/>
            <path d="M6 6 L14 14 L12 12 L10 14 L6 6 Z" fill="#ea580c"/>
            <path d="M34 6 L26 14 L28 12 L30 14 L34 6 Z" fill="#ea580c"/>
            <path d="M6 34 L14 26 L12 28 L10 26 L6 34 Z" fill="#ea580c"/>
            <path d="M34 34 L26 26 L28 28 L30 26 L34 34 Z" fill="#ea580c"/>
            <circle cx="20" cy="20" r="6" fill="#fbbf24"/>
          </svg>
          <span>Sun Skins</span>
        </router-link>
        
        <!-- Navigation with router-link -->
        <nav class="nav">
          <router-link to="/market" class="nav-link" active-class="active">
            <i class="fas fa-store"></i> Маркет
          </router-link>
          <router-link to="/sell" class="nav-link" active-class="active">
            <i class="fas fa-plus-circle"></i> Продать
          </router-link>
          <router-link to="/profile" class="nav-link" active-class="active">
            <i class="fas fa-user"></i> Профиль
          </router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Header'
})
</script>

<style scoped>
.header {
  background: var(--dark-light);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(249, 115, 22, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  cursor: pointer;
}

.logo-icon {
  width: 40px;
  height: 40px;
  filter: drop-shadow(0 0 8px rgba(249, 115, 22, 0.5));
}

.logo span {
  font-size: 24px;
  font-weight: 700;
  color: var(--primary);
  text-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
  transition: color 0.3s;
}

.logo:hover span {
  color: var(--primary-dark);
}

.nav {
  display: flex;
  gap: 10px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 8px;
  color: var(--gray-light);
  text-decoration: none;
  transition: all 0.3s;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}

.nav-link:hover {
  background: rgba(249, 115, 22, 0.1);
  color: var(--primary);
}

.nav-link.active {
  background: rgba(249, 115, 22, 0.15);
  color: var(--primary);
}

/* Mobile responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 15px;
  }
  
  .nav {
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .nav-link {
    padding: 8px 14px;
    font-size: 14px;
  }
}
</style>