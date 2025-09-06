import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'

interface MousePosition {
  x: number
  y: number
}

export const InteractiveBackground: React.FC = () => {
  const { theme } = useTheme()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mousePos, setMousePos] = useState<MousePosition>({ x: 0, y: 0 })
  const animationRef = useRef<number>()

  // Theme-based color schemes
  const colorSchemes = {
    light: {
      primary: [135, 206, 235],    // Sky blue
      secondary: [255, 182, 193],  // Light pink
      accent: [144, 238, 144]      // Light green
    },
    dark: {
      primary: [75, 0, 130],       // Indigo
      secondary: [25, 25, 112],    // Midnight blue
      accent: [72, 61, 139]        // Dark slate blue
    },
    solarized: {
      primary: [181, 137, 0],      // Solarized yellow
      secondary: [203, 75, 22],    // Solarized orange
      accent: [38, 139, 210]       // Solarized blue
    },
    pastel: {
      primary: [255, 182, 193],    // Light pink
      secondary: [173, 216, 230],  // Light blue
      accent: [221, 160, 221]      // Plum
    },
    highContrast: {
      primary: [255, 255, 255],    // White
      secondary: [255, 255, 0],    // Yellow
      accent: [0, 255, 255]        // Cyan
    },
    gradientDynamic: {
      primary: [255, 0, 150],      // Hot pink
      secondary: [0, 204, 255],    // Sky blue
      accent: [128, 0, 255]        // Purple
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const colors = colorSchemes[theme] || colorSchemes.gradientDynamic

    const animate = (timestamp: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create multiple gradient layers
      const time = timestamp * 0.001

      // Base gradient
      const gradient1 = ctx.createRadialGradient(
        canvas.width * (0.3 + mousePos.x * 0.4),
        canvas.height * (0.3 + mousePos.y * 0.4),
        0,
        canvas.width * (0.3 + mousePos.x * 0.4),
        canvas.height * (0.3 + mousePos.y * 0.4),
        Math.max(canvas.width, canvas.height) * 0.8
      )

      gradient1.addColorStop(0, `rgba(${colors.primary[0]}, ${colors.primary[1]}, ${colors.primary[2]}, ${0.4 + mousePos.x * 0.3})`)
      gradient1.addColorStop(0.5, `rgba(${colors.secondary[0]}, ${colors.secondary[1]}, ${colors.secondary[2]}, ${0.2 + mousePos.y * 0.2})`)
      gradient1.addColorStop(1, `rgba(${colors.accent[0]}, ${colors.accent[1]}, ${colors.accent[2]}, 0.1)`)

      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Secondary animated gradient
      const gradient2 = ctx.createRadialGradient(
        canvas.width * (0.7 + Math.sin(time * 0.5) * 0.2),
        canvas.height * (0.7 + Math.cos(time * 0.3) * 0.2),
        0,
        canvas.width * (0.7 + Math.sin(time * 0.5) * 0.2),
        canvas.height * (0.7 + Math.cos(time * 0.3) * 0.2),
        Math.max(canvas.width, canvas.height) * 0.6
      )

      gradient2.addColorStop(0, `rgba(${colors.accent[0]}, ${colors.accent[1]}, ${colors.accent[2]}, ${0.3 + Math.sin(time) * 0.1})`)
      gradient2.addColorStop(0.7, `rgba(${colors.primary[0]}, ${colors.primary[1]}, ${colors.primary[2]}, ${0.15 + Math.cos(time * 1.2) * 0.05})`)
      gradient2.addColorStop(1, 'rgba(0, 0, 0, 0)')

      ctx.globalCompositeOperation = 'multiply'
      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Third layer for complexity
      ctx.globalCompositeOperation = 'screen'
      const gradient3 = ctx.createLinearGradient(
        0, 0,
        canvas.width + Math.sin(time * 0.8) * 200,
        canvas.height + Math.cos(time * 0.6) * 200
      )

      gradient3.addColorStop(0, `rgba(${colors.secondary[0]}, ${colors.secondary[1]}, ${colors.secondary[2]}, ${0.1 + mousePos.y * 0.1})`)
      gradient3.addColorStop(0.5, `rgba(${colors.accent[0]}, ${colors.accent[1]}, ${colors.accent[2]}, ${0.05 + mousePos.x * 0.05})`)
      gradient3.addColorStop(1, `rgba(${colors.primary[0]}, ${colors.primary[1]}, ${colors.primary[2]}, 0.08)`)

      ctx.fillStyle = gradient3
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.globalCompositeOperation = 'source-over'

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [theme, mousePos])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        opacity: theme === 'gradientDynamic' ? 1 : 0.6,
        mixBlendMode: theme === 'dark' ? 'multiply' : 'normal'
      }}
    />
  )
}