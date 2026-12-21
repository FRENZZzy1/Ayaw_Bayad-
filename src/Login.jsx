import { useState } from 'react'
import { supabase } from './supabase'

const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;800&display=swap');
body { margin:0; }
.ab { min-height:100vh; display:grid; place-items:center; padding:20px; box-sizing:border-box; color:#fff;
  font-family:Sora,system-ui,sans-serif; background:radial-gradient(circle at 15% 15%,#6d4aff,transparent 45%),
  radial-gradient(circle at 85% 85%,#ff4f8b,transparent 45%),#17123a; }
.ab * { box-sizing:border-box; }
.ab form { width:100%; max-width:380px; padding:36px 28px; text-align:center; border-radius:28px;
  background:#ffffff14; border:1px solid #ffffff30; backdrop-filter:blur(18px); box-shadow:0 24px 60px #0006; }
.ab .face { width:96px; height:96px; margin:0 auto 16px; display:grid; place-items:center; font-size:3.2rem;
  border-radius:50%; background:#ffffff1f; }
.ab h1 { margin:0 0 12px; font-size:2rem; font-weight:800; letter-spacing:-.03em; }
.ab label { display:block; text-align:left; font-size:.85rem; font-weight:600; margin-top:14px; }
.ab input { width:100%; margin-top:6px; padding:14px 16px; border-radius:14px; border:1px solid #ffffff30;
  background:#0000003d; color:#fff; font:inherit; font-size:1rem; }
.ab button { width:70%; margin-top:24px; padding:14px; border:0; border-radius:14px; cursor:pointer;
  font:800 1rem Sora,system-ui,sans-serif; color:#17123a; background:#ffd84d; transition:transform .25s; }
.ab :focus-visible { outline:3px solid #ffd84d; outline-offset:2px; }
.ab .msg { min-height:3em; margin:16px 0 0; font-size:.85rem; }
@media (prefers-reduced-motion:reduce) { .ab button { transition:none; } }
#root { width:100% !important; max-width:none !important; margin:0 !important; border:0 !important; }
.ab { position:relative; overflow:hidden; width:100%; }
.ab h1 { color:#fff; text-shadow:0 0 24px #b9a6ff; }
.ab::before, .ab::after { content:''; position:absolute; width:45vmax; height:45vmax; border-radius:50%; filter:blur(80px); opacity:.55; animation:drift 10s ease-in-out infinite alternate; }
.ab::before { background:#6d4aff; top:-15vmax; left:-10vmax; }
.ab::after { background:#ff4f8b; bottom:-15vmax; right:-10vmax; animation-delay:-5s; }
.ab form { position:relative; z-index:2; animation:enter .8s cubic-bezier(.2,1.4,.4,1) both; }
.ab.bad form { animation:shake .4s; }
.ab .face { animation:bob 3s ease-in-out infinite; box-shadow:0 0 32px #b9a6ff80; }
.ab .coin { position:absolute; bottom:-60px; font-size:2rem; pointer-events:none; animation:rise linear infinite; }
.ab button:not(:disabled) { background:linear-gradient(110deg,#ffd84d 40%,#fff6c9 50%,#ffd84d 60%) 0 0/250% 100%; animation:shine 2.5s linear infinite; }
.ab input { transition:border-color .2s, box-shadow .2s; }
.ab input:focus { border-color:#ffd84d; box-shadow:0 0 18px #ffd84d80; }
@keyframes drift { to { transform:translate(20vw,15vh) scale(1.3); } }
@keyframes enter { from { opacity:0; transform:translateY(60px) scale(.9); } }
@keyframes shake { 25% { transform:translateX(-12px); } 75% { transform:translateX(12px); } }
@keyframes bob { 50% { transform:translateY(-8px) rotate(6deg); } }
@keyframes rise { to { transform:translateY(-115vh) rotate(360deg); } }
@keyframes shine { to { background-position:-250% 0; } }
@media (prefers-reduced-motion:reduce) { .ab *, .ab::before, .ab::after { animation:none !important; } .ab .coin { display:none; } }
`

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [focus, setFocus] = useState('')
  const [shift, setShift] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const ready = email && password

  // The button dodges the mouse while the form is incomplete
  function dodge(e) {
    if (!ready && e.pointerType === 'mouse') setShift(s => (s > 0 ? -90 : 90))
  }

  async function login(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    setLoading(false)
  }

  const face = error ? '🤨' : focus === 'password' ? '🙈' : focus === 'email' ? '👀' : ready ? '🤑' : '😏'
  const message = error
    ? `Hindi ka makapasok: ${error}`
    : ready ? 'Sige na nga, pasok na.' : 'Kumpletuhin mo muna. Bawal tumakas!'

  return (
    <main className={error ? 'ab bad' : 'ab'}>
      <style>{css}</style>
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} className="coin" aria-hidden="true"
          style={{ left: `${(i * 37) % 100}%`, animationDuration: `${7 + (i % 5) * 2}s`, animationDelay: `-${i}s` }}>
          {i % 3 ? '🪙' : '💸'}
        </span>
      ))}
      <form onSubmit={login}>
        <h1>Ayaw Bayad?</h1>
        <div className="face" aria-hidden="true">{face}</div>

        <label>
          Email
          <input type="email" required value={email}
            onChange={e => { setEmail(e.target.value); setShift(0) }}
            onFocus={() => setFocus('email')} onBlur={() => setFocus('')} />
        </label>

        <label>
          Password
          <input type="password" required value={password}
            onChange={e => { setPassword(e.target.value); setShift(0) }}
            onFocus={() => setFocus('password')} onBlur={() => setFocus('')} />
        </label>

        <button disabled={loading} onPointerEnter={dodge}
          style={{ transform: `translateX(${ready ? 0 : shift}px)` }}>
          {loading ? 'Sinisingil...' : 'Pasok'}
        </button>

        <p className="msg" role="status">{message}</p>
      </form>
    </main>
  )
}