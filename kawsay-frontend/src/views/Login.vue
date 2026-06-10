<template>
  <div class="login-container">
    <div class="login-bg-shapes">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
    </div>

    <div class="login-wrapper">
      <div class="login-brand">
        <div class="brand-icon">🌿</div>
        <h1>Kawsay</h1>
        <p class="brand-tagline">Preservando lenguas nativas</p>
      </div>

      <div class="login-card">
        <div class="tabs">
          <button :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'">
            Iniciar Sesión
          </button>
          <button :class="{ active: activeTab === 'register' }" @click="activeTab = 'register'">
            Registrarse
          </button>
        </div>

        <form @submit.prevent="activeTab === 'login' ? handleLogin() : handleRegister()">
          <div class="input-group">
            <label>Correo electrónico</label>
            <input 
              v-model="email" 
              type="email" 
              placeholder="tu@correo.com"
              required
            />
          </div>
          <div class="input-group">
            <label>Contraseña</label>
            <input 
              v-model="password" 
              type="password" 
              placeholder="••••••••"
              required
            />
          </div>
          <div v-if="activeTab === 'register'" class="input-group">
            <label>Tu nombre</label>
            <input 
              v-model="nombre" 
              type="text" 
              placeholder="¿Cómo te llamas?"
              required
            />
          </div>
          
          <button type="submit" class="submit-btn" :disabled="loading">
            <span v-if="loading" class="btn-spinner"></span>
            {{ loading ? 'Procesando...' : (activeTab === 'login' ? 'Ingresar' : 'Crear cuenta') }}
          </button>
          
          <p v-if="error" class="message error">{{ error }}</p>
          <p v-if="mensajeExito" class="message success">{{ mensajeExito }}</p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../lib/supabase'

const router = useRouter()
const activeTab = ref('login')
const email = ref('')
const password = ref('')
const nombre = ref('')
const loading = ref(false)
const error = ref('')
const mensajeExito = ref('')

const guardarSesion = (session, user) => {
  localStorage.setItem('token', session.access_token)
  localStorage.setItem('usuario', JSON.stringify({
    id: user.id,
    email: user.email,
    nombre: user.user_metadata?.nombre || ''
  }))
}

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const loginPromise = supabase.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value
    })

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('La conexión tardó demasiado. Intenta de nuevo.')), 15000)
    )

    const { data, error: loginError } = await Promise.race([loginPromise, timeoutPromise])
    
    if (loginError) throw loginError
    
    if (!data?.session) {
      throw new Error('Debes confirmar tu correo electrónico antes de iniciar sesión.')
    }

    guardarSesion(data.session, data.user)
    await router.push('/dashboard')
    
  } catch (err) {
    console.error('Error en login:', err)
    error.value = err.message || 'Error al iniciar sesión. Verifica tus credenciales.'
  } finally {
    loading.value = false
  }
}

const handleRegister = async () => {
  loading.value = true
  error.value = ''
  mensajeExito.value = ''
  
  try {
    const { data, error: registerError } = await supabase.auth.signUp({
      email: email.value.trim(),
      password: password.value,
      options: {
        data: {
          nombre: nombre.value
        }
      }
    })
    
    if (registerError) throw registerError
    
    if (data?.user) {
      if (data.session) {
        guardarSesion(data.session, data.user)
        mensajeExito.value = '¡Registro exitoso! Redirigiendo...'
        await router.push('/dashboard')
      } else {
        mensajeExito.value = '¡Registro exitoso! Revisa tu correo para confirmar la cuenta y luego inicia sesión.'
        activeTab.value = 'login'
        password.value = ''
        nombre.value = ''
      }
    } else {
      throw new Error('No se pudo completar el registro')
    }
    
  } catch (err) {
    console.error('Error detallado:', err)
    error.value = err.message || 'Error al registrarse. Intenta de nuevo.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 24px;
  background: var(--gradient-hero);
  position: relative;
  overflow: hidden;
}

.login-bg-shapes {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.12;
}

.shape-1 {
  width: 500px;
  height: 500px;
  background: var(--accent-light);
  top: -150px;
  right: -100px;
}

.shape-2 {
  width: 300px;
  height: 300px;
  background: #52b788;
  bottom: -80px;
  left: -60px;
}

.shape-3 {
  width: 200px;
  height: 200px;
  background: white;
  top: 40%;
  left: 15%;
}

.login-wrapper {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  width: 100%;
  max-width: 420px;
}

.login-brand {
  text-align: center;
  color: white;
}

.brand-icon {
  font-size: 3rem;
  margin-bottom: 8px;
  filter: drop-shadow(0 4px 12px rgba(0,0,0,0.2));
}

.login-brand h1 {
  font-family: var(--font-display);
  font-size: 2.75rem;
  font-weight: 700;
  color: white;
  letter-spacing: -0.03em;
  margin-bottom: 6px;
}

.brand-tagline {
  font-size: 0.95rem;
  opacity: 0.85;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.login-card {
  background: var(--surface);
  border-radius: var(--radius-xl);
  padding: 36px 32px;
  width: 100%;
  box-shadow: var(--shadow-xl);
  border: 1px solid rgba(255,255,255,0.2);
}

.tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 28px;
  background: var(--bg);
  padding: 4px;
  border-radius: var(--radius-sm);
}

.tabs button {
  flex: 1;
  padding: 10px 16px;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-muted);
  transition: all var(--transition);
}

.tabs button.active {
  background: var(--surface);
  color: var(--primary);
  box-shadow: var(--shadow-sm);
}

.input-group {
  margin-bottom: 18px;
}

.input-group label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 6px;
}

.input-group input {
  width: 100%;
  padding: 13px 16px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: 15px;
  color: var(--text);
  background: var(--bg);
  transition: all var(--transition);
}

.input-group input:focus {
  outline: none;
  border-color: var(--primary-light);
  background: var(--surface);
  box-shadow: 0 0 0 3px var(--primary-soft);
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: var(--gradient-primary);
  color: white;
  border: none;
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform var(--transition), box-shadow var(--transition);
  box-shadow: 0 4px 16px rgba(26, 92, 58, 0.3);
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(26, 92, 58, 0.4);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

.message {
  margin-top: 14px;
  font-size: 0.85rem;
  text-align: center;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  font-weight: 500;
}

.message.error {
  color: #b91c1c;
  background: #fef2f2;
  border: 1px solid #fecaca;
}

.message.success {
  color: #15803d;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
}

@media (min-width: 768px) {
  .login-wrapper {
    max-width: 440px;
  }
}
</style>
