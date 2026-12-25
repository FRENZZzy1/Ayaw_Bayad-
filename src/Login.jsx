import { memo, useState } from 'react'
import { supabase } from './supabase'
import bill from './assets/bill.webp'
import coin from './assets/coin.webp'
import dog from './assets/dog.webp'
import dogHide from './assets/dog-hide.webp'
import dogLook from './assets/dog-look.webp'
import mark from './assets/logo-mark.webp'

const css = `
@import url('https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Rubik+Mono+One&display=swap');
body { margin:0; background:#14214f; }
#root { width:100% !important; max-width:none !important; margin:0 !important; border:0 !important; min-height:100dvh; }
.ab { position:relative; overflow:hidden; min-height:100dvh; display:grid; place-items:center; padding:20px; font-family:Kalam,cursive; color:#173a8c;
  background:linear-gradient(120deg,#14214f,#22367a,#14214f,#0d1738); background-size:300% 300%; animation:desk 14s ease-in-out infinite;
  box-shadow:inset 0 0 22vmax #000c; }
.ab * { box-sizing:border-box; }
.ab::before { content:''; position:absolute; inset:-20%; pointer-events:none;
  background:radial-gradient(circle 30vmax at 30% 30%,#ffe86655,transparent 60%); animation:lamp 12s ease-in-out infinite alternate; }
.ab::after { content:''; position:absolute; inset:-120px; pointer-events:none; animation:grid 24s linear infinite;
  background:linear-gradient(#ffffff2b 1px,transparent 1px) 0 0/120px 120px, linear-gradient(90deg,#ffffff2b 1px,transparent 1px) 0 0/120px 120px,
  linear-gradient(#ffffff14 1px,transparent 1px) 0 0/24px 24px, linear-gradient(90deg,#ffffff14 1px,transparent 1px) 0 0/24px 24px; }

/* logo beside the login panel */
.stage { position:relative; z-index:2; display:flex; align-items:center; justify-content:center; gap:56px; width:100%; max-width:1000px; }
.hero { flex:1 1 360px; min-width:0; max-width:440px; height:auto; animation:float 6s ease-in-out infinite; filter:drop-shadow(5px 0 0 #fdfcf5) drop-shadow(-5px 0 0 #fdfcf5) drop-shadow(0 5px 0 #fdfcf5) drop-shadow(0 -5px 0 #fdfcf5) drop-shadow(0 16px 18px #000a); }
@media (max-width:860px) { .stage { flex-direction:column; gap:14px; } .hero { flex:0 0 auto; width:min(66vw,270px); } }

/* the login / register panel */
.book { position:relative; flex:0 1 440px; width:100%; max-width:440px; animation:drop .7s cubic-bezier(.2,1.3,.4,1) both; }
.ab.bad .book { animation:shake .4s; }
.page { position:relative; --margin:#e2586b; padding:46px 24px 26px 58px; min-height:480px; border-radius:4px 14px 14px 4px; box-shadow:0 20px 50px #000a;
  background-color:#fdfcf5; background-image:repeating-linear-gradient(transparent 0 31px,#2864c847 31px 32px); transition:background-color .3s; }
.page::before { content:''; position:absolute; left:42px; top:0; bottom:0; width:2px; background:var(--margin); transition:background-color .3s; }
.page.register { --margin:#173a8c; background-color:#fff3bd; }
.face { position:absolute; top:12px; right:14px; width:84px; height:84px; overflow:hidden; background:#fdfcf5; border:3px solid #173a8c; border-radius:50%; animation:bob 3s ease-in-out infinite; }
.face img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:opacity .15s, transform .25s; }

/* tabs with a sliding pill */
.tabs { position:relative; display:flex; gap:6px; margin:0 0 14px; padding-right:100px; }
.tabs::before { content:''; position:absolute; left:0; top:0; bottom:0; width:calc((100% - 106px) / 2); border-radius:10px; background:#173a8c;
  transition:transform .35s cubic-bezier(.3,1.4,.5,1), background-color .3s; }
.page.register .tabs::before { transform:translateX(calc(100% + 6px)); background:#c92a3e; }
.ab .tabs button { position:relative; flex:1; margin:0; min-height:38px; padding:2px 8px; font-size:1rem; color:#173a8c; background:transparent;
  border:2px solid #173a8c; border-radius:10px; transition:color .3s, border-color .3s; }
.ab .tabs button[aria-selected=true] { color:#fff; border-color:transparent; }
.ab .tabs button[aria-selected=true]:hover:not(:disabled) { background:transparent; border-color:transparent; }
.ab .tabs button[aria-selected=false]:hover:not(:disabled) { background:#fff1a866; color:#173a8c; border-color:#173a8c; }

.ab h1 { margin:0; padding-right:80px; font:1.6rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; text-align:left; }
.ab .sub { margin:4px 0 8px; text-align:left; }
.swap { animation:swap .4s both; }
.ab label { display:block; text-align:left; font-weight:700; margin-top:14px; }
.collapse { display:grid; grid-template-rows:0fr; opacity:0; transition:grid-template-rows .3s ease, opacity .25s; }
.collapse.open { grid-template-rows:1fr; opacity:1; }
.collapse > div { overflow:hidden; min-height:0; }
.ab input { width:100%; min-height:44px; border:0; border-bottom:2px dashed #173a8c; background:transparent;
  font:inherit; font-size:1.15rem; color:#173a8c; padding:4px; }
.ab input:focus { outline:0; border-bottom:2px solid #c92a3e; background:#fff1a840; }
.ab button { margin-top:22px; min-height:46px; padding:6px 28px; cursor:pointer; font:700 1.2rem Kalam,cursive; color:#fff;
  background:#173a8c; border:2px solid #173a8c; border-radius:255px 12px 225px 12px/12px 225px 12px 255px;
  transition:transform .25s, background-color .3s, border-color .3s; }
.ab button:hover:not(:disabled) { background:#c92a3e; border-color:#c92a3e; }
.page.register button.submit { background:#c92a3e; border-color:#c92a3e; }
.page.register button.submit:hover:not(:disabled) { background:#173a8c; border-color:#173a8c; }
.ab :focus-visible { outline:3px solid #c92a3e; outline-offset:2px; }
.ab button.link { width:100%; margin:6px 0 0; min-height:46px; padding:8px 14px; color:#173a8c; background:#ffe866; border:2px solid #173a8c;
  box-shadow:3px 3px 0 #173a8c; font-size:1.05rem; transform:rotate(-.6deg); }
.ab button.link:hover { background:#fff1a8; color:#173a8c; border-color:#173a8c; transform:rotate(-.6deg) translate(-1px,-1px); box-shadow:4px 4px 0 #173a8c; }
.ab .msg { min-height:3em; margin:14px 0 0; font-weight:700; }

.overlay { position:fixed; inset:0; z-index:20; display:grid; place-items:center; padding:20px; background:#000a; animation:appear .2s both; }
.popup { width:100%; max-width:360px; padding:28px 22px 24px; text-align:center; color:#2b2400; background:#ffe866;
  box-shadow:6px 10px 24px #0008; transform:rotate(-1.5deg); animation:pop .45s cubic-bezier(.2,1.5,.4,1) both; }
.popup .mail { font-size:3.2rem; animation:bob 2.5s ease-in-out infinite; }
.popup h2 { margin:4px 0 8px; font:1.4rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; }
.popup p { margin:6px 0; overflow-wrap:anywhere; }

.doodle { position:absolute; bottom:-200px; height:auto; will-change:transform; pointer-events:none; user-select:none; z-index:1; animation:rise linear infinite; }
.paw { position:absolute; z-index:1; width:34px; fill:#fff; opacity:0; pointer-events:none; animation:pawfade 9s ease-in-out infinite; }

@media (min-width:861px) and (hover:hover) { .doodle { filter:drop-shadow(0 6px 8px #0006); } }
@media (max-width:860px), (pointer:coarse) {
  .ab { animation:none; background-size:auto; }
  .ab::after { animation:none; }
  .doodle:nth-of-type(n+7), .paw:nth-of-type(n+5) { display:none; }
}
.ab.switching, .ab.switching::before, .ab.switching::after, .ab.switching .doodle, .ab.switching .paw, .ab.switching .hero { animation-play-state:paused !important; }
.ab.lite { animation:none; box-shadow:none; background:radial-gradient(circle at 30% 20%,#22367a,#14214f 60%); }
.ab.lite::before, .ab.lite::after { display:none; }
.ab.lite .hero, .ab.lite .face { animation:none; will-change:auto; }
.ab.lite .page { box-shadow:6px 6px 0 #0008; transition:none; }
.ab.lite .page::before { transition:none; }
.ab.lite { align-content:start; padding-top:24px; }
.ab.lite .collapse { transition:none; }
.ab.lite .collapse:not(.open) { display:none; }
.ab.lite .collapse.open label { animation:slidein .3s both; }
@keyframes slidein { from { opacity:0; transform:translateY(-10px); } }
@keyframes desk { 50% { background-position:100% 100%; } }
@keyframes lamp { to { transform:translate(25%,18%) scale(1.25); } }
@keyframes grid { to { transform:translate(120px,120px); } }
@keyframes rise { 10% { opacity:1; } to { transform:translate(var(--sway),-120vh) rotate(var(--spin)); opacity:.9; } }
@keyframes pawfade { 10%,55% { opacity:.4; } 90% { opacity:0; } }
@keyframes float { 50% { transform:translateY(-14px) rotate(1.5deg); } }
@keyframes drop { from { opacity:0; transform:translateY(-70px) rotate(-4deg); } }
@keyframes shake { 25% { transform:translateX(-12px); } 75% { transform:translateX(12px); } }
@keyframes bob { 50% { transform:translateY(-6px) rotate(8deg); } }
@keyframes swap { from { opacity:0; transform:translateY(8px); } }
@keyframes appear { from { opacity:0; } }
@keyframes pop { from { opacity:0; transform:scale(.6) rotate(-8deg); } }
@media (prefers-reduced-motion:reduce) { .ab, .ab * , .ab::before, .ab::after { animation:none !important; transition:none !important; } .doodle, .paw { display:none; } }
`

