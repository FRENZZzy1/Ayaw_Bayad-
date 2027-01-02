import { useEffect, useRef, useState } from 'react'
import { supabase } from './supabase'
import { css } from './theme'
import Loader from './Loader'
import Members from './Members'
import LogoutConfirm from './LogoutConfirm'
import Account from './Account'
import Desk from './Desk'
import ReportPayment from './ReportPayment'
import RejectClaim from './RejectClaim'
import { METHODS } from './methods'
import dogSus from './assets/dog-sus.webp'
import dogLook from './assets/dog-look.webp'
import coin from './assets/coin.webp'


const money = n => Math.round(Number(n) * 100) / 100
const paidOf = d => money((d.payments ?? []).reduce((sum, p) => sum + Number(p.amount), 0))
const leftOf = d => money(Number(d.amount) - paidOf(d))
const peso = n => '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })

const fmtDay = s => new Date(`${s}T00:00:00`).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })

const TONES = [['#173a8c', '#fff'], ['#c92a3e', '#fff'], ['#ffe866', '#2b2400'], ['#2b8a6a', '#fff']]
const initials = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase()
const toneOf = n => {
  let h = 0
  for (const c of String(n)) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return TONES[h % TONES.length]
}

// numbers roll up to their value instead of just appearing
function CountUp({ value }) {
  const [shown, setShown] = useState(0)
  const from = useRef(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = value
      setShown(value)
      return
    }
    const start = performance.now()
    const a = from.current
    let raf
    const tick = now => {
      const t = Math.min(1, (now - start) / 700)
      const v = a + (value - a) * (1 - Math.pow(1 - t, 3))
      from.current = v
      setShown(v)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <>{peso(shown)}</>
}

export default function Dashboard({ user, group, onSwitch, onLeft }) {
  const [members, setMembers] = useState([])
  const [debts, setDebts] = useState([])
  const [error, setError] = useState('')
  const [loaded, setLoaded] = useState(false)
  const [tab, setTab] = useState('collect')
  const [confirming, setConfirming] = useState(null) // debt waiting for "bayad na" confirmation
  const [busy, setBusy] = useState(false)
  const [stamped, setStamped] = useState(false)
  const [people, setPeople] = useState([]) // everyone whose name you can see (includes ex-members in old utang)
  const [requests, setRequests] = useState(0) // people waiting for your approval
  const [showMembers, setShowMembers] = useState(false)
  const [askLogout, setAskLogout] = useState(false)
  const [showAccount, setShowAccount] = useState(false)
  const [paying, setPaying] = useState(null) // debt receiving a partial payment ("hulog")
  const [amt, setAmt] = useState('')
  const [pnote, setPnote] = useState('')
  const [payErr, setPayErr] = useState('')
  const [payStamp, setPayStamp] = useState('')
  const [undo, setUndo] = useState(null) // payment waiting for a second tap
  const [reporting, setReporting] = useState(null) // debt the borrower is reporting a payment for
  const [rejecting, setRejecting] = useState(null) // claim the lender is declining

  async function load() {
    const m = await supabase.from('group_members').select('members(id, name)').eq('group_id', group.id)
    const d = await supabase.from('debts').select('*, payments(id, amount, note, created_at, method, reference, paid_on), payment_claims(id, amount, method, reference, paid_on, note, status, reject_reason, created_at)').eq('group_id', group.id).order('created_at', { ascending: false })
    const p = await supabase.from('members').select('id, name')
    const q = await supabase.from('group_requests').select('user_id', { count: 'exact', head: true }).eq('group_id', group.id)
    setError(m.error?.message || d.error?.message || '')
    setPeople(p.data ?? [])
    setRequests(q.count ?? 0)
    setMembers((m.data ?? []).map(r => r.members).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name)))
    setDebts(d.data ?? [])
  }

  // reload when you come back to the tab, so new requests show up
  useEffect(() => {
    // first load: wait for the data (and let the loading animation play a moment)
    Promise.all([load(), new Promise(r => setTimeout(r, 900))]).then(() => setLoaded(true))
    window.addEventListener('focus', load)
    return () => window.removeEventListener('focus', load)
  }, [])

  async function addDebt(e) {
    e.preventDefault()
    const formEl = e.target
    const form = new FormData(formEl)
    const { error } = await supabase.from('debts').insert({
      group_id: group.id,
      lender_id: user.id,
      borrower_id: form.get('borrower'),
      amount: Number(form.get('amount')),
      note: form.get('note'),
    })
    if (error) return setError(error.message)
    formEl.reset()
    load()
  }

  async function setStatus(id, status) {
    const { error } = await supabase.from('debts').update({ status }).eq('id', id)
    if (error) return setError(error.message)
    load()
  }

  function closeConfirm() {
    if (!busy && !stamped) setConfirming(null)
  }

  async function confirmPaid() {
    setBusy(true)
    const { error } = await supabase.rpc('record_payment', { did: confirming.id, amt: leftOf(confirming) })
    setBusy(false)
    if (error) {
      setError(error.message)
      return setConfirming(null)
    }
    setStamped(true)
    load()
    setTimeout(() => { setConfirming(null); setStamped(false) }, 1300)
  }

  function openPay(debt) {
    setPaying(debt)
    setAmt('')
    setPnote('')
    setPayErr('')
  }

  function closePay() {
    if (!busy && !payStamp) setPaying(null)
  }

  async function submitPay(e) {
    e.preventDefault()
    const value = money(amt)
    const left = leftOf(paying)
    if (!(value > 0)) return setPayErr('Maglagay ng halagang higit sa zero.')
    if (value > left) return setPayErr(`Sobra ito. ${peso(left)} na lang ang natitira.`)
    setBusy(true)
    setPayErr('')
    const { data, error } = await supabase.rpc('record_payment', { did: paying.id, amt: value, pnote: pnote.trim() || null })
    setBusy(false)
    if (error) return setPayErr(error.message)
    setPayStamp(data.status === 'paid' ? 'BAYAD' : `+${peso(value)}`)
    load()
    setTimeout(() => { setPaying(null); setPayStamp('') }, 1500)
  }

  async function answerClaim(id) {
    const { error } = await supabase.rpc('answer_claim', { cid: id, accept: true })
    if (error) return setError(/more than/i.test(error.message)
      ? 'Sobra na ang report na ito sa natitirang utang. Baka naitala mo na ang bayad. Puwede mo itong tanggihan.'
      : error.message)
    load()
  }

  async function cancelClaim(id) {
    const { error } = await supabase.rpc('cancel_claim', { cid: id })
    if (error) return setError(error.message)
    load()
  }

  async function undoPayment(id) {
    setUndo(null)
    const { error } = await supabase.rpc('undo_payment', { pid: id })
    if (error) return setError(error.message)
    load()
  }

  const nameOf = id => (people.find(m => m.id === id) ?? members.find(m => m.id === id))?.name ?? '...'
  const mine = debts.filter(d => d.borrower_id === user.id)
  const theirs = debts.filter(d => d.lender_id === user.id)
  const toConfirm = mine.filter(d => d.status === 'pending')
  const claimsToAnswer = theirs.flatMap(d => (d.payment_claims ?? []).filter(c => c.status === 'pending').map(c => ({ ...c, debt: d })))
  const iOwe = mine.filter(d => d.status === 'confirmed')
  const owedToMe = theirs.filter(d => ['pending', 'confirmed'].includes(d.status))
  const history = debts.filter(d => ['paid', 'rejected'].includes(d.status))
  const sumLeft = list => money(list
    .filter(d => d.status === 'confirmed')
    .reduce((sum, d) => sum + leftOf(d), 0))

  const labels = {
    pending: '⏳ Hinihintay ang confirm',
    confirmed: 'Hindi pa bayad',
    rejected: '❌ Tinanggihan',
    paid: '✅ Bayad na',
  }

  const lists = { collect: owedToMe, pay: iOwe, history }
  const list = lists[tab]

  if (!loaded) return <Loader text="Binabasa ang listahan" />

  return (
    <main className="db">
      <style>{css}</style>
      <Desk />
      <div className="pad">
        <header>
          <h1>Ayaw Bayad</h1>
          <div className="hbtns">
            <button onClick={() => setShowAccount(true)}>Account</button>
            <button onClick={() => setAskLogout(true)}>Log out</button>
          </div>
        </header>
        <div className="hello">
          <img className="me" src={dogLook} alt="" aria-hidden="true" />
          <div>
            <p className="hi">Kumusta, <b>{nameOf(user.id)}</b>!</p>
            <small>Listahan ng {group.name}</small>
          </div>
        </div>
        <div className="gbar">
          <b>{group.name}</b>
          <button onClick={() => navigator.clipboard?.writeText(group.invite_code)}>Code: {group.invite_code} (kopyahin)</button>
          <button onClick={() => setShowMembers(true)}>
            Mga miyembro ({members.length})
            {requests > 0 && <span className="badge" aria-label={`${requests} ang gustong sumali`}>{requests}</span>}
          </button>
          <button onClick={onSwitch}>Palitan ang barkada</button>
        </div>

        <div className="stats">
          <div className="stat get">
            <img className="stat-coin" src={coin} alt="" aria-hidden="true" />
            <span className="lbl">Sisingilin mo</span>
            <b><CountUp value={sumLeft(theirs)} /></b>
            <small>{owedToMe.length} ang may utang sa’yo</small>
          </div>
          <div className="stat owe">
            <span className="lbl">Utang mo</span>
            <b><CountUp value={sumLeft(mine)} /></b>
            <small>{iOwe.length} ang inutangan mo</small>
          </div>
        </div>

        <div className="cols">
        <section>
        {claimsToAnswer.map(c => (
          <div className="note" key={c.id}>
            Sabi ni <b>{nameOf(c.debt.borrower_id)}</b>, nagbayad siya ng <b>{peso(c.amount)}</b> via <b>{METHODS[c.method]}</b>
            {c.reference ? <> (Ref: <b>{c.reference}</b>)</> : null} noong {fmtDay(c.paid_on)}
            {c.note ? <> — “{c.note}”</> : null}. Natanggap mo na ba?
            <div>
              <button onClick={() => answerClaim(c.id)}>Oo, natanggap ko</button>
              <button onClick={() => setRejecting(c)}>Hindi pa</button>
            </div>
          </div>
        ))}

        {toConfirm.map(d => (
          <div className="note" key={d.id}>
            Sabi ni <b>{nameOf(d.lender_id)}</b>, inabutan ka niya ng <b>{peso(d.amount)}</b>
            {d.note && <> para sa {d.note}</>}. Hawak mo na ba?
            <div>
              <button onClick={() => setStatus(d.id, 'confirmed')}>Oo, natanggap ko</button>
              <button onClick={() => setStatus(d.id, 'rejected')}>Hindi totoo</button>
            </div>
          </div>
        ))}

        <nav className="tabs">
          {[['collect', 'Sisingilin'], ['pay', 'Babayaran'], ['history', 'History']].map(([key, label]) => (
            <button key={key} aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>
          ))}
        </nav>


        {tab === 'collect' && (
          <form className="addform" onSubmit={addDebt}>
            <select name="borrower" aria-label="Sino ang umutang" required defaultValue="">
              <option value="" disabled>Sino ang umutang?</option>
              {members.filter(m => m.id !== user.id).map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <input name="amount" aria-label="Halaga" type="number" min="0.01" step="0.01" placeholder="Magkano?" required />
            <input name="note" aria-label="Para saan" placeholder="Para saan?" />
            <button>Ilista</button>
          </form>
        )}

        </section>
        <section>
        {error && <p className="err" role="alert">{error}</p>}
        {list.length === 0 && (
          <div className="empty">
            <img src={dogLook} alt="" aria-hidden="true" />
            <p>{{ collect: 'Wala kang sinisingil ngayon.', pay: 'Wala kang utang. Ang galing mo!', history: 'Wala pang history.' }[tab]}</p>
          </div>
        )}

        <ul>
          {list.map(d => {
            const iLent = d.lender_id === user.id
            const active = d.status === 'confirmed'
            const other = nameOf(iLent ? d.borrower_id : d.lender_id)
            const [avBg, avFg] = toneOf(other)
            const paid = paidOf(d)
            const pct = Math.min(100, (paid / Number(d.amount)) * 100)
            const latest = [...(d.payment_claims ?? [])].sort((x, y) => new Date(y.created_at) - new Date(x.created_at))[0]
            const payments = [...(d.payments ?? [])].sort((x, y) => new Date(x.created_at) - new Date(y.created_at))
            return (
              <li key={d.id}>
                <div className="rowL">
                <span className="av" aria-hidden="true" style={{ background: avBg, color: avFg }}>{initials(other)}</span>
                <div className="rowT">
                  <b>{other}</b>
                  {tab === 'history' && (iLent ? ' (umutang sa’yo)' : ' (inutangan mo)')}
                  <small>{d.note || 'Walang note'}, {new Date(d.created_at).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}</small>
                  {d.status === 'pending' && <small>Hinihintay ang confirm niya</small>}
                  {active && paid > 0 && (
                    <>
                      <div className="prog" role="progressbar" aria-label="Nabayaran na" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
                        <i style={{ width: `${pct}%` }} />
                      </div>
                      <small>Nabayaran na: {peso(paid)}</small>
                    </>
                  )}
                  {latest?.status === 'pending' && (
                    <small className="claim wait">
                      {iLent ? 'May report ng bayad' : `Naghihintay ng confirm ni ${other}`}: {peso(latest.amount)} via {METHODS[latest.method]}
                      {!iLent && <button onClick={() => cancelClaim(latest.id)}>Bawiin</button>}
                    </small>
                  )}
                  {!iLent && active && latest?.status === 'rejected' && (
                    <small className="claim no">
                      Hindi pa na-confirm ni {other} ang huling report mo{latest.reject_reason ? `: “${latest.reject_reason}”` : ''}.
                    </small>
                  )}
                  {payments.length > 0 && (
                    <details className="pay-hist">
                      <summary>Mga bayad ({payments.length})</summary>
                      <ul>
                        {payments.map(p => (
                          <li key={p.id}>
                            <span>{p.paid_on ? fmtDay(p.paid_on) : new Date(p.created_at).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}</span>
                            <b>{peso(p.amount)}</b>
                            {(p.method || p.reference || p.note) && (
                              <span className="pn">{[p.method && METHODS[p.method], p.reference && `Ref: ${p.reference}`, p.note].filter(Boolean).join(' • ')}</span>
                            )}
                            {iLent && active && (
                              <button onClick={() => (undo === p.id ? undoPayment(p.id) : setUndo(p.id))}>
                                {undo === p.id ? 'Sure?' : 'I-undo'}
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </div>
                </div>
                <div className="right">
                  {peso(active ? leftOf(d) : d.amount)}
                  {active && paid > 0 && <small>mula sa {peso(d.amount)}</small>}
                  {d.status === 'paid' && <span className="stamp">BAYAD</span>}
                  {d.status === 'rejected' && <small>Tinanggihan</small>}
                  {!iLent && active && latest?.status !== 'pending' && (
                    <div>
                      <button onClick={() => setReporting(d)}>Nabayaran ko na</button>
                    </div>
                  )}
                  {iLent && active && (
                    <div>
                      <button onClick={() => openPay(d)}>Hulog</button>
                      <button onClick={() => setConfirming(d)}>Bayad na</button>
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
        </section>
        </div>
      </div>

      {reporting && (
        <ReportPayment debt={reporting} left={leftOf(reporting)} lenderName={nameOf(reporting.lender_id)}
          onClose={() => setReporting(null)} onDone={load} />
      )}
      {rejecting && (
        <RejectClaim claim={rejecting} borrowerName={nameOf(rejecting.debt.borrower_id)}
          onClose={() => setRejecting(null)} onDone={load} />
      )}

      {showAccount && <Account user={user} currentName={nameOf(user.id)} onClose={() => setShowAccount(false)} onChanged={load} />}
      {askLogout && <LogoutConfirm onClose={() => setAskLogout(false)} />}

      {showMembers && <Members user={user} group={group} onClose={() => setShowMembers(false)} onChanged={load} onLeft={onLeft} />}

      {confirming && (
        <div className="confirm-overlay" onClick={closeConfirm} onKeyDown={e => e.key === 'Escape' && closeConfirm()}>
          <div className="confirm-wrap" role="dialog" aria-modal="true" aria-labelledby="confirm-title" onClick={e => e.stopPropagation()}>
            <img className="confirm-dog" src={stamped ? dogLook : dogSus} alt="" aria-hidden="true" />
            <div className={`confirm-card${stamped ? ' done' : ''}`}>
              <h2 id="confirm-title">Sigurado ka?</h2>
              <p>
                Bayad na ba talaga si <b>{nameOf(confirming.borrower_id)}</b> ng{' '}
                <b>{peso(leftOf(confirming))}</b>
                {paidOf(confirming) > 0 ? <> na natitira (mula sa {peso(confirming.amount)})</> : null}
                {confirming.note ? <> para sa {confirming.note}</> : null}?
              </p>
              <p><small>Hindi mo na ito mababawi kapag na-mark mo nang bayad.</small></p>
              <div className="confirm-actions">
                <button autoFocus onClick={closeConfirm} disabled={busy || stamped}>Hindi pa</button>
                <button className="yes" onClick={confirmPaid} disabled={busy || stamped}>
                  {busy ? 'Sandali...' : 'Oo, bayad na!'}
                </button>
              </div>
              {stamped && <span className="confirm-stamp" aria-hidden="true">BAYAD</span>}
            </div>
          </div>
          {stamped && <span className="sr-only" role="status">Na-mark na bilang bayad.</span>}
        </div>
      )}

      {paying && (
        <div className="confirm-overlay" onClick={closePay} onKeyDown={e => e.key === 'Escape' && closePay()}>
          <div className="confirm-wrap" role="dialog" aria-modal="true" aria-labelledby="pay-title" onClick={e => e.stopPropagation()}>
            <img className="confirm-dog" src={dogLook} alt="" aria-hidden="true" />
            <img className={`pay-coin${payStamp ? ' drop' : ''}`} src={coin} alt="" aria-hidden="true" />
            <form className={`confirm-card pay-form${payStamp ? ' done' : ''}`} onSubmit={submitPay}>
              <h2 id="pay-title">Magkano ang natanggap mo?</h2>
              <p>
                Si <b>{nameOf(paying.borrower_id)}</b> ay may natitirang <b>{peso(leftOf(paying))}</b>
                {paidOf(paying) > 0 ? <> (mula sa {peso(paying.amount)})</> : null}.
              </p>
              <input type="number" inputMode="decimal" min="0.01" step="0.01" max={leftOf(paying)} placeholder="₱ halaga" aria-label="Halagang natanggap"
                value={amt} onChange={e => setAmt(e.target.value)} autoFocus required />
              <input placeholder="Note (opsyonal)" aria-label="Note" maxLength={100} value={pnote} onChange={e => setPnote(e.target.value)} />
              <div className="pay-quick">
                <button type="button" onClick={() => setAmt(String(money(leftOf(paying) / 2)))}>Kalahati</button>
                <button type="button" onClick={() => setAmt(String(leftOf(paying)))}>Buo</button>
              </div>
              {payErr && <p className="err" role="alert">{payErr}</p>}
              <div className="confirm-actions">
                <button type="button" onClick={closePay} disabled={busy || Boolean(payStamp)}>Hindi pa</button>
                <button className="yes" disabled={busy || Boolean(payStamp)}>{busy ? 'Sandali...' : 'Ilista ang bayad'}</button>
              </div>
              {payStamp && (
                <span className="confirm-stamp" aria-hidden="true" style={payStamp === 'BAYAD' ? undefined : { fontSize: '1.7rem' }}>{payStamp}</span>
              )}
            </form>
          </div>
          {payStamp && <span className="sr-only" role="status">Nailista na ang bayad.</span>}
        </div>
      )}
    </main>
  )
}