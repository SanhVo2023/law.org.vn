'use client'
import { useEffect } from 'react'

// 404 responses are served as Next's error shell and rendered on the client,
// where the inline ThemeScript never runs, so dark-scheme visitors got the light
// theme on "page not found". This applies the same rule once React mounts; on
// normal pages the class is already set and this changes nothing.
export function ThemeSync() {
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      if (saved === 'dark' || (!saved && prefersDark)) document.documentElement.classList.add('dark')
    } catch {}
  }, [])
  return null
}
