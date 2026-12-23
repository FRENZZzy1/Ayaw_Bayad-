import { useState } from 'react'
import { supabase } from './supabase'
import bill from './assets/bill.webp'
import coin from './assets/coin.webp'
import dog from './assets/dog.webp'
import dogHide from './assets/dog-hide.webp'
import dogLook from './assets/dog-look.webp'

const css = `
@import url('https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Rubik+Mono+One&display=swap');
body { margin:0; background:#14214f; }
#root { width:100% !important; max-width:none !important; margin:0 !important; border:0 !important; min-height:100dvh; }
.ab { min-height:100dvh; display:grid; place-items:center; padding:20px; font-family:Kalam,cursive; color:#173a8c; }
.ab * { box-sizing:border-box; }
.book { position:relative; z-index:2; width:100%; max-width:440px; perspective:1800px; animation:drop .7s cubic-bezier(.2,1.3,.4,1) both; }
.ab.bad .book { animation:shake .4s; }
.page { position:relative; padding:46px 24px 26px 58px; min-height:480px; border-radius:4px 14px 14px 4px; box-shadow:0 20px 50px #000a;
  background:linear-gradient(90deg,transparent 42px,#e2586b 42px 44px,transparent 44px),
  repeating-linear-gradient(#fdfcf5 0 31px,#a9c4e8 31px 32px); }
.page > * { animation:appear .6s 1.7s both; }
.lid { position:absolute; inset:0; z-index:3; transform-origin:left center; transform-style:preserve-3d; pointer-events:none;
  animation:open 1.5s cubic-bezier(.65,0,.25,1) .9s forwards; }
.lid > div { position:absolute; inset:0; backface-visibility:hidden; border-radius:4px 14px 14px 4px; }
.lid .outside { border-left:14px solid #000; display:grid; place-items:center; padding:24px;
  background:radial-gradient(ellipse 40% 30% at 20% 25%,#fff3 0 40%,transparent 41%),
  radial-gradient(ellipse 35% 25% at 75% 70%,#fff3 0 40%,transparent 41%),
  radial-gradient(ellipse 25% 35% at 60% 20%,#fff2 0 40%,transparent 41%), #161616; }
.lid > div { animation:fade .6s 2.5s forwards; }
.lid .inside { transform:rotateY(180deg); background:#e9e4d0; box-shadow:inset -8px 0 18px #0003; }
.tag { width:100%; background:#fdfcf5; border:3px solid #c92a3e; outline:3px solid #fdfcf5; outline-offset:-9px; padding:30px 16px; text-align:center; transform:rotate(-1deg); }
.tag h2 { margin:0; font:1.9rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; }
.tag p { margin:6px 0 0; font-size:1.2rem; }
.face { position:absolute; top:12px; right:14px; width:84px; height:84px; overflow:hidden; background:#fdfcf5; border:3px solid #173a8c; border-radius:50%; animation:bob 3s ease-in-out infinite; }
.face img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:opacity .15s, transform .25s; }
.ab h1 { margin:0; padding-right:80px; font:1.6rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; text-align:left; }
.ab .sub { margin:4px 0 8px; text-align:left; }
.ab label { display:block; text-align:left; font-weight:700; margin-top:14px; }
.ab input { width:100%; min-height:44px; border:0; border-bottom:2px dashed #173a8c; background:transparent;
  font:inherit; font-size:1.15rem; color:#173a8c; padding:4px; }
.ab input:focus { outline:0; border-bottom:2px solid #c92a3e; background:#fff1a840; }
.ab button { margin-top:22px; min-height:46px; padding:6px 28px; cursor:pointer; font:700 1.2rem Kalam,cursive; color:#fff;
  background:#173a8c; border:2px solid #173a8c; border-radius:255px 12px 225px 12px/12px 225px 12px 255px; transition:transform .25s; }
.ab button:hover:not(:disabled) { background:#c92a3e; border-color:#c92a3e; }
.ab :focus-visible { outline:3px solid #c92a3e; outline-offset:2px; }
.ab button.link { width:100%; margin:6px 0 0; min-height:46px; padding:8px 14px; color:#173a8c; background:#ffe866; border:2px solid #173a8c;
  box-shadow:3px 3px 0 #173a8c; font-size:1.05rem; text-decoration:none; transform:rotate(-.6deg); }
.ab button.link:hover { background:#fff1a8; color:#173a8c; border-color:#173a8c; transform:rotate(-.6deg) translate(-1px,-1px); box-shadow:4px 4px 0 #173a8c; }
.overlay { position:fixed; inset:0; z-index:20; display:grid; place-items:center; padding:20px; background:#000a; animation:appear .2s both; }
.popup { width:100%; max-width:360px; padding:28px 22px 24px; text-align:center; color:#2b2400; background:#ffe866;
  box-shadow:6px 10px 24px #0008; transform:rotate(-1.5deg); animation:pop .45s cubic-bezier(.2,1.5,.4,1) both; }
.popup .mail { font-size:3.2rem; animation:bob 2.5s ease-in-out infinite; }
.popup h2 { margin:4px 0 8px; font:1.4rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; }
.popup p { margin:6px 0; overflow-wrap:anywhere; }
.ab .msg { min-height:3em; margin:14px 0 0; font-weight:700; }
@keyframes pop { from { opacity:0; transform:scale(.6) rotate(-8deg); } }
@keyframes fade { to { opacity:0; } }
@keyframes open { to { transform:rotateY(-172deg); } }
@keyframes appear { from { opacity:0; } }
@keyframes drop { from { opacity:0; transform:translateY(-70px) rotate(-4deg); } }
@keyframes shake { 25% { transform:translateX(-12px); } 75% { transform:translateX(12px); } }
@keyframes bob { 50% { transform:translateY(-6px) rotate(8deg); } }
@media (prefers-reduced-motion:reduce) { .ab *, .book { animation:none !important; transition:none !important; } .lid { display:none; } }
.ab { position:relative; overflow:hidden; background:linear-gradient(120deg,#14214f,#22367a,#14214f,#0d1738); background-size:300% 300%; animation:desk 14s ease-in-out infinite; }
.ab::before { content:''; position:absolute; inset:-20%; pointer-events:none;
  background:radial-gradient(circle 30vmax at 30% 30%,#ffe86655,transparent 60%); animation:lamp 12s ease-in-out infinite alternate; }
.doodle { position:absolute; bottom:-200px; height:auto; filter:drop-shadow(0 6px 8px #0006); pointer-events:none; user-select:none; z-index:1; animation:rise linear infinite; }
@keyframes desk { 50% { background-position:100% 100%; } }
@keyframes lamp { to { transform:translate(25%,18%) scale(1.25); } }
@keyframes rise { 10% { opacity:1; } to { transform:translate(var(--sway),-120vh) rotate(var(--spin)); opacity:.9; } }
@media (prefers-reduced-motion:reduce) { .doodle { display:none; } }
.ab { box-shadow:inset 0 0 22vmax #000c; }
.ab::after { content:''; position:absolute; inset:-120px; pointer-events:none; animation:grid 24s linear infinite;
  background:linear-gradient(#ffffff2b 1px,transparent 1px) 0 0/120px 120px, linear-gradient(90deg,#ffffff2b 1px,transparent 1px) 0 0/120px 120px,
  linear-gradient(#ffffff14 1px,transparent 1px) 0 0/24px 24px, linear-gradient(90deg,#ffffff14 1px,transparent 1px) 0 0/24px 24px; }
.paw { position:absolute; z-index:1; width:34px; fill:#fff; opacity:0; pointer-events:none; animation:pawfade 9s ease-in-out infinite; }
@keyframes grid { to { transform:translate(120px,120px); } }
@keyframes pawfade { 10%,55% { opacity:.4; } 90% { opacity:0; } }
@media (prefers-reduced-motion:reduce) { .paw { display:none; } }
`

