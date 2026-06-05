<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="logo">
        <span class="logo-icon">🌿</span>
        <span class="logo-text">Kawsay</span>
      </div>
      
      <div class="nav-menu">
        <span class="user-info">
          👤 {{ usuario }}
        </span>
        <button @click="cerrarSesion" class="logout-btn">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/supabaseService'

const router = useRouter()
const usuario = ref('Usuario')

onMounted(() => {
  const userStr = localStorage.getItem('usuario')
  if (userStr) {
    try {
      const user = JSON.parse(userStr)
      usuario.value = user.email || user.nombre || 'Usuario'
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 0;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.5rem;
  font-weight: bold;
}

.logo-icon {
  font-size: 1.8rem;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  font-size: 0.9rem;
  padding: 5px 10px;
  background: rgba(255,255,255,0.2);
  border-radius: 20px;
}

.logout-btn {
  background: rgba(255,255,255,0.2);
  color: white;
  border: 1px solid white;
  padding: 5px 15px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.logout-btn:hover {
  background: white;
  color: #667eea;
}
</style>