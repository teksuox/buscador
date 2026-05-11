<template>
  <div class="add-page-container">
    <!-- Header -->
    <header class="header">
      <router-link to="/" class="back-btn">
        ← Volver al buscador
      </router-link>
      <h1>Agregar Página IPFS</h1>
    </header>

    <!-- Main Content -->
    <main class="form-section">
      <div class="form-container">
        <div class="form-header">
          <span class="form-icon">📝</span>
          <h2>Añade tu página a IPFS Search</h2>
          <p>Completa el formulario para agregar tu contenido descentralizado</p>
        </div>

        <form @submit.prevent="handleSubmit" class="add-form">
          <!-- URL Field -->
          <div class="form-group">
            <label for="url">
              <span class="label-icon">🔗</span>
              URL IPFS *
            </label>
            <input
              id="url"
              v-model="formData.url"
              type="text"
              placeholder="ipfs://Qm..."
              required
              :class="{ error: errors.url }"
            />
            <span v-if="errors.url" class="error-message">{{ errors.url }}</span>
          </div>

          <!-- Title Field -->
          <div class="form-group">
            <label for="title">
              <span class="label-icon">📄</span>
              Título *
            </label>
            <input
              id="title"
              v-model="formData.title"
              type="text"
              placeholder="Título de tu página"
              required
              :class="{ error: errors.title }"
            />
            <span v-if="errors.title" class="error-message">{{ errors.title }}</span>
          </div>

          <!-- Description Field -->
          <div class="form-group">
            <label for="description">
              <span class="label-icon">📝</span>
              Descripción *
            </label>
            <textarea
              id="description"
              v-model="formData.description"
              rows="4"
              placeholder="Describe tu página en detalle..."
              required
              :class="{ error: errors.description }"
            ></textarea>
            <span v-if="errors.description" class="error-message">{{ errors.description }}</span>
            <span class="char-count">{{ formData.description.length }}/500</span>
          </div>

          <!-- Tags Field -->
          <div class="form-group">
            <label for="tags">
              <span class="label-icon">🏷️</span>
              Etiquetas (separadas por comas)
            </label>
            <input
              id="tags"
              v-model="tagsInput"
              type="text"
              placeholder="ej: web3, blockchain, tutorial"
              @blur="parseTags"
            />
            <div class="tags-preview" v-if="formData.tags.length > 0">
              <span 
                v-for="(tag, index) in formData.tags" 
                :key="index"
                class="preview-tag"
              >
                {{ tag }}
                <button type="button" @click="removeTag(index)" class="remove-tag">×</button>
              </span>
            </div>
          </div>

          <!-- Category Field -->
          <div class="form-group">
            <label for="category">
              <span class="label-icon">📁</span>
              Categoría
            </label>
            <select v-model="formData.category" id="category">
              <option value="">Selecciona una categoría</option>
              <option value="educacion">Educación</option>
              <option value="tecnologia">Tecnología</option>
              <option value="arte">Arte Digital</option>
              <option value="musica">Música</option>
              <option value="video">Video</option>
              <option value="documentos">Documentos</option>
              <option value="aplicaciones">Aplicaciones</option>
              <option value="otros">Otros</option>
            </select>
          </div>

          <!-- Author Field -->
          <div class="form-group">
            <label for="author">
              <span class="label-icon">👤</span>
              Autor/Usuario
            </label>
            <input
              id="author"
              v-model="formData.author"
              type="text"
              placeholder="Tu nombre o username"
            />
          </div>

          <!-- CAPTCHA Section -->
          <div class="captcha-section">
            <div class="captcha-header">
              <span class="captcha-icon">🤖</span>
              <h3>Verificación de Seguridad</h3>
            </div>
            
            <p class="captcha-instruction">
              Por favor, resuelve el siguiente captcha para verificar que eres humano:
            </p>

            <div class="captcha-box">
              <div class="captcha-question">
                <span>{{ captcha.num1 }} + {{ captcha.num2 }} = ?</span>
              </div>
              <input
                v-model="captchaAnswer"
                type="number"
                placeholder="Tu respuesta"
                :class="{ 'captcha-error': captchaError }"
                @input="clearCaptchaError"
              />
              <span v-if="captchaError" class="error-message">
                Respuesta incorrecta. Intenta de nuevo.
              </span>
            </div>

            <div class="captcha-refresh">
              <button type="button" @click="generateCaptcha" class="refresh-btn">
                🔄 Generar nuevo captcha
              </button>
            </div>
          </div>

          <!-- Terms Checkbox -->
          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input 
                type="checkbox" 
                v-model="formData.acceptTerms"
                required
              />
              <span class="checkmark"></span>
              Acepto los términos y condiciones y confirmo que el contenido es válido
            </label>
          </div>

          <!-- Submit Button -->
          <button 
            type="submit" 
            class="submit-btn"
            :disabled="isSubmitting"
          >
            <span v-if="!isSubmitting">✅ Agregar Página</span>
            <span v-else class="loading">⏳ Procesando...</span>
          </button>
        </form>

        <!-- Success Message -->
        <div v-if="showSuccess" class="success-message">
          <div class="success-icon">✓</div>
          <h3>¡Página agregada exitosamente!</h3>
          <p>Tu contenido ha sido añadido al buscador IPFS</p>
          <router-link to="/" class="go-home-btn">Volver al buscador</router-link>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSearchStore } from '../stores/search'

