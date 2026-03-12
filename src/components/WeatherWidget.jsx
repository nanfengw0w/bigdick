import { useEffect, useRef } from 'react'
import styles from './WeatherWidget.module.css'

const forecast = [
  { date: 'Today',  chance: '99%', desc: 'Work from home', event: 'Fans waiting everywhere + serial murder case pending' },
  { date: '3/11',  chance: '85%', desc: 'Work from home', event: 'Fan gathering + evidence transport' },
  { date: '3/12', chance: '60%', desc: 'Go out with caution', event: 'Media siege + suspect summons' },
  { date: '3/13',  chance: '15%', desc: 'Field duty allowed', event: 'Fans dispersed + case closing' },
  { date: '3/14',  chance: '5%', desc: 'Normal duty', event: 'Citywide security upgraded + case solved' },
]

function WeatherWidget() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !container.animate) return

    const allElements = container.querySelectorAll(
      `*:not(.${styles.lightning}):not(footer)`
    )

    const animations = Array.from(allElements).map((el, i) => {
      el.style.willChange = 'transform'
      return el.animate(
        [
          { transform: getRandomizedTransform(i, true) },
          { transform: getRandomizedTransform(i, false) },
        ],
        {
          duration: Math.random() * 300 + 500,
          iterations: Infinity,
          easing: 'ease-in-out',
          direction: 'alternate',
        }
      )
    })

    return () => {
      animations.forEach((a) => a.cancel())
    }
  }, [])

  return (
    <div ref={containerRef} className={styles.widget}>
      <div className={styles.today}>
        <h1>Bigdick Duty Guide</h1>
        <p>
          <b>High risk of being surrounded by fans</b>
          <b>+</b>
          <b>unexpected situations during investigations.</b>
        </p>
      </div>


      <table className={styles.forecast}>
        <tbody>
          {forecast.map((row) => (
            <tr key={row.date} className={row.weekend ? styles.weekend : ''}>
              <td>{row.date}</td>
              <td className={styles.chance}>{row.chance}</td>
              <td className={styles.description}>
                {row.desc}
                <b>{row.event}</b>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer className={styles.footer}>
        <p className={styles.tag}>
          &quot;Are fans still lurking? Is the risk level above 10%?
          Then work&nbsp;from&nbsp;home!&quot;
        </p>
      </footer>
    </div>
  )
}

function getRandomizedTransform(i, isFrom) {
  if (isFrom) {
    return `translate3d(${Math.random() * -10}px,${Math.random() * (i % 2 === 0 ? -10 : 10)}px,-3px) rotateX(-2deg)`
  }
  return `translate3d(${Math.random() * 10}px,${Math.random() * (i % 2 === 0 ? 10 : -10)}px,-3px) rotateX(4deg)`
}

export default WeatherWidget
