<template>
  <div class="faq-page">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">Частые вопросы</h1>
        <p class="page-subtitle">Найдите ответы на самые популярные вопросы о работе площадки</p>
      </div>
      
      <div class="faq-container">
        <!-- Buying Section -->
        <div class="faq-section">
          <h2 class="section-title">
            <i class="fas fa-shopping-cart"></i>
            Покупка скинов
          </h2>
          
          <div class="faq-item" v-for="(item, index) in buyingFaqs" :key="index">
            <div class="faq-question" @click="toggleFaq(index, 'buying')">
              <span>{{ item.question }}</span>
              <i :class="openFaq.buying === index ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
            </div>
            <transition name="fade">
              <div class="faq-answer" v-if="openFaq.buying === index">
                {{ item.answer }}
              </div>
            </transition>
          </div>
        </div>

        <!-- Selling Section -->
        <div class="faq-section">
          <h2 class="section-title">
            <i class="fas fa-money-bill-wave"></i>
            Продажа скинов
          </h2>
          
          <div class="faq-item" v-for="(item, index) in sellingFaqs" :key="index">
            <div class="faq-question" @click="toggleFaq(index, 'selling')">
              <span>{{ item.question }}</span>
              <i :class="openFaq.selling === index ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
            </div>
            <transition name="fade">
              <div class="faq-answer" v-if="openFaq.selling === index">
                {{ item.answer }}
              </div>
            </transition>
          </div>
        </div>

        <!-- Payments Section -->
        <div class="faq-section">
          <h2 class="section-title">
            <i class="fas fa-credit-card"></i>
            Платежи
          </h2>
          
          <div class="faq-item" v-for="(item, index) in paymentFaqs" :key="index">
            <div class="faq-question" @click="toggleFaq(index, 'payment')">
              <span>{{ item.question }}</span>
              <i :class="openFaq.payment === index ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
            </div>
            <transition name="fade">
              <div class="faq-answer" v-if="openFaq.payment === index">
                {{ item.answer }}
              </div>
            </transition>
          </div>
        </div>

        <!-- Security Section -->
        <div class="faq-section">
          <h2 class="section-title">
            <i class="fas fa-shield-alt"></i>
            Безопасность
          </h2>
          
          <div class="faq-item" v-for="(item, index) in securityFaqs" :key="index">
            <div class="faq-question" @click="toggleFaq(index, 'security')">
              <span>{{ item.question }}</span>
              <i :class="openFaq.security === index ? 'fas fa-chevron-up' : 'fas fa-chevron-down'"></i>
            </div>
            <transition name="fade">
              <div class="faq-answer" v-if="openFaq.security === index">
                {{ item.answer }}
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- Contact Support -->
      <div class="support-section">
        <div class="support-card">
          <i class="fas fa-headset"></i>
          <h3>Остались вопросы?</h3>
          <p>Наша команда поддержки готова помочь вам 24/7</p>
          <a href="mailto:support@sunskins.gg" class="btn btn-primary">
            <i class="fas fa-envelope"></i> Написать в поддержку
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, ref } from 'vue'

interface FaqItem {
  question: string
  answer: string
}

