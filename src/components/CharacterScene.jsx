import styles from './CharacterScene.module.css'

function CharacterScene() {
  return (
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMinYMin meet" className={styles.svgScene}>
      <defs>
        <clipPath id="viewport-clip">
          <rect x="0" y="0" width="1920" height="1080" />
        </clipPath>
      </defs>
      <g clipPath="url(#viewport-clip)">
        <image width="1920" height="1080" href="/人物.svg" />
        <image x="-150" y="-100" width="2220" height="1280" href="/帽子.svg" className={styles.head} />
        <image y="-250" width="1920" height="1580" href="/手臂.svg" className={styles.arm} />
      </g>
    </svg>
  )
}

export default CharacterScene
