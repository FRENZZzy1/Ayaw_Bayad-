import { useState } from 'react'
import { supabase } from './supabase'
import { METHODS, needsRef } from './methods'
import dogLook from './assets/dog-look.webp'
import coin from './assets/coin.webp'

const peso = n => '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

export default function ReportPayment({ debt, left, lenderName, onClose, onDone }) {
  const [amt, setAmt] = useState(String(left))
  const [method, setMethod] = useState('cash')
  const [ref, setRef] = useState('')
  const [paidOn, setPaidOn] = useState(today())
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const value = Math.round(Number(amt) * 100) / 100
    if (!(value > 0)) return setErr('Maglagay ng halagang higit sa zero.')
    if (value > left) return setErr(`Sobra ito. ${peso(left)} na lang ang natitira.`)
    if (needsRef(method) && !ref.trim()) return setErr('Ilagay ang reference number para makita ng nagpautang na totoo ito.')
    setBusy(true)
    setErr('')
    const { error } = await supabase.rpc('report_payment', {
      did: debt.id, amt: value, pmethod: method, pref: ref.trim() || null, ppaid_on: paidOn, pnote: note.trim() || null,
    })
    setBusy(false)
    if (error) {
      return setErr(/pending/i.test(error.message) ? 'May report ka nang naghihintay ng confirm sa utang na ito.' : error.message)
    }
    setSent(true)
    onDone()
    setTimeout(onClose, 1500)
  }

  const locked = busy || sent

  return (
    <div className="confirm-overlay" onClick={() => !locked && onClose()} onKeyDown={e => e.key === 'Escape' && !locked && onClose()}>
      <div className="confirm-wrap" role="dialog" aria-modal="true" aria-labelledby="rep-title" onClick={e => e.stopPropagation()}>
        <img className="confirm-dog" src={dogLook} alt="" aria-hidden="true" />
        <img className={`pay-coin${sent ? ' drop' : ''}`} src={coin} alt="" aria-hidden="true" />
        <form className={`confirm-card pay-form${sent ? ' done' : ''}`} onSubmit={submit}>
          <h2 id="rep-title">Nabayaran mo na?</h2>
          <p>Ipapadala ito kay <b>{lenderName}</b> para i-confirm. Kapag sinang-ayunan niya, mailalagay na ito sa talaan.</p>

          <label>
            Magkano ang binayad mo?
            <input type="number" inputMode="decimal" min="0.01" step="0.01" max={left} value={amt} required
              onChange={e => setAmt(e.target.value)} />
          </label>

          <div className="chips" role="radiogroup" aria-label="Paraan ng bayad">
            {Object.entries(METHODS).map(([key, label]) => (
              <button type="button" key={key} role="radio" aria-checked={method === key} onClick={() => setMethod(key)}>{label}</button>
            ))}
          </div>

          {method !== 'cash' && (
            <label>
              {needsRef(method) ? 'Reference number' : 'Detalye ng bayad (opsyonal)'}
              <input value={ref} maxLength={60} required={needsRef(method)} onChange={e => setRef(e.target.value)}
                placeholder={needsRef(method) ? 'hal. 1234 567 890' : 'hal. ipinadala sa tindahan'} />
            </label>
          )}

          <label>
            Petsa ng bayad
            <input type="date" max={today()} value={paidOn} required onChange={e => setPaidOn(e.target.value)} />
          </label>
          <label>
            Note (opsyonal)
            <input value={note} maxLength={100} onChange={e => setNote(e.target.value)} />
          </label>

          {err && <p className="err" role="alert">{err}</p>}
          <div className="confirm-actions">
            <button type="button" onClick={onClose} disabled={locked}>Hindi pa</button>
            <button className="yes" disabled={locked}>{busy ? 'Sandali...' : 'Ipadala'}</button>
          </div>
          {sent && <span className="confirm-stamp" aria-hidden="true" style={{ fontSize: '1.5rem' }}>NAIPADALA</span>}
        </form>
      </div>
      {sent && <span className="sr-only" role="status">Naipadala na ang report ng bayad.</span>}
    </div>
  )
}
