<template>
  <div class="idioma-card" @click="$emit('click')">
    <div class="card-icon-wrap">
      <span class="card-icon">🗣️</span>
    </div>
    <div class="card-content">
      <h3>{{ idioma.nombre }}</h3>
      <p class="region">
        <span class="region-dot"></span>
        {{ idioma.region || 'Región no especificada' }}
      </p>
      <div class="stats">
        <span class="badge badge-words">
          {{ idioma.total_palabras || 0 }} palabras
        </span>
        <span v-if="idioma.peligro" :class="['badge', getPeligroClass(idioma.peligro)]">
          {{ idioma.peligro }}
        </span>
      </div>
    </div>
    <div class="card-arrow">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 18l6-6-6-6"/>
      </svg>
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
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 22px;
  display: flex;
  align-items: center;
  gap: 18px;
  cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  position: relative;
  overflow: hidden;
}

.idioma-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: var(--gradient-primary);
  opacity: 0;
  transition: opacity var(--transition);
}

.idioma-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: rgba(45, 138, 94, 0.3);
}

.idioma-card:hover::before {
  opacity: 1;
}

.idioma-card:hover .card-arrow {
  color: var(--primary);
  transform: translateX(4px);
}

.card-icon-wrap {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-sm);
  background: var(--primary-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-icon {
  font-size: 1.75rem;
}

.card-content {
  flex: 1;
  min-width: 0;
}

.card-content h3 {
  font-size: 1.15rem;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.region {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
  font-size: 0.85rem;
  margin-bottom: 12px;
}

.region-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}

.stats {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.badge {
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
}

.badge-words {
  background: var(--primary-soft);
  color: var(--primary);
}

.peligro-critico {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.peligro-alto {
  background: #fff7ed;
  color: #c2410c;
  border: 1px solid #fed7aa;
}

.peligro-medio {
  background: #fefce8;
  color: #a16207;
  border: 1px solid #fef08a;
}

.peligro-bajo {
  background: #f0fdf4;
  color: #15803d;
  border: 1px solid #bbf7d0;
}

.card-arrow {
  color: var(--border);
  transition: color var(--transition), transform var(--transition);
  flex-shrink: 0;
}
</style>
