import CharacterScene from './components/CharacterScene'
import ParticlesCanvas from './components/ParticlesCanvas'
import WeatherWidget from './components/WeatherWidget'
import LightningCanvas from './components/LightningCanvas'
import LampCanvas from './components/LampCanvas'
import HyperScroll from './components/HyperScroll'

function App() {
  return (
    <HyperScroll
      fixedParallax={
        <>
          <ParticlesCanvas />
          <CharacterScene />
          <LightningCanvas />
        </>
      }
      fixedStatic={<LampCanvas />}
      scrollContent={<WeatherWidget />}
    />
  )
}

export default App
