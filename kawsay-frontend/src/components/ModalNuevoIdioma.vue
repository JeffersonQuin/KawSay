<template>
  <div class="modal-overlay" @click="cerrarModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h2>➕ Nuevo Idioma</h2>
        <button class="close-btn" @click="cerrarModal">&times;</button>
      </div>
      
      <form @submit.prevent="guardarIdioma">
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
  max-width: 500px;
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
  transition: color 0.3s;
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
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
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
  transition: all 0.3s;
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