export default defineComponent({
  name: 'FAQPage',
  setup() {
    const openFaq = reactive({
      buying: -1 as number,
      selling: -1 as number,
      payment: -1 as number,
      security: -1 as number
    })

    const buyingFaqs: FaqItem[] = [
      {
        question: 'Как купить скин?',
        answer: '1. Перейдите в раздел "Маркет"\n2. Выберите понравившийся скин\n3. Нажмите кнопку "Купить"\n4. Выберите удобный способ оплаты\n5. После оплаты скин будет доставлен в ваш инвентарь Steam'
      },
      {
        question: 'Как быстро я получу скин?',
        answer: 'После успешной оплаты скин будет отправлен вам в течение 1-5 минут через нашего торгового бота в Steam.'
      },
      {
        question: 'Можно ли отменить покупку?',
        answer: 'Отмена покупки возможна только в том случае, если скин еще не был отправлен вам. Свяжитесь с поддержкой для решения этого вопроса.'
      }
    ]

    const sellingFaqs: FaqItem[] = [
      {
        question: 'Как продать скин?',
        answer: '1. Перейдите в раздел "Продать"\n2. Авторизуйтесь через Steam\n3. Выберите скин из инвентаря\n4. Установите желаемую цену\n5. Нажмите "Выставить на продажу"'
      },
      {
        question: 'Какая комиссия площадки?',
        answer: 'Комиссия площадки составляет 5% от суммы продажи. Это одна из самых низких комиссий на рынке.'
      },
      {
        question: 'Как быстро я получу деньги?',
        answer: 'После продажи скина деньги зачисляются на ваш баланс мгновенно. Вы можете вывести их на карту, электронный кошелек или использовать для покупки других скинов.'
      }
    ]

    const paymentFaqs: FaqItem[] = [
      {
        question: 'Какие способы оплаты доступны?',
        answer: 'Мы принимаем:\n• Банковские карты (Visa, Mastercard, MIR)\n• Электронные кошельки (Qiwi, YooMoney)\n• Криптовалюты (Bitcoin, USDT, Ethereum)'
      },
      {
        question: 'Как вывести деньги?',
        answer: 'Вывод средств доступен на:\n• Банковские карты\n• Электронные кошельки\n• Криптовалютные кошельки\nМинимальная сумма вывода - 100₽'
      },
      {
        question: 'Безопасно ли оплачивать на сайте?',
        answer: 'Да, мы используем современные протоколы шифрования SSL/TLS. Все платежи обрабатываются через защищенные шлюзы, и мы не храним данные ваших карт.'
      }
    ]

    const securityFaqs: FaqItem[] = [
      {
        question: 'Безопасно ли использовать ваш сайт?',
        answer: 'Да, мы используем современные методы защиты данных, двухфакторную аутентификацию и регулярные аудиты безопасности. Ваши данные под надежной защитой.'
      },
      {
        question: 'Что такое трейд-бан в Steam?',
        answer: 'Трейд-бан - это временное ограничение на обмен предметами в Steam, которое Valve накладывает при смене пароля или других действиях безопасности. В этот период вы не сможете получать скины, но покупка все равно возможна.'
      },
      {
        question: 'Как защитить свой аккаунт?',
        answer: '• Включите двухфакторную аутентификацию\n• Не сообщайте никому свои данные для входа\n• Используйте сложные пароли\n• Регулярно проверяйте историю активности аккаунта'
      }
    ]

    const toggleFaq = (index: number, section: keyof typeof openFaq) => {
      if (openFaq[section] === index) {
        openFaq[section] = -1
      } else {
        openFaq[section] = index
      }
    }

    return {
      openFaq,
      buyingFaqs,
      sellingFaqs,
      paymentFaqs,
      securityFaqs,
      toggleFaq
    }
  }
})
</script>

<style scoped>
.faq-page {
  min-height: calc(100vh - 140px);
  padding: 40px 0;
}

.page-header {
  text-align: center;
  margin-bottom: 50px;
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--light);
  margin-bottom: 10px;
}

.page-subtitle {
  font-size: 16px;
  color: var(--gray-light);
}

.faq-container {
  max-width: 900px;
  margin: 0 auto;
}

.faq-section {
  margin-bottom: 40px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 22px;
  font-weight: 600;
  color: var(--light);
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid rgba(249, 115, 22, 0.2);
}

.section-title i {
  color: var(--primary);
}

.faq-item {
  background: var(--dark-light);
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s;
}

.faq-item:hover {
  border-color: rgba(249, 115, 22, 0.2);
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 24px;
  cursor: pointer;
  color: var(--light);
  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s;
}

.faq-question:hover {
  background: rgba(249, 115, 22, 0.05);
}

.faq-question i {
  color: var(--primary);
  font-size: 14px;
  flex-shrink: 0;
}

.faq-answer {
  padding: 0 24px 18px;
  color: var(--gray-light);
  line-height: 1.7;
  white-space: pre-line;
  font-size: 15px;
}

/* Support Section */
.support-section {
  margin-top: 60px;
}

.support-card {
  text-align: center;
  padding: 50px 30px;
  background: linear-gradient(135deg, var(--dark-light) 0%, var(--dark) 100%);
  border-radius: 20px;
  border: 1px solid rgba(249, 115, 22, 0.2);
}

.support-card i {
  font-size: 48px;
  color: var(--primary);
  margin-bottom: 20px;
}

.support-card h3 {
  font-size: 24px;
  font-weight: 700;
  color: var(--light);
  margin-bottom: 10px;
}

.support-card p {
  font-size: 16px;
  color: var(--gray-light);
  margin-bottom: 25px;
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .page-title {
    font-size: 28px;
  }

  .section-title {
    font-size: 18px;
  }

  .faq-question {
    padding: 15px 18px;
    font-size: 15px;
  }

  .faq-answer {
    padding: 0 18px 15px;
    font-size: 14px;
  }
}
</style>