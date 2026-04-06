<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">
            <span class="hero-title-main">Sun Skins</span>
            <span class="hero-title-sub">Торговая площадка скинов CS2</span>
          </h1>
          <p class="hero-description">
            Быстро, безопасно и выгодно покупайте и продавайте скины для Counter-Strike 2. 
            Моментальные сделки, низкие комиссии и круглосуточная поддержка.
          </p>
          <div class="hero-buttons">
            <router-link to="/market" class="btn btn-primary btn-lg">
              <i class="fas fa-store"></i> Перейти в маркет
            </router-link>
            <router-link to="/sell" class="btn btn-outline btn-lg">
              <i class="fas fa-plus-circle"></i> Продать скин
            </router-link>
          </div>
          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-value">10K+</span>
              <span class="stat-label">скинов в наличии</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">50K+</span>
              <span class="stat-label">довольных клиентов</span>
            </div>
            <div class="stat-item">
              <span class="stat-value">24/7</span>
              <span class="stat-label">поддержка</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Advantages Section -->
    <section class="advantages">
      <div class="container">
        <h2 class="section-title">Почему выбирают нас</h2>
        <p class="section-subtitle">Наши преимущества делают торговлю скинами простой и выгодной</p>
        
        <div class="advantages-grid">
          <div class="advantage-card">
            <div class="advantage-icon">
              <i class="fas fa-bolt"></i>
            </div>
            <h3>Моментальные сделки</h3>
            <p>Покупка и продажа скинов происходит автоматически без задержек. Получите скин или деньги сразу после подтверждения сделки.</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon">
              <i class="fas fa-shield-alt"></i>
            </div>
            <h3>Безопасность</h3>
            <p>Используем современные методы защиты данных и безопасное соединение. Ваши данные под надёжной защитой.</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon">
              <i class="fas fa-percent"></i>
            </div>
            <h3>Низкая комиссия</h3>
            <p>Одна из самых низких комиссий на рынке. Вы получаете больше денег за свои скины по сравнению с конкурентами.</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon">
              <i class="fas fa-headset"></i>
            </div>
            <h3>Поддержка 24/7</h3>
            <p>Наша команда поддержки всегда готова помочь вам в любое время суток. Отвечаем в течение 5 минут.</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon">
              <i class="fas fa-globe"></i>
            </div>
            <h3>Большой выбор</h3>
            <p>Тысячи скинов в наличии: от бюджетных до редких и коллекционных. Находите именно то, что ищете.</p>
          </div>

          <div class="advantage-card">
            <div class="advantage-icon">
              <i class="fas fa-wallet"></i>
            </div>
            <h3>Удобные платежи</h3>
            <p>Принимаем различные способы оплаты: банковские карты, электронные кошельки, криптовалюты.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>Готовы начать?</h2>
          <p>Присоединяйтесь к тысячам игроков, которые уже торгуют на Sun Skins</p>
          <router-link to="/market" class="btn btn-primary btn-lg">
            <i class="fas fa-arrow-right"></i> Смотреть каталог
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'HomePage'
})
</script>

<style scoped>
.home-page {
  position: relative;
  background-image: url('./assets/images/home/S600xU_2x.webp');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  position: relative;
}

.home-page::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.8) 100%);
  z-index: -1;
}

/* Hero Section */
.hero {
  position: relative;
  padding: 80px 0 100px;
  overflow: hidden;
  background-image: url('https://cdn.cloudflare.steamstatic.com/apps/csgo/images/steam_banner.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(ellipse at 30% 50%, rgba(249, 115, 22, 0.3) 0%, transparent 50%),
    radial-gradient(ellipse at 70% 50%, rgba(234, 88, 12, 0.2) 0%, transparent 50%),
    linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%);
  z-index: -1;
}

.hero-content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  margin-bottom: 20px;
}

.hero-title-main {
  display: block;
  font-size: 64px;
  font-weight: 800;
  background: linear-gradient(135deg, #f97316 0%, #fbbf24 50%, #f97316 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: none;
  filter: drop-shadow(0 0 40px rgba(249, 115, 22, 0.3));
  margin-bottom: 10px;
}

.hero-title-sub {
  display: block;
  font-size: 28px;
  color: var(--light);
  font-weight: 500;
}

.hero-description {
  font-size: 18px;
  color: var(--gray-light);
  line-height: 1.7;
  margin-bottom: 40px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 50px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
  border: none;
  cursor: pointer;
}

.btn-lg {
  padding: 16px 36px;
  font-size: 18px;
}

.btn-primary {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
  color: white;
  box-shadow: 0 4px 20px rgba(249, 115, 22, 0.4);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 30px rgba(249, 115, 22, 0.5);
}

.btn-outline {
  background: transparent;
  color: var(--primary);
  border: 2px solid var(--primary);
}

.btn-outline:hover {
  background: rgba(249, 115, 22, 0.1);
  transform: translateY(-3px);
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 60px;
}

.stat-item {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 36px;
  font-weight: 700;
  color: var(--primary);
}

.stat-label {
  font-size: 14px;
  color: var(--gray);
}

/* Advantages Section */
.advantages {
  padding: 80px 0;
  background: rgba(15, 23, 42, 0.5);
}

.section-title {
  text-align: center;
  font-size: 40px;
  font-weight: 700;
  color: var(--light);
  margin-bottom: 15px;
}

.section-subtitle {
  text-align: center;
  font-size: 18px;
  color: var(--gray);
  margin-bottom: 50px;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
}

.advantage-card {
  background: var(--dark-light);
  border-radius: 16px;
  padding: 35px;
  text-align: center;
  transition: all 0.3s;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.advantage-card:hover {
  transform: translateY(-8px);
  border-color: rgba(249, 115, 22, 0.3);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.advantage-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 25px;
  background: linear-gradient(135deg, rgba(249, 115, 22, 0.2) 0%, rgba(234, 88, 12, 0.1) 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: var(--primary);
}

.advantage-card h3 {
  font-size: 22px;
  font-weight: 600;
  color: var(--light);
  margin-bottom: 15px;
}

.advantage-card p {
  font-size: 15px;
  color: var(--gray-light);
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  padding: 80px 0;
}

.cta-content {
  text-align: center;
  background: linear-gradient(135deg, var(--dark-light) 0%, var(--dark) 100%);
  border-radius: 24px;
  padding: 60px 40px;
  border: 1px solid rgba(249, 115, 22, 0.2);
}

.cta-content h2 {
  font-size: 36px;
  font-weight: 700;
  color: var(--light);
  margin-bottom: 15px;
}

.cta-content p {
  font-size: 18px;
  color: var(--gray-light);
  margin-bottom: 30px;
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    padding: 60px 0 80px;
  }

  .hero-title-main {
    font-size: 42px;
  }

  .hero-title-sub {
    font-size: 22px;
  }

  .hero-description {
    font-size: 16px;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .hero-stats {
    flex-direction: column;
    gap: 30px;
  }

  .section-title {
    font-size: 32px;
  }

  .advantages-grid {
    grid-template-columns: 1fr;
  }

  .cta-content h2 {
    font-size: 28px;
  }
}
</style>