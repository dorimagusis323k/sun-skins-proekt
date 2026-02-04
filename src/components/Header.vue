<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <router-link to="/" class="logo">
          <i class="fas fa-sun"></i>
          <span>Sun Skins</span>
        </router-link>
        
        <nav class="nav">
          <router-link to="/market" class="nav-link">
            <i class="fas fa-store"></i> Маркет
          </router-link>
          <router-link to="/sell" class="nav-link">
            <i class="fas fa-plus-circle"></i> Продать
          </router-link>
          <router-link to="/profile" class="nav-link">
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
  background: #1e293b;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
  position: sticky;
  top: 0;
  z-index: 100;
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
  gap: 10px;
  font-size: 24px;
  font-weight: 700;
  color: #f97316;
  text-decoration: none;
}

.logo:hover {
  color: #ea580c;
}

.nav {
  display: flex;
  gap: 30px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 6px;
  color: #f1f5f9;
  text-decoration: none;
  transition: all 0.3s;
}

.nav-link:hover {
  background: rgba(255,255,255,0.1);
}

.nav-link.router-link-active {
  background: #f97316;
  color: white;
}
</style>