const DOODLES = [
  [coin, 56], [bill, 150], [dog, 90], [coin, 80], [bill, 120], [coin, 44], [dog, 70],
  [coin, 68], [bill, 170], [coin, 52], [dog, 110], [bill, 130], [coin, 90], [coin, 48],
]

// decorative background; skipped entirely on phones and not re-rendered while typing
const Background = memo(function Background({ lite }) {
  if (lite) return null
  return (
    <>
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
    </>
  )
})

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [focus, setFocus] = useState('')
  const [shift, setShift] = useState(0)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('login') // 'login' | 'register'
  // phones / touch screens get a light version: no animated background at all
  const [lite] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width:860px), (pointer:coarse)').matches)
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')
  const [sent, setSent] = useState('') // email we just sent a confirmation to
  const [switching, setSwitching] = useState(false) // true while login/register is swapping

  const registering = mode === 'register'
  const ready = email && password && (!registering || name)

  function closePopup() {
    setSent('')
    setMode('login')
    setPassword('')
    setName('')
  }

  function changeMode(next) {
    if (next === mode) return
    if (!lite) {
      setSwitching(true)
      setTimeout(() => setSwitching(false), 600)
    }
    setMode(next)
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
    <main className={`ab${error ? ' bad' : ''}${switching ? ' switching' : ''}${lite ? ' lite' : ''}`}>
      <style>{css}</style>
      <Background lite={lite} />

      <div className="stage">
        <img className="hero" src={mark} alt="Ayaw Bayad? Listahan ng barkada" />

        <div className="book">
          <form className={`page ${mode}`} onSubmit={submit}>
            <div className="face" aria-hidden="true">
              {[['look', dogLook], ['hide', dogHide]].map(([key, src]) => (
                <img key={key} src={src} alt="" style={{ opacity: mood === key ? 1 : 0, transform: key === 'look' ? tilt : 'none' }} />
              ))}
            </div>

            <div className="tabs" role="tablist">
              {[['login', 'Login'], ['register', 'Register']].map(([key, label]) => (
                <button key={key} type="button" role="tab" aria-selected={mode === key} onClick={() => changeMode(key)}>{label}</button>
              ))}
            </div>
            <h1 key={`t-${mode}`} className="swap">{registering ? 'Magrehistro' : 'Mag-login'}</h1>
            <p key={`s-${mode}`} className="sub swap">
              {registering ? 'Isulat ang pangalan mo sa listahan' : 'Balik ka na sa listahan ng barkada'}
            </p>

            <div className={`collapse${registering ? ' open' : ''}`}>
              <div>
                <label>
                  Pangalan
                  <input required={registering} disabled={!registering} maxLength={30} value={name}
                    onChange={e => { setName(e.target.value); setShift(0) }}
                    onFocus={() => setFocus('name')} onBlur={() => setFocus('')} />
                </label>
              </div>
            </div>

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

            <button className="submit" disabled={loading} onPointerEnter={dodge}
              style={{ transform: `translateX(${ready ? 0 : shift}px)` }}>
              {loading ? 'Sinisingil...' : registering ? 'Magrehistro' : 'Pasok'}
            </button>

            <p className="msg" role="status">{message}</p>
            <button type="button" className="link" onClick={() => changeMode(registering ? 'login' : 'register')}>
              {registering ? 'May account na? Mag-login' : 'Wala pang account? Magrehistro'}
            </button>
          </form>
        </div>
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