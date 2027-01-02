import { useState } from 'react'
import { supabase } from './supabase'
import dogSus from './assets/dog-sus.webp'

export default function RejectClaim({ claim, borrowerName, onClose, onDone }) {
  const [reason, setReason] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setErr('')
    const { error } = await supabase.rpc('answer_claim', { cid: claim.id, accept: false, reason: reason.trim() || null })
    setBusy(false)
    if (error) return setErr(error.message)
    onDone()
    onClose()
  }

  return (
    <div className="confirm-overlay" onClick={() => !busy && onClose()} onKeyDown={e => e.key === 'Escape' && !busy && onClose()}>
      <div className="confirm-wrap" role="dialog" aria-modal="true" aria-labelledby="rej-title" onClick={e => e.stopPropagation()}>
        <img className="confirm-dog" src={dogSus} alt="" aria-hidden="true" />
        <form className="confirm-card pay-form" onSubmit={submit}>
          <h2 id="rej-title">Hindi mo pa natatanggap?</h2>
          <p>Sasabihin natin kay <b>{borrowerName}</b> na hindi pa ito na-confirm. Puwede mo siyang bigyan ng dahilan.</p>
          <input value={reason} maxLength={100} placeholder="Dahilan (opsyonal)" aria-label="Dahilan" autoFocus onChange={e => setReason(e.target.value)} />
          {err && <p className="err" role="alert">{err}</p>}
          <div className="confirm-actions">
            <button type="button" onClick={onClose} disabled={busy}>Balik</button>
            <button className="yes" disabled={busy}>{busy ? 'Sandali...' : 'Ipadala ang sagot'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