const DOODLES = [
  [coin, 56], [bill, 150], [dog, 90], [coin, 80], [bill, 120], [coin, 44], [dog, 70],
  [coin, 68], [bill, 170], [coin, 52], [dog, 110], [bill, 130], [coin, 90], [coin, 48],
]

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [focus, setFocus] = useState('')
  const [shift, setShift] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')
  const [sent, setSent] = useState('') // email we just sent a confirmation to

  const registering = mode === 'register'
  const ready = email && password && (!registering || name)

  function closePopup() {
    setSent('')
    setMode('login')
    setPassword('')
    setName('')
  }

  function switchMode() {
    setMode(registering ? 'login' : 'register')
    setError('')
    setNotice('')
    setShift(0)
  }

  // The button dodges the mouse while the form is incomplete
  function dodge(e) {
    if (!ready && e.pointerType === 'mouse') setShift(s => (s > 0 ? -90 : 90))
  }

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setNotice('')
    if (registering) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name: name.trim() }, emailRedirectTo: window.location.origin },
      })
      if (error) setError(error.status === 429
        ? 'Naubos ang limit ng email ng Supabase. Maghintay ng mga isang oras, tapos subukan ulit.'
        : error.message)
      else if (data.user?.identities?.length === 0) setError('Registered na ang email na ito. Mag-login ka na lang.')
      else if (!data.session) setSent(email)
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    }
    setLoading(false)
  }

  const mood = focus === 'password' ? 'hide' : 'look'
  // same photo, different head tilt: curious while typing email, suspicious on error
  const tilt = error ? 'rotate(10deg) scale(1.1)' : focus === 'email' ? 'rotate(-9deg) translateX(-5px) scale(1.1)' : 'none'
  const message = error
    ? `${registering ? 'Hindi ka nakapag-register' : 'Hindi ka makapasok'}: ${error}`
    : notice || (ready ? (registering ? 'Sige, isulat na kita sa listahan.' : 'Sige na nga, pasok na.') : 'Kumpletuhin mo muna. Bawal tumakas!')

  return (
    <main className={error ? 'ab bad' : 'ab'}>
      <style>{css}</style>
      {Array.from({ length: 10 }, (_, i) => (
        <svg key={`p${i}`} className="paw" viewBox="0 0 64 64" aria-hidden="true"
          style={{ left: `${4 + i * 10}%`, top: `${84 - i * 8 + (i % 2 ? 3 : -3)}%`, animationDelay: `${i * 0.7}s`,
            transform: `rotate(${50 + (i % 2 ? 8 : -8)}deg)` }}>
          <ellipse cx="32" cy="42" rx="15" ry="12" /><ellipse cx="13" cy="27" rx="6" ry="8" />
          <ellipse cx="25" cy="15" rx="6" ry="8" /><ellipse cx="39" cy="15" rx="6" ry="8" /><ellipse cx="51" cy="27" rx="6" ry="8" />
        </svg>
      ))}
      {DOODLES.map(([src, w], i) => (
        <img key={i} className="doodle" src={src} alt="" aria-hidden="true" draggable="false"
          style={{ left: `${(i * 53 + 7) % 92}%`, width: w,
            animationDuration: `${10 + (i % 6) * 2.5}s`, animationDelay: `-${(i * 1.9) % 16}s`,
            '--sway': `${(i % 2 ? 1 : -1) * (30 + (i % 5) * 20)}px`, '--spin': `${(i % 2 ? 1 : -1) * (120 + i * 25)}deg` }} />
      ))}
      <div className="book">
        <div className="lid" aria-hidden="true">
          <div className="outside">
            <div className="tag"><h2>Ayaw Bayad?</h2><p>Listahan ng utang ng barkada</p></div>
          </div>
          <div className="inside" />
        </div>
        <form className="page" onSubmit={submit}>
          <div className="face" aria-hidden="true">
            {[['look', dogLook], ['hide', dogHide]].map(([key, src]) => (
              <img key={key} src={src} alt="" style={{ opacity: mood === key ? 1 : 0, transform: key === 'look' ? tilt : 'none' }} />
            ))}
          </div>
            <h1>Ayaw Bayad?</h1>
            <p className="sub">Listahan ng utang ng barkada</p>

            {registering && (
              <label>
                Pangalan
                <input required maxLength={30} value={name}
                  onChange={e => { setName(e.target.value); setShift(0) }}
                  onFocus={() => setFocus('name')} onBlur={() => setFocus('')} />
              </label>
            )}

            <label>
              Email
              <input type="email" required value={email}
                onChange={e => { setEmail(e.target.value); setShift(0) }}
                onFocus={() => setFocus('email')} onBlur={() => setFocus('')} />
            </label>

            <label>
              Password
              <input type="password" required minLength={6} value={password}
                onChange={e => { setPassword(e.target.value); setShift(0) }}
                onFocus={() => setFocus('password')} onBlur={() => setFocus('')} />
            </label>

            <button disabled={loading} onPointerEnter={dodge}
              style={{ transform: `translateX(${ready ? 0 : shift}px)` }}>
              {loading ? 'Sinisingil...' : registering ? 'Magrehistro' : 'Pasok'}
            </button>

            <p className="msg" role="status">{message}</p>
            <button type="button" className="link" onClick={switchMode}>
              {registering ? 'May account na? Mag-login' : 'Wala pang account? Magrehistro'}
            </button>
        </form>
      </div>
      {sent && (
        <div className="overlay" onClick={closePopup} onKeyDown={e => e.key === 'Escape' && closePopup()}>
          <div className="popup" role="dialog" aria-modal="true" aria-labelledby="sent-title" onClick={e => e.stopPropagation()}>
            <div className="mail" aria-hidden="true">✉️</div>
            <h2 id="sent-title">Check your email!</h2>
            <p>Nagpadala kami ng confirmation link sa <b>{sent}</b>. Pindutin ang link bago ka mag-login.</p>
            <p><small>Wala? Tingnan ang Spam folder.</small></p>
            <button autoFocus onClick={closePopup}>Okay, sige</button>
          </div>
        </div>
      )}
    </main>
  )
}