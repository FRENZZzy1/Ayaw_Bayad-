import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { css } from './theme'
import Loader from './Loader'
import Members from './Members'
import dogSus from './assets/dog-sus.webp'
import dogLook from './assets/dog-look.webp'


const peso = n => '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })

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

  async function load() {
    const m = await supabase.from('group_members').select('members(id, name)').eq('group_id', group.id)
    const d = await supabase.from('debts').select('*').eq('group_id', group.id).order('created_at', { ascending: false })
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
    const { error } = await supabase.from('debts').update({ status: 'paid' }).eq('id', confirming.id)
    setBusy(false)
    if (error) {
      setError(error.message)
      return setConfirming(null)
    }
    setStamped(true)
    load()
    setTimeout(() => { setConfirming(null); setStamped(false) }, 1300)
  }

  const nameOf = id => (people.find(m => m.id === id) ?? members.find(m => m.id === id))?.name ?? '...'
  const mine = debts.filter(d => d.borrower_id === user.id)
  const theirs = debts.filter(d => d.lender_id === user.id)
  const toConfirm = mine.filter(d => d.status === 'pending')
  const iOwe = mine.filter(d => d.status === 'confirmed')
  const owedToMe = theirs.filter(d => ['pending', 'confirmed'].includes(d.status))
  const history = debts.filter(d => ['paid', 'rejected'].includes(d.status))
  const total = list => peso(list
    .filter(d => d.status === 'confirmed')
    .reduce((sum, d) => sum + Number(d.amount), 0))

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
      <div className="pad">
        <header>
          <h1>Ayaw Bayad</h1>
          <button onClick={() => supabase.auth.signOut()}>Log out</button>
        </header>
        <p>Listahan ni {nameOf(user.id)}</p>
        <div className="gbar">
          <b>{group.name}</b>
          <button onClick={() => navigator.clipboard?.writeText(group.invite_code)}>Code: {group.invite_code} (kopyahin)</button>
          <button onClick={() => setShowMembers(true)}>
            Mga miyembro ({members.length})
            {requests > 0 && <span className="badge" aria-label={`${requests} ang gustong sumali`}>{requests}</span>}
          </button>
          <button onClick={onSwitch}>Palitan ang barkada</button>
        </div>

        <div className="cols">
        <section>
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

        {tab !== 'history' && (
          <p className="sum">
            {tab === 'collect' ? 'Kabuuang sisingilin mo' : 'Kabuuang utang mo'}
            <b>{total(tab === 'collect' ? theirs : mine)}</b>
          </p>
        )}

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
        {list.length === 0 && <p>Malinis ang pahinang ito.</p>}

        <ul>
          {list.map(d => {
            const iLent = d.lender_id === user.id
            return (
              <li key={d.id}>
                <div>
                  <b>{nameOf(iLent ? d.borrower_id : d.lender_id)}</b>
                  {tab === 'history' && (iLent ? ' (umutang sa’yo)' : ' (inutangan mo)')}
                  <small>{d.note || 'Walang note'}, {new Date(d.created_at).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}</small>
                  {d.status === 'pending' && <small>Hinihintay ang confirm niya</small>}
                </div>
                <div className="right">
                  {peso(d.amount)}
                  {d.status === 'paid' && <span className="stamp">BAYAD</span>}
                  {d.status === 'rejected' && <small>Tinanggihan</small>}
                  {iLent && d.status === 'confirmed' && (
                    <div>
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

      {showMembers && <Members user={user} group={group} onClose={() => setShowMembers(false)} onChanged={load} onLeft={onLeft} />}

      {confirming && (
        <div className="confirm-overlay" onClick={closeConfirm} onKeyDown={e => e.key === 'Escape' && closeConfirm()}>
          <div className="confirm-wrap" role="dialog" aria-modal="true" aria-labelledby="confirm-title" onClick={e => e.stopPropagation()}>
            <img className="confirm-dog" src={stamped ? dogLook : dogSus} alt="" aria-hidden="true" />
            <div className={`confirm-card${stamped ? ' done' : ''}`}>
              <h2 id="confirm-title">Sigurado ka?</h2>
              <p>
                Bayad na ba talaga si <b>{nameOf(confirming.borrower_id)}</b> ng <b>{peso(confirming.amount)}</b>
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
    </main>
  )
}