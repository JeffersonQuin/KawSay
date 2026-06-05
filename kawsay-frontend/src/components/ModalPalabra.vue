<template>
  <div class="modal-overlay" @click="cerrarModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h2>📖 Agregar Palabra</h2>
        <button class="close-btn" @click="cerrarModal">&times;</button>
      </div>
      
      <form @submit.prevent="guardarPalabra">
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

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.modal-content {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 550px;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.modal-header h2 {
  color: #333;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #999;
}

.close-btn:hover {
  color: #333;
}

form {
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.modal-footer {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
}

.btn-cancel,
.btn-save {
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
}

.btn-cancel {
  background: #f0f0f0;
  color: #666;
}

.btn-cancel:hover {
  background: #e0e0e0;
}

.btn-save {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-save:hover:not(:disabled) {
  transform: translateY(-2px);
}

.btn-save:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>