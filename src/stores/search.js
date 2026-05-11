import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useSearchStore = defineStore('search', () => {
  // Datos simulados iniciales (en producción esto vendría de IndexedDB o backend)
  const pages = ref([
    {
      id: 1,
      title: 'IPFS Documentation',
      url: 'ipfs://QmZ4tDuvesekSs4qM5ZBKpXiZGun7S2CYtEZRB3DYXkjGx',
      description: 'Documentación oficial de IPFS - Sistema de archivos interplanetario',
      tags: ['documentación', 'ipfs', 'tutorial'],
      addedAt: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Decentralized Web',
      url: 'ipfs://QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG',
      description: 'Recursos sobre la web descentralizada y tecnologías P2P',
      tags: ['web3', 'descentralizado', 'p2p'],
      addedAt: new Date().toISOString()
    },
    {
      id: 3,
      title: 'Blockchain Resources',
      url: 'ipfs://QmT5NvUtoM5nWFfrQdVrFtvGfKFmG7AHE8P34isapyhCxX',
      description: 'Colección de recursos sobre blockchain y criptomonedas',
      tags: ['blockchain', 'crypto', 'recursos'],
      addedAt: new Date().toISOString()
    }
  ])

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
