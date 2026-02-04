<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div>
          <div class="logo">
            <i class="fas fa-sun"></i>
            <span>Sun Skins</span>
          </div>
          <p class="footer-description">
            Быстро и безопасно покупайте и продавайте скины из CS2
          </p>
        </div>
        
        <div>
          <h4 class="footer-title">Навигация</h4>
          <ul class="footer-links">
            <li><router-link to="/market">Маркет</router-link></li>
            <li><router-link to="/sell">Продать скин</router-link></li>
            <li><router-link to="/profile">Профиль</router-link></li>
          </ul>
        </div>
        
        <div>
          <h4 class="footer-title">Поддержка</h4>
          <ul class="footer-links">
            <li><a href="#">Помощь</a></li>
            <li><a href="#">Безопасность</a></li>
            <li><a href="#">Правила</a></li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>© 2025–2033 Sun Skins. Все права защищены.</p>
        <p>This site is not affiliated with Valve Corporation.</p>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Footer'
})
</script>

<style scoped>
.footer {
  background: #0f172a;
  padding: 40px 0 20px;
  margin-top: auto;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.footer-title {
  color: #f1f5f9;
  margin-bottom: 15px;
  font-size: 18px;
}

.footer-links {
  list-style: none;
}

.footer-links a {
  color: #94a3b8;
  text-decoration: none;
  display: block;
  margin-bottom: 8px;
}

.footer-links a:hover {
  color: #f97316;
}

.footer-bottom {
  text-align: center;
  color: #64748b;
  font-size: 14px;
  padding-top: 20px;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.footer-description {
  color: #94a3b8;
  margin-top: 10px;
  line-height: 1.6;
}
</style>