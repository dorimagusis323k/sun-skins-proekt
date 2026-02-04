<template>
  <div class="container">
    <h1 class="page-title">Частые вопросы</h1>
    
    <div style="max-width: 800px; margin: 0 auto;">
      <div class="faq-item">
        <div class="faq-question">Как купить скин?</div>
        <div class="faq-answer">
          1. Зайдите в раздел "Маркет"<br>
          2. Выберите понравившийся скин<br>
          3. Нажмите кнопку "Купить"
        </div>
      </div>
      
      <div class="faq-item">
        <div class="faq-question">Как продать скин?</div>
        <div class="faq-answer">
          1. Перейдите в раздел "Продать"<br>
          2. Выберите скин<br>
          3. Установите цену<br>
          4. Нажмите "Выставить на продажу"
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'FAQPage'
})
</script>

<style scoped>
.faq-item {
  margin-bottom: 20px;
  padding: 20px;
  background: #1e293b;
  border-radius: 8px;
}

.faq-question {
  color: #f1f5f9;
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 10px;
}

.faq-answer {
  color: #64748b;
  line-height: 1.6;
}
</style>