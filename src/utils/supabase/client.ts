import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  let url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (typeof document !== 'undefined') {
    const cookies = document.cookie.split(';');
    const urlCookie = cookies.find(c => c.trim().startsWith('supabase_url='));
    const keyCookie = cookies.find(c => c.trim().startsWith('supabase_anon_key='));

    if (urlCookie) {
      url = decodeURIComponent(urlCookie.split('=')[1].trim());
    }
    if (keyCookie) {
      anonKey = decodeURIComponent(keyCookie.split('=')[1].trim());
    }
  }

  return createBrowserClient(url || '', anonKey || '')
}
