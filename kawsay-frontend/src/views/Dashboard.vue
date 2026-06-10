<template>
  <div class="dashboard">
    <Navbar />
    
    <div class="container">
      <div class="dashboard-header">
        <div class="header-text">
          <p class="header-eyebrow">Tu colección</p>
          <h1>Idiomas Registrados</h1>
          <p class="header-subtitle">Explora y documenta lenguas nativas de tu región</p>
        </div>
        <button @click="abrirModalIdioma" class="btn-nuevo">
          <span class="btn-icon">+</span>
          Nuevo Idioma
        </button>
      </div>
      
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <p>Cargando idiomas...</p>
      </div>

      <div v-else-if="idiomas.length === 0" class="empty-state">
        <div class="empty-icon">🗣️</div>
        <h2>Aún no hay idiomas</h2>
        <p>Comienza registrando el primer idioma que quieras preservar</p>
        <button @click="abrirModalIdioma" class="btn-primary">
          + Registrar primer idioma
        </button>
      </div>
      
      <div v-else class="idiomas-grid">
        <IdiomaCard 
          v-for="idioma in idiomas" 
          :key="idioma.id"
          :idioma="idioma"
          @click="verIdioma(idioma.id)"
        />
      </div>
    </div>
    
    <ModalNuevoIdioma 
      v-if="mostrarModalIdioma"
      @close="mostrarModalIdioma = false"
      @created="cargarIdiomas"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import IdiomaCard from '../components/IdiomaCard.vue'
import ModalNuevoIdioma from '../components/ModalNuevoIdioma.vue'
import { idiomaService } from '../services/supabaseService'

const router = useRouter()
const idiomas = ref([])
const loading = ref(true)
const mostrarModalIdioma = ref(false)

const cargarIdiomas = async () => {
  loading.value = true
  try {
    idiomas.value = await idiomaService.getAll()
  } catch (error) {
    console.error('Error cargando idiomas:', error)
  } finally {
    loading.value = false
  }
}

const verIdioma = (id) => {
  router.push(`/idioma/${id}`)
}

const abrirModalIdioma = () => {
  mostrarModalIdioma.value = true
}

onMounted(() => {
  cargarIdiomas()
})
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: calc(var(--navbar-height) + 40px) 24px 48px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 40px;
  gap: 24px;
}

.header-eyebrow {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--primary-light);
  margin-bottom: 6px;
}

.dashboard-header h1 {
  font-size: 2.25rem;
  margin-bottom: 6px;
}

.header-subtitle {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.btn-nuevo {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--gradient-primary);
  color: white;
  border: none;
  padding: 13px 22px;
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: transform var(--transition), box-shadow var(--transition);
  box-shadow: 0 4px 16px rgba(26, 92, 58, 0.25);
  flex-shrink: 0;
}

.btn-nuevo:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(26, 92, 58, 0.35);
}

.btn-icon {
  font-size: 1.2rem;
  line-height: 1;
}

.idiomas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.loading {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-muted);
}

.loading p {
  font-weight: 500;
}

.spinner {
  border: 3px solid var(--border);
  border-top-color: var(--primary);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}

.empty-state {
  text-align: center;
  padding: 80px 32px;
  background: var(--surface);
  border-radius: var(--radius-lg);
  border: 2px dashed var(--border);
}

.empty-icon {
  font-size: 3.5rem;
  margin-bottom: 16px;
}

.empty-state h2 {
  font-size: 1.5rem;
  margin-bottom: 8px;
}

.empty-state p {
  color: var(--text-muted);
  margin-bottom: 24px;
}

@media (max-width: 700px) {
  .dashboard-header {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-nuevo {
    justify-content: center;
  }

  .dashboard-header h1 {
    font-size: 1.75rem;
  }
}
</style>