const router = useRouter()
const searchStore = useSearchStore()

const formData = reactive({
  url: '',
  title: '',
  description: '',
  tags: [],
  category: '',
  author: '',
  acceptTerms: false
})

const tagsInput = ref('')
const errors = reactive({})
const isSubmitting = ref(false)
const showSuccess = ref(false)

// CAPTCHA
const captcha = reactive({
  num1: 0,
  num2: 0
})
const captchaAnswer = ref('')
const captchaError = ref(false)

function generateCaptcha() {
  captcha.num1 = Math.floor(Math.random() * 10) + 1
  captcha.num2 = Math.floor(Math.random() * 10) + 1
  captchaAnswer.value = ''
  captchaError.value = false
}

function clearCaptchaError() {
  captchaError.value = false
}

function validateCaptcha() {
  const correctAnswer = captcha.num1 + captcha.num2
  return parseInt(captchaAnswer.value) === correctAnswer
}

function parseTags() {
  if (tagsInput.value.trim()) {
    formData.tags = tagsInput.value
      .split(',')
      .map(tag => tag.trim().toLowerCase())
      .filter(tag => tag.length > 0)
  }
}

function removeTag(index) {
  formData.tags.splice(index, 1)
  tagsInput.value = formData.tags.join(', ')
}

function validateForm() {
  let isValid = true
  errors.url = ''
  errors.title = ''
  errors.description = ''

  // Validate URL
  if (!formData.url.trim()) {
    errors.url = 'La URL es requerida'
    isValid = false
  } else if (!formData.url.startsWith('ipfs://')) {
    errors.url = 'La URL debe comenzar con ipfs://'
    isValid = false
  }

  // Validate Title
  if (!formData.title.trim()) {
    errors.title = 'El título es requerido'
    isValid = false
  } else if (formData.title.length < 3) {
    errors.title = 'El título debe tener al menos 3 caracteres'
    isValid = false
  }

  // Validate Description
  if (!formData.description.trim()) {
    errors.description = 'La descripción es requerida'
    isValid = false
  } else if (formData.description.length < 10) {
    errors.description = 'La descripción debe tener al menos 10 caracteres'
    isValid = false
  } else if (formData.description.length > 500) {
    errors.description = 'La descripción no puede exceder 500 caracteres'
    isValid = false
  }

  return isValid
}

