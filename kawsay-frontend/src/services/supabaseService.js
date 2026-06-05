import { supabase } from '../lib/supabase'

// Autenticación
export const authService = {
  async login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (error) throw error
    return data
  },

  async register(email, password, nombre) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nombre }
      }
    })
    if (error) throw error
    
    // Crear perfil
    if (data.user) {
      await supabase.from('perfiles').insert([
        { id: data.user.id, nombre }
      ])
    }
    return data
  },

  async logout() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
  },

  getCurrentUser() {
    return supabase.auth.getUser()
  },

  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback)
  }
}

// Servicio de idiomas
export const idiomaService = {
  async getAll() {
    const { data, error } = await supabase
      .from('idiomas')
      .select(`
        *,
        palabras:palabras(count)
      `)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data.map(idioma => ({
      ...idioma,
      total_palabras: idioma.palabras?.[0]?.count || 0
    }))
  },

  async create(idiomaData) {
    const { data: { user } } = await supabase.auth.getUser()
    const { data, error } = await supabase
      .from('idiomas')
      .insert([{ ...idiomaData, created_by: user.id }])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('idiomas')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  async update(id, idiomaData) {
    const { data, error } = await supabase
      .from('idiomas')
      .update(idiomaData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase
      .from('idiomas')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}

// Servicio de palabras
export const palabraService = {
  async getByLanguage(idiomaId) {
    const { data, error } = await supabase
      .from('palabras')
      .select(`
        *,
        audios(*)
      `)
      .eq('idioma_id', idiomaId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  async create(palabraData) {
    const { data: { user } } = await supabase.auth.getUser()
    const { data, error } = await supabase
      .from('palabras')
      .insert([{ ...palabraData, created_by: user.id }])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async update(id, palabraData) {
    const { data, error } = await supabase
      .from('palabras')
      .update(palabraData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase
      .from('palabras')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}

// Servicio de audios (para Storage)
export const audioService = {
  async upload(palabraId, file) {
    const fileName = `${palabraId}_${Date.now()}.mp3`
    const { data, error } = await supabase.storage
      .from('audios')
      .upload(fileName, file)
    
    if (error) throw error
    
    // Obtener URL pública
    const { data: { publicUrl } } = supabase.storage
      .from('audios')
      .getPublicUrl(fileName)
    
    // Guardar referencia en la tabla audios
    const { error: dbError } = await supabase
      .from('audios')
      .insert([{ palabra_id: palabraId, audio_url: publicUrl }])
    
    if (dbError) throw dbError
    
    return publicUrl
  }
}