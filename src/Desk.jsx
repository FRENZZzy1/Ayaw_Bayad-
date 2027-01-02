import { memo } from 'react'
import bill from './assets/bill.webp'
import coin from './assets/coin.webp'
import dog from './assets/dog.webp'

// the desk around the notebook: props on wide screens, slow floating money and dogs.
// skipped on phones to keep them smooth
const lite = typeof window !== 'undefined' && window.matchMedia('(max-width:860px), (pointer:coarse)').matches

const ITEMS = [[coin, 48], [bill, 120], [dog, 76], [coin, 64], [bill, 100], [coin, 40], [dog, 60], [coin, 56]]

function Pencil() {
  return (
    <svg className="desk-prop desk-pencil" viewBox="0 0 300 32" aria-hidden="true">
      <rect x="0" y="4" width="24" height="24" rx="6" fill="#f08a9b" />
      <rect x="22" y="4" width="22" height="24" fill="#b8bec9" />
      <path d="M28 4v24M34 4v24M40 4v24" stroke="#8a919e" strokeWidth="1.5" />
      <rect x="44" y="4" width="192" height="24" fill="#ffe866" />
      <rect x="44" y="4" width="192" height="6" fill="#fff3a0" />
      <rect x="44" y="22" width="192" height="6" fill="#e6c93f" />
      <polygon points="236,4 236,28 290,16" fill="#f2c9a0" />
      <polygon points="276,11 276,21 292,16" fill="#2b2b3a" />
    </svg>
  )
}

function Ruler() {
  return (
    <svg className="desk-prop desk-ruler" viewBox="0 0 70 450" aria-hidden="true">
      <rect x="1" y="1" width="68" height="448" rx="6" fill="#ffe866" stroke="#173a8c" strokeWidth="2" />
      {Array.from({ length: 43 }, (_, i) => {
        const y = 12 + i * 10
        const len = i % 10 === 0 ? 30 : i % 5 === 0 ? 22 : 14
        return <line key={i} x1="1" x2={1 + len} y1={y} y2={y} stroke="#173a8c" strokeWidth="2" />
      })}
      {[1, 2, 3, 4].map(n => (
        <text key={n} x="38" y={12 + n * 100 + 5} fontSize="16" fontWeight="700" fill="#173a8c" fontFamily="Kalam, cursive">{n}</text>
      ))}
    </svg>
  )
}

export default memo(function Desk() {
  if (lite) return null
  return (
    <>
      <Pencil />
      <Ruler />
      <div className="desk-prop desk-note" aria-hidden="true">
        <b>TODO</b>
        <span>Wag kalimutan maningil!</span>
      </div>
      {ITEMS.map(([src, w], i) => (
        <img key={i} className="desk-item" src={src} alt="" aria-hidden="true" draggable="false"
          style={{ left: `${(i * 13 + 4) % 94}%`, width: w, animationDuration: `${22 + (i % 5) * 5}s`, animationDelay: `-${(i * 4.3) % 30}s`,
            '--sway': `${(i % 2 ? 1 : -1) * (40 + (i % 4) * 25)}px`, '--spin': `${(i % 2 ? 1 : -1) * (140 + i * 30)}deg` }} />
      ))}
    </>
  )
})
