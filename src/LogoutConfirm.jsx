import { useState } from 'react'
import { supabase } from './supabase'
import dogSad from './assets/dog-sad.webp'

export default function LogoutConfirm({ onClose }) {
  const [busy, setBusy] = useState(false)

  async function logout() {
    setBusy(true)
    await supabase.auth.signOut() // the app switches to the login page by itself
  }

  return (
    <div className="confirm-overlay" onClick={() => !busy && onClose()} onKeyDown={e => e.key === 'Escape' && !busy && onClose()}>
      <div className="confirm-wrap" role="alertdialog" aria-modal="true" aria-labelledby="logout-title" onClick={e => e.stopPropagation()}>
        <img className="confirm-dog" src={dogSad} alt="" aria-hidden="true" />
        <div className="confirm-card">
          <h2 id="logout-title">Sure ka?</h2>
          <p>Gusto mo na bang mag-log out?</p>
          <div className="confirm-actions">
            <button autoFocus onClick={onClose} disabled={busy}>Hindi pa</button>
            <button className="yes" onClick={logout} disabled={busy}>{busy ? 'Sandali...' : 'Oo, log out'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
