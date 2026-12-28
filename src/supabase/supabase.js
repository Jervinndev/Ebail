import { createClient } from '@supabase/supabase-js'

const url = 'https://zchxlamvoddymqxtgahp.supabase.co/'
const key = 'sb_publishable_CRlA2GodtgDteixKDCCwRg_NGf50ydA'

function getRememberMePreference() {
  const match = document.cookie
    .split('; ')
    .find((item) => item.startsWith('ibail_remember_me='))

  return match?.split('=')[1] === 'true'
}

function getAuthStorage() {
  return getRememberMePreference() ? window.localStorage : window.sessionStorage
}

const authStorage = {
  getItem(key) {
    return getAuthStorage().getItem(key)
  },
  setItem(key, value) {
    getAuthStorage().setItem(key, value)
  },
  removeItem(key) {
    getAuthStorage().removeItem(key)
  }
}

export const supabase = url && key
  ? createClient(url, key, {
      auth: {
        storage: authStorage,
        persistSession: true,
        autoRefreshToken: true
      }
    })
  : null

export function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase environment variables are not configured.')
  }
  return supabase
}
