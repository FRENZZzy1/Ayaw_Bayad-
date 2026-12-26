import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import dogSus from './assets/dog-sus.webp'
import dogSad from './assets/dog-sad.webp'
import dogLook from './assets/dog-look.webp'

export default function Members({ user, group, onClose, onChanged, onLeft }) {
  const [info, setInfo] = useState(null)
  const [ready, setReady] = useState(false) // first load finished (and the animation had a moment to play)
  const [people, setPeople] = useState([])
  const [requests, setRequests] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [kick, setKick] = useState(null) // member waiting for "paalisin?" confirmation
  const [leaving, setLeaving] = useState(false) // "umalis ka na ba?" confirmation

  async function load() {
    const g = await supabase.from('groups').select('id, owner_id, require_approval').eq('id', group.id).single()
    const m = await supabase.from('group_members').select('user_id, joined_at, members(name)').eq('group_id', group.id).order('joined_at')
    const r = await supabase.from('group_requests').select('user_id, created_at, members(name)').eq('group_id', group.id).order('created_at')
    setError(g.error?.message || m.error?.message || r.error?.message || '')
    setInfo(g.data ?? null)
    setPeople((m.data ?? []).map(x => ({ id: x.user_id, name: x.members?.name ?? '...' })))
    setRequests((r.data ?? []).map(x => ({ id: x.user_id, name: x.members?.name ?? '...' })))
  }

  useEffect(() => {
    Promise.all([load(), new Promise(r => setTimeout(r, 800))]).then(() => setReady(true))
  }, [])

  async function act(call, unsettledMsg = 'May hindi pa bayad na utang ang miyembrong ito, kaya hindi siya mapapaalis.') {
    setBusy(true)
    setError('')
    const { error } = await call()
    setBusy(false)
    if (error) {
      setError(/unsettled/i.test(error.message) ? unsettledMsg : error.message)
      return false
    }
    await load()
    onChanged()
    return true
  }

  async function confirmLeave() {
    setLeaving(false)
    const ok = await act(
      () => supabase.rpc('leave_group', { gid: group.id }),
      'May hindi pa bayad na utang ka sa barkadang ito, kaya hindi ka pa makakaalis. I-settle muna ito.'
    )
    if (ok) onLeft()
  }

  async function confirmKick() {
    const target = kick
    setKick(null)
    await act(() => supabase.rpc('kick_member', { gid: group.id, uid: target.id }))
  }

  const isOwner = info?.owner_id === user.id

  return (
    <div className="confirm-overlay" onClick={onClose} onKeyDown={e => e.key === 'Escape' && !kick && !leaving && onClose()}>
      <div className="mem-card" role="dialog" aria-modal="true" aria-labelledby="mem-title" onClick={e => e.stopPropagation()}>
        <div className="mem-head">
          <h2 id="mem-title">Mga miyembro{ready ? ` (${people.length})` : ''}</h2>
          <button autoFocus onClick={onClose}>Isara</button>
        </div>
        <p className="mem-sub">{group.name}</p>

        {!ready && (
          <div className="ml" role="status" aria-live="polite">
            <div className="ml-heads" aria-hidden="true">
              {[dogLook, dogSus, dogSad].map((src, i) => (
                <img key={i} className="ml-head" src={src} alt="" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
            {[0, 1, 2].map(i => (
              <div key={i} className="ml-row" aria-hidden="true" style={{ animationDelay: `${i * 0.15}s` }}>
                <span className="ml-dot" />
                <span className="ml-bar" style={{ width: `${62 - i * 12}%` }} />
                <span className="ml-chip" />
              </div>
            ))}
            <p className="ml-text">
              Hinahanap ang mga kabarkada
              <span className="ml-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>
            </p>
          </div>
        )}
        {error && <p className="err" role="alert">{error}</p>}

        {ready && info && (
          <>
            <ul className="mem-list">
              {people.map(p => (
                <li key={p.id} className="mem-row">
                  <span className="nm">{p.name}</span>
                  {p.id === info.owner_id && <span className="chip">Gumawa</span>}
                  {p.id === user.id && <span className="chip">Ikaw</span>}
                  {isOwner && p.id !== user.id && (
                    <button disabled={busy} onClick={() => setKick(p)}>Paalisin</button>
                  )}
                </li>
              ))}
            </ul>

            {isOwner && requests.length > 0 && (
              <>
                <h3>Gustong sumali ({requests.length})</h3>
                <ul className="mem-list">
                  {requests.map(r => (
                    <li key={r.id} className="mem-row">
                      <span className="nm">{r.name}</span>
                      <button className="ok" disabled={busy}
                        onClick={() => act(() => supabase.rpc('answer_request', { gid: group.id, uid: r.id, accept: true }))}>Tanggapin</button>
                      <button disabled={busy}
                        onClick={() => act(() => supabase.rpc('answer_request', { gid: group.id, uid: r.id, accept: false }))}>Tanggihan</button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h3>Pagsali sa barkada</h3>
            {isOwner ? (
              <label className="switch">
                <input type="checkbox" checked={info.require_approval} disabled={busy}
                  onChange={e => act(() => supabase.rpc('set_require_approval', { gid: group.id, val: e.target.checked }))} />
                <span>Kailangan ng approval ko bago makasali</span>
              </label>
            ) : null}
            <small className="mem-note">
              {info.require_approval
                ? 'May approval: hihintayin muna ang pagtanggap ng gumawa bago makapasok ang sasali gamit ang code.'
                : 'Bukas: kahit sinong may code ay makakasali agad.'}
            </small>

            <div className="mem-leave">
              <button disabled={busy} onClick={() => setLeaving(true)}>Umalis sa barkada</button>
            </div>
          </>
        )}
      </div>

      {leaving && (
        <div className="confirm-overlay" onClick={e => { e.stopPropagation(); setLeaving(false) }}>
          <div className="confirm-wrap" role="alertdialog" aria-modal="true" aria-labelledby="leave-title" onClick={e => e.stopPropagation()}>
            <img className="confirm-dog" src={dogSad} alt="" aria-hidden="true" />
            <div className="confirm-card">
              <h2 id="leave-title">Aalis ka na?</h2>
              <p>Aalis ka sa <b>{group.name}</b>. Makakabalik ka lang gamit ang code{info?.require_approval ? ' at approval ng gumawa' : ''}.</p>
              {isOwner && (
                <p><small>
                  {people.length > 1
                    ? 'Ikaw ang gumawa, kaya ililipat sa pinakamatagal nang miyembro ang pagiging gumawa.'
                    : 'Ikaw na lang ang natitira, kaya mabubura ang barkada at lahat ng record nito.'}
                </small></p>
              )}
              <div className="confirm-actions">
                <button autoFocus onClick={() => setLeaving(false)}>Hindi pa</button>
                <button className="yes" onClick={confirmLeave}>Oo, aalis ako</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {kick && (
        <div className="confirm-overlay" onClick={e => { e.stopPropagation(); setKick(null) }}>
          <div className="confirm-wrap" role="alertdialog" aria-modal="true" aria-labelledby="kick-title" onClick={e => e.stopPropagation()}>
            <img className="confirm-dog" src={dogSus} alt="" aria-hidden="true" />
            <div className="confirm-card">
              <h2 id="kick-title">Sigurado ka?</h2>
              <p>Paaalisin mo si <b>{kick.name}</b> sa barkada. Makakasali lang siya ulit gamit ang code{info?.require_approval ? ' at approval mo' : ''}.</p>
              <div className="confirm-actions">
                <button autoFocus onClick={() => setKick(null)}>Hindi pa</button>
                <button className="yes" onClick={confirmKick}>Oo, paalisin</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}