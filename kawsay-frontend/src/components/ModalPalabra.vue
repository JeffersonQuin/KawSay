<template>
  <div class="modal-overlay" @click="cerrarModal">
    <div class="modal-content" @click.stop style="max-width: 560px;">
      <div class="modal-header">
        <h2>Agregar Palabra</h2>
        <button class="close-btn" @click="cerrarModal">&times;</button>
      </div>
      
      <form class="modal-form" @submit.prevent="guardarPalabra">
        <div class="form-group">
          <label>Palabra en idioma original *</label>
          <input 
            v-model="form.palabra" 
            type="text" 
            required
            placeholder="Ej: Allin puncha"
          >
        </div>
        
        <div class="form-group">
          <label>Traducción al español *</label>
          <input 
            v-model="form.traduccion" 
            type="text" 
            required
            placeholder="Ej: Buenos días"
          >
        </div>
        
        <div class="form-group">
          <label>Significado / Descripción</label>
          <textarea 
            v-model="form.significado" 
            rows="3"
            placeholder="Explica el significado y uso de esta palabra..."
          ></textarea>
        </div>
        
        <div class="form-group">
          <label>Ejemplo de uso</label>
          <textarea 
            v-model="form.ejemplo" 
            rows="2"
            placeholder="Ej: Allin puncha, imaynalla kashanki?"
          ></textarea>
        </div>
        
        <div class="form-group">
          <label>Fonética / Pronunciación</label>
          <input 
            v-model="form.fonetica" 
            type="text" 
            placeholder="Ej: /ˈaʎin ˈpuntʃa/"
          >
        </div>
        
        <div class="modal-footer">
          <button type="button" class="btn-cancel" @click="cerrarModal">Cancelar</button>
          <button type="submit" class="btn-save" :disabled="guardando">
            {{ guardando ? 'Guardando...' : 'Guardar Palabra' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { palabraService } from '../services/supabaseService'

const props = defineProps({
  idiomaId: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['close', 'created'])
const guardando = ref(false)

const form = ref({
  palabra: '',
  traduccion: '',
  significado: '',
  ejemplo: '',
  fonetica: ''
})

const cerrarModal = () => {
  emit('close')
}

const guardarPalabra = async () => {
  if (!form.value.palabra || !form.value.traduccion) {
    alert('La palabra y su traducción son obligatorias')
    return
  }
  
  guardando.value = true
  
  try {
    await palabraService.create({
      idioma_id: props.idiomaId,
      ...form.value
    })
    emit('created')
    cerrarModal()
  } catch (error) {
    console.error('Error al guardar:', error)
    alert('Error al guardar la palabra: ' + (error.message || 'Intenta de nuevo'))
  } finally {
    guardando.value = false
  }
}
</script>
