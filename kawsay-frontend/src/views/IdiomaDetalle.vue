<template>
  <div class="idioma-detalle">
    <Navbar />
    
    <div class="container">
      <button class="btn-back" @click="$router.push('/dashboard')">
        ← Volver al Dashboard
      </button>
      
      <div v-if="cargando" class="loading">
        Cargando información del idioma...
      </div>
      
      <div v-else>
        <!-- Información del idioma -->
        <div class="idioma-header">
          <h1>🗣️ {{ idioma.nombre }}</h1>
          <div class="idioma-meta">
            <span class="meta-item" v-if="idioma.region">📍 {{ idioma.region }}</span>
            <span class="meta-item" v-if="idioma.peligro">⚠️ {{ idioma.peligro }}</span>
          </div>
        </div>
        
        <div class="idioma-info" v-if="idioma.descripcion || idioma.historia">
          <div v-if="idioma.descripcion" class="info-card">
            <h3>📝 Descripción</h3>
            <p>{{ idioma.descripcion }}</p>
          </div>
          <div v-if="idioma.historia" class="info-card">
            <h3>📜 Historia</h3>
            <p>{{ idioma.historia }}</p>
          </div>
        </div>
        
        <!-- Vocabulario -->
        <div class="vocabulario-section">
          <div class="section-header">
            <h2>📚 Vocabulario</h2>
            <button @click="mostrarModalPalabra = true" class="btn-agregar">
              + Agregar Palabra
            </button>
          </div>
          
          <div v-if="palabras.length === 0" class="empty-state">
            <p>🌱 Aún no hay palabras registradas en este idioma</p>
            <button @click="mostrarModalPalabra = true" class="btn-primary">
              Agregar la primera palabra
            </button>
          </div>
          
          <div v-else class="palabras-grid">
            <div v-for="palabra in palabras" :key="palabra.id" class="palabra-card">
              <div class="palabra-original">
                <span class="palabra-texto">{{ palabra.palabra }}</span>
                <button @click="reproducirAudio(palabra)" class="btn-audio" v-if="palabra.audios?.length">
                  🔊
                </button>
              </div>
              <div class="palabra-traduccion">
                <strong>Español:</strong> {{ palabra.traduccion }}
              </div>
              <div v-if="palabra.significado" class="palabra-significado">
                <strong>Significado:</strong> {{ palabra.significado }}
              </div>
              <div v-if="palabra.ejemplo" class="palabra-ejemplo">
                <strong>Ejemplo:</strong> "{{ palabra.ejemplo }}"
              </div>
              <div v-if="palabra.fonetica" class="palabra-fonetica">
                <strong>Fonética:</strong> {{ palabra.fonetica }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <ModalPalabra 
      v-if="mostrarModalPalabra"
      :idiomaId="idioma.id"
      @close="mostrarModalPalabra = false"
      @created="cargarPalabras"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import ModalPalabra from '../components/ModalPalabra.vue'
import { idiomaService, palabraService } from '../services/supabaseService'

const route = useRoute()
const idiomaId = ref(route.params.id)
const idioma = ref({})
const palabras = ref([])
const cargando = ref(true)
const mostrarModalPalabra = ref(false)

const cargarIdioma = async () => {
  try {
    idioma.value = await idiomaService.getById(idiomaId.value)
  } catch (error) {
    console.error('Error cargando idioma:', error)
  }
}

const cargarPalabras = async () => {
  try {
    palabras.value = await palabraService.getByLanguage(idiomaId.value)
  } catch (error) {
    console.error('Error cargando palabras:', error)
  }
}

const reproducirAudio = (palabra) => {
  if (palabra.audios && palabra.audios[0]) {
    const audio = new Audio(palabra.audios[0].audio_url)
    audio.play()
  }
}

onMounted(async () => {
  cargando.value = true
  await cargarIdioma()
  await cargarPalabras()
  cargando.value = false
})
</script>

<style scoped>
.idioma-detalle {
  min-height: 100vh;
  background: #f5f5f5;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 20px 40px;
}

.btn-back {
  background: white;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  cursor: pointer;
  margin-bottom: 20px;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-back:hover {
  transform: translateX(-5px);
}

.idioma-header {
  background: white;
  border-radius: 15px;
  padding: 30px;
  margin-bottom: 20px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.idioma-header h1 {
  color: #333;
  font-size: 2.5em;
  margin-bottom: 10px;
}

.idioma-meta {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.meta-item {
  background: #f0f0f0;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.9em;
  color: #555;
}

.idioma-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.info-card {
  background: white;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.info-card h3 {
  color: #667eea;
  margin-bottom: 10px;
}

.info-card p {
  color: #666;
  line-height: 1.6;
}

.vocabulario-section {
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h2 {
  color: #333;
}

.btn-agregar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  cursor: pointer;
}

.palabras-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

.palabra-card {
  background: #f9f9f9;
  border-radius: 10px;
  padding: 15px;
  border-left: 4px solid #667eea;
}

.palabra-original {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.palabra-texto {
  font-size: 1.3em;
  font-weight: bold;
  color: #667eea;
}

.btn-audio {
  background: none;
  border: none;
  font-size: 1.2em;
  cursor: pointer;
  padding: 5px;
}

.palabra-traduccion,
.palabra-significado,
.palabra-ejemplo,
.palabra-fonetica {
  margin-top: 8px;
  font-size: 0.9em;
  color: #555;
}

.empty-state {
  text-align: center;
  padding: 50px;
  color: #666;
}

.loading {
  text-align: center;
  padding: 50px;
  font-size: 18px;
  color: #666;
}
</style>