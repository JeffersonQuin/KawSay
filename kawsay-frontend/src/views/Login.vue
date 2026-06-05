<template>
  <div class="login-container">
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
        <input 
          v-model="email" 
          type="email" 
          placeholder="Correo electrónico"
          required
        />
        <input 
          v-model="password" 
          type="password" 
          placeholder="Contraseña"
          required
        />
        <input 
          v-if="activeTab === 'register'"
          v-model="nombre" 
          type="text" 
          placeholder="Tu nombre"
          required
        />
        
        <button type="submit" :disabled="loading">
          {{ loading ? 'Procesando...' : (activeTab === 'login' ? 'Ingresar' : 'Registrarse') }}
        </button>
        
        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="mensajeExito" class="success">{{ mensajeExito }}</p>
      </form>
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
  
  console.log('Intentando registro con:', email.value, nombre.value)
  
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
    
    console.log('Respuesta de registro:', { data, error: registerError })
    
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
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  background: white;
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
}

.tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}

.tabs button {
  flex: 1;
  padding: 10px;
  background: none;
  border: none;
  border-bottom: 2px solid #e0e0e0;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.tabs button.active {
  border-bottom-color: #667eea;
  color: #667eea;
}

input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
  box-sizing: border-box;
}

input:focus {
  outline: none;
  border-color: #667eea;
}

button[type="submit"] {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}

button[type="submit"]:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #e74c3c;
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
}

.success {
  color: #27ae60;
  margin-top: 10px;
  font-size: 14px;
  text-align: center;
}
</style>