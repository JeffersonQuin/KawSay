<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/dashboard" class="logo">
        <span class="logo-icon">🌿</span>
        <span class="logo-text">Kawsay</span>
      </router-link>
      
      <div class="nav-menu">
        <span class="user-info">
          <span class="user-avatar">{{ userInitial }}</span>
          {{ usuario }}
        </span>
        <button @click="cerrarSesion" class="logout-btn">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/supabaseService'

const router = useRouter()
const usuario = ref('Usuario')

const userInitial = computed(() => {
  const name = usuario.value || 'U'
  return name.charAt(0).toUpperCase()
})

onMounted(() => {
  const userStr = localStorage.getItem('usuario')
  if (userStr) {
    try {
      const user = JSON.parse(userStr)
      usuario.value = user.nombre || user.email || 'Usuario'
    } catch (e) {
      usuario.value = 'Usuario'
    }
  }
})

const cerrarSesion = async () => {
  try {
    await authService.logout()
    router.push('/login')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
    router.push('/login')
  }
}
</script>

<style scoped>
.navbar {
  background: rgba(15, 61, 38, 0.92);
  backdrop-filter: blur(12px);
  color: white;
  padding: 0;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  box-shadow: 0 4px 24px rgba(15, 61, 38, 0.25);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  height: var(--navbar-height);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: white;
  transition: opacity var(--transition);
}

.logo:hover {
  opacity: 0.9;
}

.logo-icon {
  font-size: 1.6rem;
}

.logo-text {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 6px 14px 6px 6px;
  background: rgba(255,255,255,0.1);
  border-radius: var(--radius-full);
  border: 1px solid rgba(255,255,255,0.12);
}

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--gradient-accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--primary-dark);
}

.logout-btn {
  background: transparent;
  color: white;
  border: 1.5px solid rgba(255,255,255,0.35);
  padding: 8px 18px;
  border-radius: var(--radius-full);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 600;
  transition: all var(--transition);
}

.logout-btn:hover {
  background: white;
  color: var(--primary);
  border-color: white;
}

@media (max-width: 600px) {
  .user-info span:not(.user-avatar) {
    display: none;
  }

  .user-info {
    padding: 4px;
    background: transparent;
    border: none;
  }
}
</style>