async function handleSubmit() {
  // Validate form
  if (!validateForm()) {
    return
  }

  // Validate CAPTCHA
  if (!validateCaptcha()) {
    captchaError.value = true
    generateCaptcha()
    return
  }

  isSubmitting.value = true

  // Simulate API call / database operation
  try {
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Add page to store
    searchStore.addPage({
      url: formData.url,
      title: formData.title,
      description: formData.description,
      tags: formData.tags.length > 0 ? formData.tags : ['general'],
      category: formData.category || 'otros',
      author: formData.author || 'Anónimo'
    })

    showSuccess.value = true
    
    // Reset form
    Object.assign(formData, {
      url: '',
      title: '',
      description: '',
      tags: [],
      category: '',
      author: '',
      acceptTerms: false
    })
    tagsInput.value = ''

    // Redirect after 3 seconds
    setTimeout(() => {
      router.push('/')
    }, 3000)

  } catch (error) {
    console.error('Error adding page:', error)
    alert('Hubo un error al agregar la página. Inténtalo de nuevo.')
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  generateCaptcha()
})
</script>

<style scoped>
.add-page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Header */
.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  color: white;
}

.back-btn {
  align-self: flex-start;
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  transition: background 0.3s ease;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.header h1 {
  font-size: 2rem;
}

/* Form Section */
.form-section {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 2rem;
}

.form-container {
  width: 100%;
  max-width: 700px;
  background: white;
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.form-header {
  text-align: center;
  margin-bottom: 2rem;
}

.form-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 1rem;
}

.form-header h2 {
  color: #333;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: #666;
}

/* Form Styles */
.add-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #333;
}

.label-icon {
  font-size: 1.2rem;
}

.form-group input,
.form-group textarea,
.form-group select {
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
}

.form-group input.error,
.form-group textarea.error {
  border-color: #e74c3c;
}

.error-message {
  color: #e74c3c;
  font-size: 0.85rem;
}

.char-count {
  text-align: right;
  font-size: 0.85rem;
  color: #999;
}

/* Tags Preview */
.tags-preview {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}

.preview-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem 1rem;
  background: #e8f0fe;
  color: #1967d2;
  border-radius: 20px;
  font-size: 0.9rem;
}

.remove-tag {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  color: #1967d2;
  padding: 0;
  line-height: 1;
}

.remove-tag:hover {
  color: #c5221f;
}

/* CAPTCHA Section */
.captcha-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 15px;
  border: 2px solid #e0e0e0;
}

.captcha-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.captcha-icon {
  font-size: 1.5rem;
}

.captcha-header h3 {
  color: #333;
  margin: 0;
}

.captcha-instruction {
  color: #666;
  margin-bottom: 1rem;
  font-size: 0.95rem;
}

.captcha-box {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.captcha-question {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  background: white;
  padding: 1rem 2rem;
  border-radius: 10px;
  border: 2px solid #667eea;
}

.captcha-box input {
  width: 100%;
  max-width: 200px;
  text-align: center;
  font-size: 1.5rem;
  padding: 0.75rem;
}

.captcha-error {
  border-color: #e74c3c !important;
}

.captcha-refresh {
  margin-top: 1rem;
  text-align: center;
}

.refresh-btn {
  background: none;
  border: 2px solid #667eea;
  color: #667eea;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.refresh-btn:hover {
  background: #667eea;
  color: white;
}

/* Checkbox */
.checkbox-group {
  margin-top: 0.5rem;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
  font-weight: normal !important;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin-top: 0.25rem;
}

/* Submit Button */
.submit-btn {
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 30px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin-top: 1rem;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Success Message */
.success-message {
  text-align: center;
  padding: 3rem 2rem;
}

.success-icon {
  width: 80px;
  height: 80px;
  background: #27ae60;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  margin: 0 auto 1.5rem;
}

.success-message h3 {
  color: #27ae60;
  margin-bottom: 0.5rem;
}

.success-message p {
  color: #666;
  margin-bottom: 2rem;
}

.go-home-btn {
  display: inline-block;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 30px;
  font-weight: 600;
  transition: transform 0.3s ease;
}

.go-home-btn:hover {
  transform: translateY(-2px);
}
</style>
