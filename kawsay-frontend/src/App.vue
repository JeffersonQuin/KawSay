<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { supabase } from './lib/supabase'

supabase.auth.onAuthStateChange((_event, session) => {
  if (session?.access_token) {
    localStorage.setItem('token', session.access_token)
  } else {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
  }
})
</script>

<style>
#app {
  width: 100%;
  min-height: 100vh;
}
</style>