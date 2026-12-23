import { useState } from 'react'
import { supabase } from './supabase'
import { css } from './theme'

export default function Groups({ user, groups, onPick, onEnter }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const display = user.user_metadata?.name || user.email.split('@')[0]

  async function run(e, call) {
    e.preventDefault()
    const form = new FormData(e.target)
    setBusy(true)
    setError('')
    const { data, error } = await call(form)
    setBusy(false)
    if (error) {
      return setError(/invalid invite/i.test(error.message)
        ? 'Walang barkadang may ganyang code.'
        : error.message)
    }
    onEnter(data)
  }

  return (
    <main className="db">
      <style>{css}</style>
      <div className="pad">
        <div className="narrow">
          <header>
            <h1>Ayaw Bayad</h1>
            <button onClick={() => supabase.auth.signOut()}>Log out</button>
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

          <h2>Gumawa ng bagong barkada</h2>
          <form onSubmit={e => run(e, f => supabase.rpc('create_group', { gname: f.get('name') }))}>
            <input name="name" aria-label="Pangalan ng barkada" placeholder="Pangalan ng barkada" maxLength={40} required />
            <button disabled={busy}>Gumawa</button>
          </form>

          <h2>Sumali gamit ang code</h2>
          <form onSubmit={e => run(e, f => supabase.rpc('join_group', { code: f.get('code') }))}>
            <input name="code" aria-label="Invite code" placeholder="Invite code (hal. A1B2C-3D4E5)" required />
            <button disabled={busy}>Sumali</button>
          </form>

          {error && <p className="err" role="alert">{error}</p>}
        </div>
      </div>
    </main>
  )
}
