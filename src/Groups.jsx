import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { css } from './theme'
import LogoutConfirm from './LogoutConfirm'
import Account from './Account'

export default function Groups({ user, groups, onPick, onEnter }) {
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [askLogout, setAskLogout] = useState(false)
  const [showAccount, setShowAccount] = useState(false)
  const [pending, setPending] = useState([]) // barkadas you asked to join, waiting for approval
  const display = user.user_metadata?.name || user.email.split('@')[0]

  async function loadPending() {
    const { data } = await supabase.from('group_requests').select('group_id, group_name').eq('user_id', user.id)
    setPending(data ?? [])
  }

  // runs again when the barkada list refreshes (e.g. you were just approved)
  useEffect(() => { loadPending() }, [groups])

  async function run(e, call, after) {
    e.preventDefault()
    const formEl = e.target
    const form = new FormData(formEl)
    setBusy(true)
    setError('')
    setNotice('')
    const { data, error } = await call(form)
    setBusy(false)
    if (error) {
      return setError(/invalid invite/i.test(error.message)
        ? 'Walang barkadang may ganyang code.'
        : error.message)
    }
    after(data, formEl)
  }

  function joined(res, formEl) {
    if (res.status === 'joined') return onEnter(res.group_id)
    formEl.reset()
    setNotice(`Naipadala na ang request mo sa "${res.group_name}". Hintayin ang approval ng gumawa.`)
    loadPending()
  }

  return (
    <main className="db">
      <style>{css}</style>
      <div className="pad">
        <div className="narrow">
          <header>
            <h1>Ayaw Bayad</h1>
            <div className="hbtns">
            <button onClick={() => setShowAccount(true)}>Account</button>
            <button onClick={() => setAskLogout(true)}>Log out</button>
          </div>
          </header>
          <p>Hi, {display}! Saang barkada ka?</p>

          {groups.length > 0 && (
            <>
              <h2>Mga barkada mo</h2>
              <div className="glist">
                {groups.map(g => (
                  <button key={g.id} onClick={() => onPick(g)}>
                    {g.name}
                    <small>Code: {g.invite_code}</small>
                  </button>
                ))}
              </div>
            </>
          )}

          {pending.length > 0 && (
            <>
              <h2>Naghihintay ng approval</h2>
              <ul className="glist plain">
                {pending.map(p => <li key={p.group_id}>{p.group_name}</li>)}
              </ul>
            </>
          )}

          <h2>Gumawa ng bagong barkada</h2>
          <form onSubmit={e => run(e, f => supabase.rpc('create_group', { gname: f.get('name') }), id => onEnter(id))}>
            <input name="name" aria-label="Pangalan ng barkada" placeholder="Pangalan ng barkada" maxLength={40} required />
            <button disabled={busy}>Gumawa</button>
          </form>

          <h2>Sumali gamit ang code</h2>
          <form onSubmit={e => run(e, f => supabase.rpc('join_group', { code: f.get('code') }), joined)}>
            <input name="code" aria-label="Invite code" placeholder="Invite code (hal. A1B2C-3D4E5)" required />
            <button disabled={busy}>Sumali</button>
          </form>

          {notice && <p className="okmsg" role="status">{notice}</p>}
          {error && <p className="err" role="alert">{error}</p>}
        </div>
      </div>
      {showAccount && <Account user={user} currentName={display} onClose={() => setShowAccount(false)} />}
      {askLogout && <LogoutConfirm onClose={() => setAskLogout(false)} />}
    </main>
  )
}