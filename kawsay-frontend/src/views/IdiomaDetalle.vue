<template>
  <div class="idioma-detalle">
    <Navbar />
    
    <div class="container">
      <button class="btn-back" @click="$router.push('/dashboard')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        Volver al Dashboard
      </button>
      
      <div v-if="cargando" class="loading">
        <div class="spinner"></div>
        <p>Cargando información del idioma...</p>
      </div>
      
      <div v-else>
        <div class="idioma-header">
          <div class="header-badge">Idioma</div>
          <h1>{{ idioma.nombre }}</h1>
          <div class="idioma-meta">
            <span class="meta-item" v-if="idioma.region">
              <span class="meta-icon">📍</span> {{ idioma.region }}
            </span>
            <span class="meta-item meta-peligro" v-if="idioma.peligro">
              <span class="meta-icon">⚠️</span> {{ idioma.peligro }}
            </span>
          </div>
        </div>
        
        <div class="idioma-info" v-if="idioma.descripcion || idioma.historia">
          <div v-if="idioma.descripcion" class="info-card">
            <div class="info-card-header">
              <span class="info-icon">📝</span>
              <h3>Descripción</h3>
            </div>
            <p>{{ idioma.descripcion }}</p>
          </div>
          <div v-if="idioma.historia" class="info-card">
            <div class="info-card-header">
              <span class="info-icon">📜</span>
              <h3>Historia</h3>
            </div>
            <p>{{ idioma.historia }}</p>
          </div>
        </div>
        
        <div class="vocabulario-section">
          <div class="section-header">
            <div>
              <p class="section-eyebrow">Glosario</p>
              <h2>Vocabulario</h2>
            </div>
            <button @click="mostrarModalPalabra = true" class="btn-agregar">
              + Agregar Palabra
            </button>
          </div>
          
          <div v-if="palabras.length === 0" class="empty-state">
            <div class="empty-icon">🌱</div>
            <p>Aún no hay palabras registradas en este idioma</p>
            <button @click="mostrarModalPalabra = true" class="btn-primary">
              Agregar la primera palabra
            </button>
          </div>
          
          <div v-else class="palabras-grid">
            <div v-for="palabra in palabras" :key="palabra.id" class="palabra-card">
              <div class="palabra-original">
                <span class="palabra-texto">{{ palabra.palabra }}</span>
                <button @click="reproducirAudio(palabra)" class="btn-audio" v-if="palabra.audios?.length" title="Reproducir audio">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                  </svg>
                </button>
              </div>
              <div class="palabra-traduccion">
                <span class="field-label">Español</span>
                {{ palabra.traduccion }}
              </div>
              <div v-if="palabra.significado" class="palabra-campo">
                <span class="field-label">Significado</span>
                {{ palabra.significado }}
              </div>
              <div v-if="palabra.ejemplo" class="palabra-ejemplo">
                <span class="field-label">Ejemplo</span>
                "{{ palabra.ejemplo }}"
              </div>
              <div v-if="palabra.fonetica" class="palabra-fonetica">
                <span class="field-label">Fonética</span>
                <code>{{ palabra.fonetica }}</code>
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
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: calc(var(--navbar-height) + 32px) 24px 48px;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 10px 18px;
  border-radius: var(--radius-full);
  cursor: pointer;
  margin-bottom: 28px;
  font-family: var(--font-sans);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-muted);
  transition: all var(--transition);
  box-shadow: var(--shadow-sm);
}

.btn-back:hover {
  color: var(--primary);
  border-color: var(--primary-light);
  transform: translateX(-4px);
}

.idioma-header {
  background: var(--gradient-hero);
  border-radius: var(--radius-lg);
  padding: 36px 32px;
  margin-bottom: 24px;
  box-shadow: var(--shadow-lg);
  color: white;
  position: relative;
  overflow: hidden;
}

.idioma-header::after {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 300px;
  height: 300px;
  background: rgba(201, 149, 42, 0.15);
  border-radius: 50%;
}

.header-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  background: rgba(255,255,255,0.15);
  padding: 4px 12px;
  border-radius: var(--radius-full);
  margin-bottom: 12px;
  position: relative;
}

.idioma-header h1 {
  font-size: 2.5rem;
  color: white;
  margin-bottom: 16px;
  position: relative;
}

.idioma-meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  position: relative;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255,255,255,0.12);
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid rgba(255,255,255,0.15);
}

.idioma-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.info-card {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 24px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
}

.info-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.info-icon {
  font-size: 1.25rem;
}

.info-card h3 {
  font-size: 1.1rem;
  color: var(--primary);
}

.info-card p {
  color: var(--text-muted);
  line-height: 1.7;
  font-size: 0.95rem;
}

.vocabulario-section {
  background: var(--surface);
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
}

.section-eyebrow {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--primary-light);
  margin-bottom: 4px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 28px;
  gap: 16px;
}

.section-header h2 {
  font-size: 1.5rem;
}

.btn-agregar {
  background: var(--gradient-primary);
  color: white;
  border: none;
  padding: 11px 20px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 14px;
  white-space: nowrap;
  transition: transform var(--transition), box-shadow var(--transition);
  box-shadow: 0 4px 14px rgba(26, 92, 58, 0.25);
}

.btn-agregar:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(26, 92, 58, 0.35);
}

.palabras-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

.palabra-card {
  background: var(--bg);
  border-radius: var(--radius-md);
  padding: 20px;
  border: 1px solid var(--border);
  transition: box-shadow var(--transition), border-color var(--transition);
}

.palabra-card:hover {
  box-shadow: var(--shadow-md);
  border-color: rgba(45, 138, 94, 0.25);
}

.palabra-original {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
}

.palabra-texto {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--primary);
}

.btn-audio {
  background: var(--primary-soft);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  transition: all var(--transition);
}

.btn-audio:hover {
  background: var(--primary);
  color: white;
  transform: scale(1.08);
}

.field-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-bottom: 3px;
}

.palabra-traduccion {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 10px;
}

.palabra-campo,
.palabra-ejemplo,
.palabra-fonetica {
  margin-top: 10px;
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.palabra-fonetica code {
  font-family: ui-monospace, monospace;
  background: var(--surface);
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 0.85rem;
  color: var(--primary);
  border: 1px solid var(--border);
}

.empty-state {
  text-align: center;
  padding: 60px 24px;
  border: 2px dashed var(--border);
  border-radius: var(--radius-md);
}

.empty-icon {
  font-size: 2.5rem;
  margin-bottom: 12px;
}

.empty-state p {
  color: var(--text-muted);
  margin-bottom: 20px;
}

.loading {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-muted);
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

@media (max-width: 700px) {
  .idioma-header h1 {
    font-size: 1.85rem;
  }

  .section-header {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-agregar {
    text-align: center;
  }
}
</style>
