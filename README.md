# IPFS Search - Buscador Descentralizado

Un buscador estilo Google para contenido IPFS, desarrollado con Vue 3. Permite a los usuarios buscar y agregar páginas descentralizadas de forma rápida y segura.

## 🚀 Características

- **Búsqueda Rápida**: Motor de búsqueda optimizado que busca en múltiples campos (título, descripción, URL, tags)
- **Interfaz Moderna**: Diseño similar a Google con gradientes atractivos
- **Agregar Páginas**: Los usuarios pueden agregar sus propias páginas IPFS
- **CAPTCHA Integrado**: Verificación de seguridad para evitar spam
- **Filtros de Búsqueda**: Filtra resultados por título, descripción, URL o tags
- **Responsive Design**: Funciona perfectamente en dispositivos móviles y desktop
- **Estado Reactivo**: Usa Pinia para gestión de estado eficiente

## 🛠️ Tecnologías Utilizadas

- **Vue 3** - Framework progresivo de JavaScript
- **Vite** - Build tool ultrarrápido
- **Pinia** - Store de estado oficial de Vue
- **Vue Router** - Enrutamiento oficial
- **CSS3** - Estilos modernos con gradientes y animaciones

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

## 🎯 Uso

### Página Principal (Home)
- Barra de búsqueda central estilo Google
- Muestra páginas destacadas cuando no hay búsqueda
- Resultados de búsqueda con título, descripción, URL y tags
- Filtros rápidos para refinar la búsqueda
- Botón "Agregar Página" en el header

### Agregar Página
1. Haz clic en "Agregar Página" en el header
2. Completa el formulario con:
   - URL IPFS (debe comenzar con `ipfs://`)
   - Título de la página
   - Descripción detallada (mínimo 10 caracteres, máximo 500)
   - Etiquetas (separadas por comas)
   - Categoría (opcional)
   - Autor/Usuario (opcional)
3. Resuelve el CAPTCHA matemático
4. Acepta los términos y condiciones
5. Envía el formulario

### CAPTCHA
- Sistema de verificación matemática simple (suma de dos números)
- Previene envíos automatizados
- Opción para generar nuevo captcha si es necesario

## 📁 Estructura del Proyecto

```
/workspace
├── index.html              # HTML principal
├── package.json            # Dependencias y scripts
├── vite.config.js          # Configuración de Vite
├── src/
│   ├── main.js             # Punto de entrada
│   ├── App.vue             # Componente raíz
│   ├── router/
│   │   └── index.js        # Configuración de rutas
│   ├── stores/
│   │   └── search.js       # Store de Pinia para búsquedas
│   ├── views/
│   │   ├── HomeView.vue    # Página principal (buscador)
│   │   └── AddPageView.vue # Página para agregar contenido
│   └── components/         # Componentes reutilizables
└── public/                 # Archivos estáticos
```

## 🔍 Base de Datos

Actualmente usa un store de Pinia en memoria para demostración. Para producción, se recomienda:

### Opciones Recomendadas:

1. **IndexedDB** (Cliente)
   - Rápido acceso local
   - Funciona offline
   - Librerías: idb, dexie.js

2. **Backend + Database** (Servidor)
   - **Redis**: Para caché y búsquedas rápidas
   - **Elasticsearch**: Para búsquedas full-text avanzadas
   - **MongoDB**: Para almacenamiento flexible de documentos
   - **PostgreSQL**: Para datos relacionales con full-text search

3. **IPFS + OrbitDB** (Descentralizado)
   - Almacenamiento completamente descentralizado
   - Sincronización P2P
   - Ideal para aplicaciones Web3

## 🎨 Personalización

Los colores y estilos pueden modificarse en los archivos `.vue`:

```css
/* Gradiente principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Colores de acento */
--primary: #667eea;
--secondary: #764ba2;
```

## 🚀 Mejoras Futuras

- [ ] Integración con IndexedDB para persistencia local
- [ ] Conexión a nodos IPFS reales
- [ ] Sistema de autenticación de usuarios
- [ ] Votación/ranking de páginas
- [ ] Historial de búsquedas
- [ ] Modo oscuro
- [ ] Soporte multi-lenguaje
- [ ] API REST para integración externa
- [ ] Indexación automática de contenidos IPFS

## 📄 Licencia

ISC

## 👨‍💻 Autor

Desarrollado como demostración de un buscador IPFS moderno con Vue 3.

---

**¡Disfruta buscando contenido descentralizado!** 🌐🔍
