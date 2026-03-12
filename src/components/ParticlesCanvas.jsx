import { useEffect, useRef } from 'react'
import styles from './ParticlesCanvas.module.css'

function ParticlesCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    class Circulo {
      constructor(x, y, size) {
        this.x = x
        this.y = y
        this.size = size
      }
    }

    let circulos = []
    let timer = 0
    let requestID

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    function initArr() {
      circulos = []
      for (let i = 0; i < 300; i++) {
        // 水平镜像原效果：从 [-2w, -0.2w] 出发向右运动，65帧后进入视口
        const randomX =
          Math.floor(Math.random() * (canvas.width * 1.8 + 1)) - canvas.width * 2
        const randomY =
          Math.floor(Math.random() * (canvas.height * 1.2)) - canvas.height * 0.1
        const size = canvas.width / 1000
        circulos.push(new Circulo(randomX, randomY, size))
      }
    }

    function draw() {
      timer++
      context.setTransform(1, 0, 0, 1, 0, 0)

      const distanceX = canvas.width / 80
      const growthRate = canvas.width / 1000

      context.fillStyle = 'black'
      context.clearRect(0, 0, canvas.width, canvas.height)

      circulos.forEach((circulo) => {
        context.beginPath()

        if (timer < 65) {
          circulo.x = circulo.x + distanceX
          circulo.size = circulo.size + growthRate
        }

        if (timer > 65 && timer < 500) {
          circulo.x = circulo.x + distanceX * 0.02
          circulo.size = circulo.size + growthRate * 0.2
        }

        context.arc(circulo.x, circulo.y, circulo.size, 0, Math.PI * 2)
        context.fill()
      })

      requestID = requestAnimationFrame(draw)
      if (timer > 500) cancelAnimationFrame(requestID)
    }

    function handleResize() {
      resize()
      timer = 0
      cancelAnimationFrame(requestID)
      context.reset()
      initArr()
      draw()
    }

    resize()
    initArr()
    draw()

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(requestID)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.particlesCanvas} />
}

export default ParticlesCanvas
