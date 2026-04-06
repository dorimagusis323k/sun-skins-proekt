<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div>
          <div class="logo">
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
          </div>
          <p class="footer-description">
            Быстро и безопасно покупайте и продавайте скины для CS2
          </p>
          <div class="social-links">
            <a href="https://t.me/example" target="_blank" rel="noopener noreferrer" class="social-link" title="Telegram">
              <i class="fab fa-telegram"></i>
            </a>
            <a href="https://vk.com/example" target="_blank" rel="noopener noreferrer" class="social-link" title="VKontakte">
              <i class="fab fa-vk"></i>
            </a>
            <a href="mailto:support@sunskins.gg" class="social-link" title="Email">
              <i class="fas fa-envelope"></i>
            </a>
          </div>
        </div>
        
        <div>
          <h4 class="footer-title">Навигация</h4>
          <ul class="footer-links">
            <li><router-link to="/market">Маркет</router-link></li>
            <li><router-link to="/sell">Продать скин</router-link></li>
            <li><router-link to="/profile">Профиль</router-link></li>
            <li><router-link to="/faq">FAQ</router-link></li>
          </ul>
        </div>
        
        <div>
          <h4 class="footer-title">Поддержка</h4>
          <ul class="footer-links">
            <li><router-link to="/faq">Техническая поддержка</router-link></li>
            <li><router-link to="/faq">Пользовательское соглашение</router-link></li>
            <li><router-link to="/faq">Политика конфиденциальности</router-link></li>
            <li><router-link to="/faq">Правила площадки</router-link></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-title">Контакты</h4>
          <ul class="footer-links">
            <li><a href="mailto:support@sunskins.gg">support@sunskins.gg</a></li>
            <li><span>Telegram: @sunskins_support</span></li>
            <li><span>Режим работы: 24/7</span></li>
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
  background: var(--dark);
  padding: 50px 0 20px;
  margin-top: auto;
  position: relative;
  border-top: 1px solid rgba(249, 115, 22, 0.1);
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--primary), transparent);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 40px;
  margin-bottom: 40px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 36px;
  height: 36px;
}

.logo span {
  font-size: 22px;
  font-weight: 700;
  color: var(--primary);
}

.footer-title {
  color: var(--light);
  margin-bottom: 20px;
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.footer-links {
  list-style: none;
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links a,
.footer-links router-link,
.footer-links span {
  color: var(--gray-light);
  text-decoration: none;
  transition: color 0.3s;
  cursor: pointer;
}

.footer-links a:hover,
.footer-links router-link:hover {
  color: var(--primary);
}

.social-links {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--dark-light);
  color: var(--gray-light);
  font-size: 18px;
  transition: all 0.3s;
  text-decoration: none;
}

.social-link:hover {
  background: var(--primary);
  color: white;
  transform: translateY(-3px);
}

.footer-bottom {
  text-align: center;
  color: var(--gray);
  font-size: 14px;
  padding-top: 25px;
  border-top: 1px solid rgba(255,255,255,0.08);
}

.footer-bottom p {
  margin-bottom: 5px;
}

.footer-description {
  color: var(--gray-light);
  margin-top: 15px;
  line-height: 1.7;
  font-size: 14px;
}
</style>