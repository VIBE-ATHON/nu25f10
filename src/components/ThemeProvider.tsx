import React, { createContext, useContext, useEffect, useState } from 'react'
import { ThemeType } from '../lib/database.types'

interface ThemeContextType {
  theme: ThemeType
  setTheme: (theme: ThemeType) => void
  themes: { value: ThemeType; label: string; description: string }[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

const themes = [
  { value: 'light' as ThemeType, label: 'Light', description: 'Clean and bright' },
  { value: 'dark' as ThemeType, label: 'Dark', description: 'Easy on the eyes' },
  { value: 'solarized' as ThemeType, label: 'Solarized', description: 'Balanced contrast' },
  { value: 'pastel' as ThemeType, label: 'Pastel', description: 'Soft and gentle' },
  { value: 'highContrast' as ThemeType, label: 'High Contrast', description: 'Maximum accessibility' },
  { value: 'gradientDynamic' as ThemeType, label: 'Gradient Dynamic', description: 'Interactive and vibrant' }
]

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeType>(() => {
    const saved = localStorage.getItem('theme')
    return (saved as ThemeType) || 'gradientDynamic'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
    
    // Apply theme classes to document
    const root = document.documentElement
    root.className = root.className.replace(/theme-\w+/g, '')
    root.classList.add(`theme-${theme}`)

    // Apply CSS custom properties for each theme
    const themeStyles = {
      light: {
        '--bg-primary': '255 255 255',
        '--bg-secondary': '248 250 252',
        '--text-primary': '15 23 42',
        '--text-secondary': '71 85 105',
        '--border': '226 232 240',
        '--accent': '59 130 246',
        '--accent-hover': '37 99 235',
        '--success': '34 197 94',
        '--warning': '245 158 11',
        '--error': '239 68 68',
        '--card-bg': '255 255 255',
        '--shadow': '0 1px 3px 0 rgb(0 0 0 / 0.1)'
      },
      dark: {
        '--bg-primary': '15 23 42',
        '--bg-secondary': '30 41 59',
        '--text-primary': '248 250 252',
        '--text-secondary': '148 163 184',
        '--border': '51 65 85',
        '--accent': '56 189 248',
        '--accent-hover': '14 165 233',
        '--success': '34 197 94',
        '--warning': '245 158 11',
        '--error': '239 68 68',
        '--card-bg': '30 41 59',
        '--shadow': '0 1px 3px 0 rgb(0 0 0 / 0.3)'
      },
      solarized: {
        '--bg-primary': '253 246 227',
        '--bg-secondary': '238 232 213',
        '--text-primary': '101 123 131',
        '--text-secondary': '147 161 161',
        '--border': '238 232 213',
        '--accent': '38 139 210',
        '--accent-hover': '42 161 152',
        '--success': '133 153 0',
        '--warning': '181 137 0',
        '--error': '220 50 47',
        '--card-bg': '253 246 227',
        '--shadow': '0 1px 3px 0 rgb(101 123 131 / 0.1)'
      },
      pastel: {
        '--bg-primary': '255 251 254',
        '--bg-secondary': '253 244 255',
        '--text-primary': '112 26 117',
        '--text-secondary': '134 25 143',
        '--border': '244 114 182',
        '--accent': '236 72 153',
        '--accent-hover': '219 39 119',
        '--success': '34 197 94',
        '--warning': '245 158 11',
        '--error': '239 68 68',
        '--card-bg': '255 251 254',
        '--shadow': '0 1px 3px 0 rgb(244 114 182 / 0.1)'
      },
      highContrast: {
        '--bg-primary': '0 0 0',
        '--bg-secondary': '17 17 17',
        '--text-primary': '255 255 255',
        '--text-secondary': '255 255 255',
        '--border': '255 255 255',
        '--accent': '255 255 0',
        '--accent-hover': '255 255 255',
        '--success': '0 255 0',
        '--warning': '255 255 0',
        '--error': '255 0 0',
        '--card-bg': '17 17 17',
        '--shadow': '0 0 10px rgb(255 255 255 / 0.3)'
      },
      gradientDynamic: {
        '--bg-primary': '15 23 42',
        '--bg-secondary': '30 41 59',
        '--text-primary': '248 250 252',
        '--text-secondary': '148 163 184',
        '--border': '51 65 85',
        '--accent': '168 85 247',
        '--accent-hover': '147 51 234',
        '--success': '34 197 94',
        '--warning': '245 158 11',
        '--error': '239 68 68',
        '--card-bg': 'rgba(30, 41, 59, 0.8)',
        '--shadow': '0 8px 32px 0 rgb(168 85 247 / 0.2)'
      }
    }

    const styles = themeStyles[theme]
    Object.entries(styles).forEach(([property, value]) => {
      root.style.setProperty(property, value)
    })
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}