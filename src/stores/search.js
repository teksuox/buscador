import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import ipfsPages from '../data/ipfs-pages.json'

export const useSearchStore = defineStore('search', () => {
  // Cargar datos desde el archivo JSON con 120+ páginas IPFS
  const pages = ref(ipfsPages)

  const searchQuery = ref('')
  const searchResults = ref([])
  const isSearching = ref(false)

  // Búsqueda rápida con múltiples criterios
  const searchPages = computed(() => {
    if (!searchQuery.value.trim()) {
      return pages.value
    }

    const query = searchQuery.value.toLowerCase().trim()
    
    return pages.value.filter(page => {
      const titleMatch = page.title.toLowerCase().includes(query)
      const descriptionMatch = page.description.toLowerCase().includes(query)
      const urlMatch = page.url.toLowerCase().includes(query)
      const tagsMatch = page.tags.some(tag => tag.toLowerCase().includes(query))
      
      return titleMatch || descriptionMatch || urlMatch || tagsMatch
    })
  })

  function performSearch(query) {
    searchQuery.value = query
    isSearching.value = true
    
    // Simular búsqueda rápida
    setTimeout(() => {
      searchResults.value = searchPages.value
      isSearching.value = false
    }, 100)
  }

  function addPage(pageData) {
    const newPage = {
      id: Date.now(),
      ...pageData,
      addedAt: new Date().toISOString()
    }
    pages.value.unshift(newPage)
    return newPage
  }

  function clearSearch() {
    searchQuery.value = ''
    searchResults.value = []
  }

  return {
    pages,
    searchQuery,
    searchResults,
    isSearching,
    searchPages,
    performSearch,
    addPage,
    clearSearch
  }
})
