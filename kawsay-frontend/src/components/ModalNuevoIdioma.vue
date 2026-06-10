<template>
  <div class="modal-overlay" @click="cerrarModal">
    <div class="modal-content" @click.stop style="max-width: 520px;">
      <div class="modal-header">
        <h2>Nuevo Idioma</h2>
        <button class="close-btn" @click="cerrarModal">&times;</button>
      </div>
      
      <form class="modal-form" @submit.prevent="guardarIdioma">
        <div class="form-group">
          <label>Nombre del idioma *</label>
          <input 
            v-model="form.nombre" 
            type="text" 
            required
            placeholder="Ej: Quechua, Aymara, Guaraní..."
          >
        </div>
        
        <div class="form-group">
          <label>Región</label>
          <input 
            v-model="form.region" 
            type="text" 
            placeholder="Ej: Andes, Amazonía, Altiplano..."
          >
        </div>
        
        <div class="form-group">
          <label>Nivel de peligro</label>
          <select v-model="form.peligro">
            <option value="Crítico">Crítico (pocos hablantes)</option>
            <option value="En peligro">En peligro</option>
            <option value="Vulnerable">Vulnerable</option>
            <option value="Estable">Estable</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Descripción breve</label>
          <textarea 
            v-model="form.descripcion" 
            rows="3"
            placeholder="Describe brevemente este idioma..."
          ></textarea>
        </div>
        
        <div class="form-group">
          <label>Historia</label>
          <textarea 
            v-model="form.historia" 
            rows="4"
            placeholder="Cuenta la historia y origen de este idioma..."
          ></textarea>
        </div>
        
        <div class="modal-footer">
          <button type="button" class="btn-cancel" @click="cerrarModal">Cancelar</button>
          <button type="submit" class="btn-save" :disabled="guardando">
            {{ guardando ? 'Guardando...' : 'Guardar Idioma' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { idiomaService } from '../services/supabaseService'

const emit = defineEmits(['close', 'created'])
const guardando = ref(false)

const form = ref({
  nombre: '',
  region: '',
  peligro: 'Vulnerable',
  descripcion: '',
  historia: ''
})

const cerrarModal = () => {
  emit('close')
}

const guardarIdioma = async () => {
  if (!form.value.nombre) {
    alert('El nombre del idioma es obligatorio')
    return
  }
  
  guardando.value = true
  
  try {
    await idiomaService.create(form.value)
    emit('created')
    cerrarModal()
  } catch (error) {
    console.error('Error al guardar:', error)
    alert('Error al guardar el idioma: ' + (error.message || 'Intenta de nuevo'))
  } finally {
    guardando.value = false
  }
}
</script>
