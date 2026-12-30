import { useState } from 'react'
import { supabase } from './supabase'

export default function Account({ user, currentName, onClose, onChanged }) {
  const [name, setName] = useState(currentName)
  const [nameMsg, setNameMsg] = useState(null) // { ok, text }
  const [busyName, setBusyName] = useState(false)

  const [cur, setCur] = useState('')
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [show, setShow] = useState(false)
  const [pwMsg, setPwMsg] = useState(null)
  const [busyPw, setBusyPw] = useState(false)

  async function saveName(e) {
    e.preventDefault()
    const n = name.trim()
    if (!n) return setNameMsg({ ok: false, text: 'Maglagay ng pangalan.' })
    setBusyName(true)
    setNameMsg(null)
    const { error } = await supabase.rpc('update_my_name', { new_name: n })
    if (!error) await supabase.auth.updateUser({ data: { name: n } }) // keeps the name on your login in step
    setBusyName(false)
    if (error) return setNameMsg({ ok: false, text: error.message })
    setName(n)
    setNameMsg({ ok: true, text: 'Na-save na ang bagong pangalan mo.' })
    onChanged?.()
  }

  async function savePassword(e) {
    e.preventDefault()
    if (pw.length < 6) return setPwMsg({ ok: false, text: 'Hindi bababa sa 6 na character ang bagong password.' })
    if (pw !== pw2) return setPwMsg({ ok: false, text: 'Hindi magkapareho ang bagong password at ang inulit mo.' })
    if (pw === cur) return setPwMsg({ ok: false, text: 'Pareho lang ito sa kasalukuyan mong password.' })
    setBusyPw(true)
    setPwMsg(null)
    // prove it is really you before changing it
    const check = await supabase.auth.signInWithPassword({ email: user.email, password: cur })
    if (check.error) {
      setBusyPw(false)
      return setPwMsg({ ok: false, text: 'Mali ang kasalukuyan mong password.' })
    }
    const { error } = await supabase.auth.updateUser({ password: pw })
    setBusyPw(false)
    if (error) return setPwMsg({ ok: false, text: error.message })
    setCur('')
    setPw('')
    setPw2('')
    setPwMsg({ ok: true, text: 'Napalitan na ang password mo.' })
  }

  const type = show ? 'text' : 'password'

  return (
    <div className="confirm-overlay" onClick={onClose} onKeyDown={e => e.key === 'Escape' && onClose()}>
      <div className="mem-card acct" role="dialog" aria-modal="true" aria-labelledby="acct-title" onClick={e => e.stopPropagation()}>
        <div className="mem-head">
          <h2 id="acct-title">Account mo</h2>
          <button autoFocus onClick={onClose}>Isara</button>
        </div>
        <p className="mem-sub">{user.email}</p>

        <h3>Pangalan</h3>
        <form onSubmit={saveName}>
          <label>
            Ito ang makikita ng barkada mo
            <input value={name} maxLength={30} required autoComplete="name" onChange={e => setName(e.target.value)} />
          </label>
          {nameMsg && <p className={nameMsg.ok ? 'okmsg' : 'err'} role={nameMsg.ok ? 'status' : 'alert'}>{nameMsg.text}</p>}
          <button className="save" disabled={busyName || name.trim() === currentName}>{busyName ? 'Sandali...' : 'I-save ang pangalan'}</button>
        </form>

        <h3>Password</h3>
        <form onSubmit={savePassword}>
          <label>
            Kasalukuyang password
            <input type={type} value={cur} required autoComplete="current-password" onChange={e => setCur(e.target.value)} />
          </label>
          <label>
            Bagong password
            <input type={type} value={pw} required minLength={6} autoComplete="new-password" onChange={e => setPw(e.target.value)} />
          </label>
          <label>
            Ulitin ang bagong password
            <input type={type} value={pw2} required minLength={6} autoComplete="new-password" onChange={e => setPw2(e.target.value)} />
          </label>
          <label className="switch show">
            <input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} />
            <span>Ipakita ang password</span>
          </label>
          {pwMsg && <p className={pwMsg.ok ? 'okmsg' : 'err'} role={pwMsg.ok ? 'status' : 'alert'}>{pwMsg.text}</p>}
          <button className="save" disabled={busyPw}>{busyPw ? 'Sandali...' : 'Palitan ang password'}</button>
        </form>
      </div>
    </div>
  )
}
