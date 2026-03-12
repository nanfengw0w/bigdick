import { useEffect, useRef } from 'react'

function LampCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, msTimer = 0, rafId

    // 灯光中心：对齐 WeatherWidget 中心
    // widget: right 14vw, width 560px → 中心 x ≈ W - 14vw - 280
    function getLampX() {
      return W - W * 0.14 - 280
    }

    function resize() {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }

    function draw() {
      msTimer += 16
      ctx.clearRect(0, 0, W, H)

      const lampX = getLampX()
      const lampY = 80 // 光源 y 位置（靠近顶部）

      // sin/cos 时间驱动晃动（振幅 20px）
      const sinGlowMod = 50 * Math.sin(msTimer / 500)
      const cosGlowMod = 50 * Math.cos((msTimer + 0.5 * sinGlowMod) /500)

      // 径向渐变光晕：内圆在光源处，外圆大幅下移模拟向地面照射
      // 外圆半径必须大于两圆心距离（≈500+偏移），否则渐变退化消失
      const grdGlow = ctx.createRadialGradient(
        lampX, lampY, 0,
        lampX - 3 + sinGlowMod, lampY + 500, 580 + cosGlowMod
      )
      grdGlow.addColorStop(0.0, 'rgba(220, 240, 160, 1)')
      grdGlow.addColorStop(0.2, 'rgba(180, 240, 160, 0.4)')
      grdGlow.addColorStop(0.4, 'rgba(140, 240, 160, 0.2)')
      grdGlow.addColorStop(1.0, 'rgba(140, 240, 160, 0)')
      ctx.fillStyle = grdGlow
      ctx.fillRect(0, 0, W, H)

      rafId = requestAnimationFrame(draw)
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 101,
      }}
    />
  )
}

export default LampCanvas
