<template>
  <div class="idioma-card" @click="$emit('click')">
    <div class="card-icon">
      🗣️
    </div>
    <div class="card-content">
      <h3>{{ idioma.nombre }}</h3>
      <p class="region">{{ idioma.region || 'Región no especificada' }}</p>
      <div class="stats">
        <span class="badge">
          📖 {{ idioma.total_palabras || 0 }} palabras
        </span>
        <span v-if="idioma.peligro" :class="['badge', getPeligroClass(idioma.peligro)]">
          ⚠️ {{ idioma.peligro }}
        </span>
      </div>
    </div>
    <div class="card-arrow">
      →
    </div>
  </div>
</template>

<script setup>
defineProps({
  idioma: {
    type: Object,
    required: true
  }
})

defineEmits(['click'])

const getPeligroClass = (peligro) => {
  const clases = {
    'Crítico': 'peligro-critico',
    'En peligro': 'peligro-alto',
    'Vulnerable': 'peligro-medio',
    'Estable': 'peligro-bajo'
  }
  return clases[peligro] || 'peligro-medio'
}
</script>

<style scoped>
.idioma-card {
  background: white;
  border-radius: 15px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.idioma-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}

.card-icon {
  font-size: 3em;
}

.card-content {
  flex: 1;
}

.card-content h3 {
  color: #333;
  margin-bottom: 5px;
  font-size: 1.3em;
}

.region {
  color: #666;
  font-size: 0.9em;
  margin-bottom: 10px;
}

.stats {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8em;
  color: #555;
  background: #f0f0f0;
}

.peligro-critico {
  background: #ff4444;
  color: white;
}

.peligro-alto {
  background: #ff8800;
  color: white;
}

.peligro-medio {
  background: #ffcc00;
  color: #333;
}

.peligro-bajo {
  background: #44aa44;
  color: white;
}

.card-arrow {
  font-size: 1.5em;
  color: #ccc;
}
</style>