<template>
  <div class="home-container">
    <!-- Header con navegación -->
    <header class="header">
      <div class="logo">
        <span class="logo-icon">🔍</span>
        <h1>IPFS Search</h1>
      </div>
      <nav>
        <router-link to="/add" class="btn-add">
          <span>+</span> Agregar Página
        </router-link>
      </nav>
    </header>

    <!-- Sección principal de búsqueda -->
    <main class="search-section">
      <div class="search-container">
        <div class="logo-large">
          <span class="logo-icon-large">🌐</span>
          <h2>IPFS Search</h2>
          <p class="tagline">Buscador descentralizado de contenido IPFS</p>
        </div>

        <!-- Barra de búsqueda -->
        <div class="search-box">
          <form @submit.prevent="handleSearch">
            <div class="search-input-wrapper">
              <input
                v-model="searchInput"
                type="text"
                placeholder="Buscar en IPFS..."
                class="search-input"
                autocomplete="off"
              />
              <button type="submit" class="search-btn" :disabled="isSearching">
                <span v-if="!isSearching">🔍</span>
                <span v-else class="spinner">⏳</span>
              </button>
            </div>
          </form>

          <!-- Filtros rápidos -->
          <div class="quick-filters" v-if="searchInput">
            <button 
              v-for="filter in filters" 
              :key="filter.value"
              @click="applyFilter(filter.value)"
              :class="['filter-btn', { active: currentFilter === filter.value }]"
            >
              {{ filter.label }}
            </button>
          </div>
        </div>

        <!-- Resultados de búsqueda -->
        <div class="results-section" v-if="hasSearched">
          <div class="results-info">
            <p v-if="searchResults.length > 0">
              {{ searchResults.length }} resultado(s) encontrado(s)
            </p>
            <p v-else>No se encontraron resultados</p>
          </div>

          <div class="results-list">
            <div 
              v-for="result in searchResults" 
              :key="result.id"
              class="result-item"
            >
              <div class="result-url">{{ result.url }}</div>
              <h3 class="result-title">
                <a :href="result.url" target="_blank" rel="noopener noreferrer">
                  {{ result.title }}
                </a>
              </h3>
              <p class="result-description">{{ result.description }}</p>
              <div class="result-tags">
                <span 
                  v-for="tag in result.tags" 
                  :key="tag"
                  class="tag"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Páginas destacadas (cuando no hay búsqueda) -->
        <div class="featured-section" v-else>
          <h3>📌 Páginas Destacadas</h3>
          <div class="featured-grid">
            <div 
              v-for="page in featuredPages" 
              :key="page.id"
              class="featured-card"
              @click="selectPage(page)"
            >
              <h4>{{ page.title }}</h4>
              <p>{{ page.description }}</p>
              <div class="featured-tags">
                <span v-for="tag in page.tags" :key="tag" class="mini-tag">
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <p>IPFS Search - Buscador descentralizado rápido y seguro</p>
      <p>Powered by Vue 3 & IPFS</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useSearchStore } from '../stores/search'

const searchStore = useSearchStore()
const searchInput = ref('')
const hasSearched = ref(false)
const currentFilter = ref('all')

const filters = [
  { label: 'Todos', value: 'all' },
  { label: 'Títulos', value: 'title' },
  { label: 'Descripciones', value: 'description' },
  { label: 'URLs', value: 'url' },
  { label: 'Tags', value: 'tags' }
]

const searchResults = computed(() => searchStore.searchResults)
const isSearching = computed(() => searchStore.isSearching)
const featuredPages = computed(() => searchStore.pages.slice(0, 6))

function handleSearch() {
  if (searchInput.value.trim()) {
    hasSearched.value = true
    searchStore.performSearch(searchInput.value)
  }
}

function applyFilter(filter) {
  currentFilter.value = filter
  // Aquí podrías implementar lógica de filtrado adicional
  if (searchInput.value) {
    handleSearch()
  }
}

function selectPage(page) {
  searchInput.value = page.title
  hasSearched.value = true
  searchStore.performSearch(page.title)
}

onMounted(() => {
  // Cargar páginas iniciales
  searchStore.performSearch('')
})
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
}

.logo-icon {
  font-size: 1.5rem;
}

.logo h1 {
  font-size: 1.5rem;
  font-weight: 600;
}

.btn-add {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 25px;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-add:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(255, 255, 255, 0.3);
}

/* Search Section */
.search-section {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 2rem;
}

.search-container {
  width: 100%;
  max-width: 800px;
}

.logo-large {
  text-align: center;
  color: white;
  margin-bottom: 2rem;
}

.logo-icon-large {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}

.logo-large h2 {
  font-size: 3rem;
  margin-bottom: 0.5rem;
}

.tagline {
  font-size: 1.2rem;
  opacity: 0.9;
}

/* Search Box */
.search-box {
  margin-bottom: 2rem;
}

.search-input-wrapper {
  display: flex;
  background: white;
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.search-input {
  flex: 1;
  padding: 1.25rem 1.5rem;
  border: none;
  outline: none;
  font-size: 1.1rem;
}

.search-btn {
  padding: 1.25rem 2rem;
  background: #667eea;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  transition: background 0.3s ease;
}

.search-btn:hover:not(:disabled) {
  background: #764ba2;
}

.search-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Quick Filters */
.quick-filters {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover,
.filter-btn.active {
  background: white;
  color: #667eea;
}

/* Results Section */
.results-section {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.results-info {
  margin-bottom: 1.5rem;
  color: #666;
  border-bottom: 1px solid #eee;
  padding-bottom: 1rem;
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.result-item {
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 10px;
  transition: transform 0.3s ease;
}

.result-item:hover {
  transform: translateX(5px);
}

.result-url {
  font-size: 0.85rem;
  color: #25d366;
  margin-bottom: 0.5rem;
  word-break: break-all;
}

.result-title {
  margin-bottom: 0.5rem;
}

.result-title a {
  color: #1a0dab;
  text-decoration: none;
  font-size: 1.3rem;
}

.result-title a:hover {
  text-decoration: underline;
}

.result-description {
  color: #545454;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.result-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  padding: 0.25rem 0.75rem;
  background: #e8f0fe;
  color: #1967d2;
  border-radius: 15px;
  font-size: 0.85rem;
}

/* Featured Section */
.featured-section {
  color: white;
}

.featured-section h3 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.8rem;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.featured-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.featured-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.25);
}

.featured-card h4 {
  margin-bottom: 0.75rem;
  font-size: 1.2rem;
}

.featured-card p {
  font-size: 0.9rem;
  opacity: 0.9;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.featured-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.mini-tag {
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  font-size: 0.75rem;
}

/* Footer */
.footer {
  text-align: center;
  padding: 2rem;
  color: white;
  opacity: 0.8;
}

.footer p {
  margin: 0.25rem 0;
}
</style>
