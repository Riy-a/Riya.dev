import { useEffect, useRef } from 'react'

const FRAME_WIDTH = 437
const FRAME_HEIGHT = 384
const FRAME_COUNT = 9
const FRAME_ORDER = [3, 0, 1, 2, 4, 5, 6, 7, 8]

export function AnimatedCharacter() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const sheet = new Image()
    let preparedSheet: HTMLCanvasElement | HTMLImageElement | null = null
    let targetFrame = 1
    let currentFrame = 1
    let animationFrame = 0

    const drawFrame = () => {
      if (!preparedSheet) return
      const position = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(currentFrame)))
      const sourceFrame = FRAME_ORDER[position]
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.imageSmoothingEnabled = true
      context.imageSmoothingQuality = 'high'
      context.drawImage(
        preparedSheet,
        sourceFrame * FRAME_WIDTH,
        0,
        FRAME_WIDTH,
        FRAME_HEIGHT,
        0,
        0,
        canvas.width,
        canvas.height,
      )
    }

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(((rect.width * FRAME_HEIGHT) / FRAME_WIDTH) * dpr))
      drawFrame()
    }

    const prepareSheet = () => {
      const processed = document.createElement('canvas')
      processed.width = sheet.naturalWidth
      processed.height = sheet.naturalHeight
      const processedContext = processed.getContext('2d', { willReadFrequently: true })
      if (!processedContext) return sheet

      processedContext.drawImage(sheet, 0, 0)
      const imageData = processedContext.getImageData(0, 0, processed.width, processed.height)
      const pixels = imageData.data
      for (let offset = 0; offset < pixels.length; offset += 4) {
        const r = pixels[offset]
        const g = pixels[offset + 1]
        const b = pixels[offset + 2]
        if (r >= 238 && g >= 238 && b >= 238 && Math.max(r, g, b) - Math.min(r, g, b) <= 18) {
          pixels[offset + 3] = 0
        }
      }
      processedContext.putImageData(imageData, 0, 0)
      return processed
    }

    const animate = () => {
      currentFrame += (targetFrame - currentFrame) * 0.14
      if (Math.abs(targetFrame - currentFrame) < 0.02) currentFrame = targetFrame
      drawFrame()
      animationFrame = window.requestAnimationFrame(animate)
    }

    const onLoad = () => {
      try {
        preparedSheet = prepareSheet()
      } catch {
        preparedSheet = sheet
      }
      resizeCanvas()
      animate()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        targetFrame = 1
        currentFrame = 1
        drawFrame()
        return
      }
      const hero = document.querySelector('.hero')
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
      const horizontal = Math.round(x * 8)
      if (y < 0.42) targetFrame = Math.max(1, Math.min(4, horizontal * 0.5))
      else if (y > 0.72) targetFrame = Math.max(5, Math.min(8, horizontal))
      else targetFrame = Math.max(0, Math.min(8, horizontal))
    }

    const onPointerLeave = () => {
      targetFrame = 1
    }

    sheet.onload = onLoad
    sheet.onerror = () => {
      console.error('Could not load the character sprite sheet.')
    }
    sheet.src = '/assets/images/character-sprite-sheet.png'

    window.addEventListener('resize', resizeCanvas)
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave, { passive: true })

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resizeCanvas)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      sheet.onload = null
      sheet.onerror = null
    }
  }, [])

  return (
    <div className="character-wrap">
      <canvas ref={canvasRef} width="874" height="768" role="img" aria-label="Animated Riya character" />
    </div>
  )
}
