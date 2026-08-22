import { memo } from 'react'

const ITEMS = [
  'lts/argon',
  'lts/boron',
  'lts/carbon',
  'lts/dubnium',
  'lts/erbium',
  'lts/fermium',
  'lts/gallium',
  'lts/germanium',
  'lts/hydrogen',
  'lts/iron',
  'node',
  'iojs',
]

const Track = ({ hidden }) => (
  <ul className="ticker-track" aria-hidden={hidden || undefined}>
    {ITEMS.map((item) => (
      <li key={item}>
        <span className="ticker-item">{item}</span>
        <span className="ticker-sep" aria-hidden="true">
          //
        </span>
      </li>
    ))}
  </ul>
)

const MemoTrack = memo(Track)

function Ticker() {
  return (
    <div className="ticker" role="marquee">
      <span className="ticker-label">LTS 谱系</span>
      <div className="ticker-window">
        <MemoTrack />
        <MemoTrack hidden />
      </div>
    </div>
  )
}

export default memo(Ticker)
