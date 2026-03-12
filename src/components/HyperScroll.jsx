import { useEffect, useRef } from 'react'
import styles from './HyperScroll.module.css'

const GUIDE_SECTIONS = [
    { id: 'BD-001', title: 'FIELD PROTOCOL', text: 'All agents must verify identity before engaging. Standard clearance level: OMEGA. Failure to comply results in immediate reassignment.' },
    { id: 'BD-002', title: 'THREAT ASSESSMENT', text: 'Fan encounters rated on a 1-5 scale. Level 5 events require full tactical withdrawal. Never engage solo above Level 3.' },
    { id: 'BD-003', title: 'EXTRACTION ROUTES', text: 'Primary exits are marked in red. Secondary routes through underground network. Memorize all 7 safe houses within city limits.' },
    { id: 'BD-004', title: 'COMMS PROTOCOL', text: 'Encrypted channels only. Code names mandatory. All transmissions logged for audit. Burn after reading.' },
    { id: 'BD-005', title: 'WEATHER OPS', text: 'Rain provides optimal cover. Lightning storms trigger auto-lockdown. Wind speed above 60km/h grounds all aerial support.' },
    { id: 'BD-006', title: 'NIGHT SHIFT', text: 'Enhanced surveillance from 22:00 to 06:00. Infrared sweeps every 15 minutes. Silent mode mandatory after midnight.' },
    { id: 'BD-007', title: 'CASE FILES', text: 'Serial case #4419 remains open. Evidence transport scheduled for Thursday. All witnesses under protective detail.' },
    { id: 'BD-008', title: 'OVERRIDE CODE', text: 'System override requires dual-key authorization. Biometric scan + voice confirmation. Cooldown period: 30 seconds.' },
]

function HyperScroll({ fixedParallax, fixedStatic, scrollContent }) {
    const sceneRef = useRef(null)
    const fixedLayerRef = useRef(null)
    const stateRef = useRef({ mouseX: 0, mouseY: 0, smoothX: 0, smoothY: 0 })
    const velRef = useRef(null)
    const coordRef = useRef(null)
    const fpsRef = useRef(null)
    const scrollRef = useRef(null)

  useEffect(() => {
    const state = stateRef.current
    const scene = sceneRef.current
    const fixedLayer = fixedLayerRef.current
    const scrollContainer = scrollRef.current

    const handleMouseMove = (e) => {
      state.mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      state.mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    let lastTime = 0
    let lastScroll = 0
    let rafId

    function animate(time) {
      const dt = time - lastTime
      lastTime = time

      if (fpsRef.current && time % 10 < 1) {
        fpsRef.current.textContent = Math.round(1000 / dt)
      }

      // 平滑鼠标插值
      state.smoothX += (state.mouseX - state.smoothX) * 0.06
      state.smoothY += (state.mouseY - state.smoothY) * 0.04

      // 背景层
      const bgTiltX = -state.smoothY * 5
      const bgTiltY = state.smoothX * 4
      const bgShiftX = state.smoothX * 18
      const bgShiftY = state.smoothY * 15
      if (fixedLayer) fixedLayer.style.transform = `perspective(800px) rotateX(${bgTiltX}deg) rotateY(${bgTiltY}deg) translate3d(${bgShiftX}px, ${bgShiftY}px, 0)`

      // 滚动内容层
      const scTiltX = -state.smoothY * 2.5
      const scTiltY = state.smoothX * 2.8
      const scShiftX = state.smoothX * 5
      const scShiftY = state.smoothY * 3
      if (scene) scene.style.transform = `perspective(1200px) rotateX(${scTiltX}deg) rotateY(${scTiltY}deg) translate3d(${scShiftX}px, ${scShiftY}px, 0)`

      // HUD
      if (scrollContainer) {
        const scrollTop = scrollContainer.scrollTop
        const velocity = dt > 0 ? Math.abs(scrollTop - lastScroll) / dt * 1000 : 0
        lastScroll = scrollTop
        if (velRef.current) velRef.current.textContent = velocity.toFixed(1)
        if (coordRef.current) coordRef.current.textContent = scrollTop.toFixed(0)
      }

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className={styles.root}>
      <div className={styles.scanlines} />
      <div className={styles.vignette} />
      <div className={styles.noise} />

      <div className={styles.hud}>
        <div className={styles.hudTop}>
          <span>SYS.READY</span>
          <div className={styles.hudLine} />
          <span>FPS: <strong ref={fpsRef}>60</strong></span>
        </div>
        <div className={styles.hudSide}>
          SCROLL VELOCITY // <strong ref={velRef}>0.0</strong>
        </div>
        <div className={styles.hudBottom}>
          <span>COORD: <strong ref={coordRef}>000</strong></span>
          <div className={styles.hudLine} />
          <span>BIGDICK DUTY GUIDE [BETA]</span>
        </div>
      </div>

      {/* 固定层（不动）：灯光 */}
      <div className={styles.staticLayer}>
        {fixedStatic}
      </div>

      {/* 固定层（跟随鼠标视差）：SVG角色/粒子/雨滴/闪电 */}
      <div className={styles.fixedLayer} ref={fixedLayerRef}>
        {fixedParallax}
      </div>

      <div className={styles.scrollContainer} ref={scrollRef}>
        <div className={styles.scene} ref={sceneRef}>
          {/* 首屏占位（让固定层内容透出） */}
          <section className={styles.heroSection} />

          {/* WeatherWidget（Bigdick Duty Guide 内容）作为第一个滚动区块 */}
          <section className={styles.guideSection}>
            <div className={styles.scrollWidget}>
              {scrollContent}
            </div>
          </section>

          {GUIDE_SECTIONS.map((section, i) => (
            <section key={section.id} className={styles.guideSection}>
              <div className={styles.guideCard}>
                <div className={styles.guideHeader}>
                  <span className={styles.guideId}>{section.id}</span>
                  <div className={styles.guideDot} />
                </div>
                <h2 className={styles.guideTitle}>{section.title}</h2>
                <p className={styles.guideText}>{section.text}</p>
                <div className={styles.guideFooter}>
                  <span>SECTION {String(i + 1).padStart(2, '0')}/{String(GUIDE_SECTIONS.length).padStart(2, '0')}</span>
                  <span>CLASSIFIED</span>
                </div>
              </div>
              {i % 2 === 0 && (
                <div className={styles.bigLabel}>{section.title}</div>
              )}
            </section>
          ))}

          <section className={styles.endSection}>
            <div className={styles.endText}>// END OF TRANSMISSION //</div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default HyperScroll
