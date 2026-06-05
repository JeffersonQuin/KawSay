<template>
  <div class="dashboard">
    <Navbar />
    
    <div class="container">
      <div class="dashboard-header">
        <h1>📚 Idiomas Registrados</h1>
        <button @click="abrirModalIdioma" class="btn-nuevo">
          + Nuevo Idioma
        </button>
      </div>
      
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        Cargando idiomas...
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
  background: #f5f5f5;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 20px 40px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.dashboard-header h1 {
  color: #333;
  font-size: 2em;
}

.btn-nuevo {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.2s;
}

.btn-nuevo:hover {
  transform: translateY(-2px);
}

.idiomas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px;
}

.loading {
  text-align: center;
  padding: 50px;
}

.spinner {
  border: 3px solid #f3f3f3;
  border-top: 3px solid #667eea;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>