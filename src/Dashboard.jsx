import { useEffect, useState } from 'react'
import { supabase } from './supabase'

const css = `
@import url('https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Rubik+Mono+One&display=swap');
body { margin:0; background:#14214f; }
#root { width:100% !important; max-width:none !important; margin:0 !important; border:0 !important; text-align:left; }
.db * { box-sizing:border-box; }
.db { min-height:100vh; padding:24px 12px; font-family:Kalam,cursive; color:#173a8c; }
.pad { max-width:600px; margin:0 auto; padding:20px 18px 40px 54px; box-shadow:0 18px 40px #0007;
  background:linear-gradient(90deg,transparent 40px,#e2586b 40px 42px,transparent 42px),
  repeating-linear-gradient(#fdfcf5 0 31px,#a9c4e8 31px 32px); }
.db header { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.db h1 { font:1.4rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; margin:0; }
.db button { font:700 1rem Kalam,cursive; cursor:pointer; color:#173a8c; background:#fdfcf5; border:2px solid #173a8c;
  border-radius:255px 12px 225px 12px/12px 225px 12px 255px; padding:4px 14px; }
.db button:hover { background:#fff1a8; }
.db button[aria-pressed=true] { background:#173a8c; color:#fff; }
.db :focus-visible { outline:3px solid #c92a3e; outline-offset:2px; }
.tabs { display:flex; flex-wrap:wrap; gap:8px; margin:20px 0 8px; }
.sum { font-size:1.1rem; margin:8px 0; }
.sum b { display:block; font-size:2.6rem; line-height:1.2; }
.db form { display:flex; flex-wrap:wrap; gap:8px; margin:16px 0; }
.db input, .db select { flex:1 1 130px; min-width:0; border:0; border-bottom:2px dashed #173a8c; background:transparent; font:inherit; color:inherit; padding:4px; }
.note { background:#ffe866; color:#2b2400; padding:14px; margin:14px 0; transform:rotate(-1.2deg); box-shadow:3px 6px 10px #0003; animation:drop .4s both; }
.note:nth-of-type(even) { transform:rotate(1deg); }
.note button { margin:8px 8px 0 0; }
.db ul { list-style:none; margin:0; padding:0; }
.db li { display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 0; border-bottom:2px solid #173a8c33; }
.db li small { display:block; font-size:.85rem; }
.right { text-align:right; font-weight:700; font-size:1.2rem; }
.stamp { display:inline-block; margin-left:8px; padding:0 8px; border:3px double #c92a3e; color:#c92a3e; font:.8rem 'Rubik Mono One',Impact,sans-serif; transform:rotate(-12deg); animation:stamp .35s both; }
.err { color:#c92a3e; font-weight:700; }
@keyframes drop { from { opacity:0; translate:0 -20px; } }
@keyframes stamp { from { opacity:0; scale:2.5; } }
#root { min-height:100dvh; }
.db { min-height:100dvh; display:flex; padding:0; }
.pad { flex:1; max-width:none; padding:20px 14px 40px 52px; box-shadow:none; }
.db input, .db select, .db button { min-height:42px; }
@media (min-width:860px) {
  .pad { padding:32px 48px 48px 72px; }
  .cols { display:grid; grid-template-columns:minmax(300px,2fr) 3fr; gap:56px; align-items:start; }
  .db h1 { font-size:2.2rem; }
}
@media (prefers-reduced-motion:reduce) { .db * { animation:none !important; } }
`

const peso = n => '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })

export default function Dashboard({ user }) {
  const [members, setMembers] = useState([])
  const [debts, setDebts] = useState([])
  const [error, setError] = useState('')
  const [tab, setTab] = useState('collect')
  const [sure, setSure] = useState(null) // debt waiting for a second tap

  async function load() {
    const m = await supabase.from('members').select('*').order('name')
    const d = await supabase.from('debts').select('*').order('created_at', { ascending: false })
    setError(m.error?.message || d.error?.message || '')
    setMembers(m.data ?? [])
    setDebts(d.data ?? [])
  }

  // reload when you come back to the tab, so new requests show up
  useEffect(() => {
    load()
    window.addEventListener('focus', load)
    return () => window.removeEventListener('focus', load)
  }, [])

  async function addDebt(e) {
    e.preventDefault()
    const formEl = e.target
    const form = new FormData(formEl)
    const { error } = await supabase.from('debts').insert({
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

  const nameOf = id => members.find(m => m.id === id)?.name ?? '...'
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

  return (
    <main className="db">
      <style>{css}</style>
      <div className="pad">
        <header>
          <h1>Ayaw Bayad</h1>
          <button onClick={() => supabase.auth.signOut()}>Log out</button>
        </header>
        <p>Listahan ni {nameOf(user.id)}</p>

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
          <form onSubmit={addDebt}>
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
                      <button onClick={() => sure === d.id ? setStatus(d.id, 'paid') : setSure(d.id)}>
                        {sure === d.id ? 'Sure? Tap ulit' : 'Bayad na'}
                      </button>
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
    </main>
  )
}