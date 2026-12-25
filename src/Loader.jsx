import mark from './assets/logo-mark.webp'

const css = `
@import url('https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&display=swap');
body { margin:0; background:#14214f; }
#root { width:100% !important; max-width:none !important; margin:0 !important; border:0 !important; min-height:100dvh; }
.ld { min-height:100dvh; display:grid; place-content:center; justify-items:center; gap:14px; padding:20px; text-align:center;
  font-family:Kalam,cursive; color:#fdfcf5; background:radial-gradient(circle at 30% 20%,#22367a,#14214f 60%); }
.ld * { box-sizing:border-box; }
.ld-logo { width:min(70vw,300px); height:auto; animation:ld-bounce 1.4s cubic-bezier(.4,0,.4,1) infinite; transform-origin:50% 100%;
  filter:drop-shadow(5px 0 0 #fdfcf5) drop-shadow(-5px 0 0 #fdfcf5) drop-shadow(0 5px 0 #fdfcf5) drop-shadow(0 -5px 0 #fdfcf5); }
.ld-shadow { width:min(40vw,170px); height:16px; margin-top:-4px; border-radius:50%; background:#0007; filter:blur(4px); animation:ld-shadow 1.4s cubic-bezier(.4,0,.4,1) infinite; }
.ld-bar { position:relative; width:min(60vw,200px); height:8px; margin-top:10px; overflow:hidden; border-radius:4px; background:#ffffff26; }
.ld-bar i { position:absolute; top:0; bottom:0; width:40%; border-radius:4px; background:#ffe866; animation:ld-slide 1.2s ease-in-out infinite; }
.ld-text { margin:0; font-weight:700; font-size:1.2rem; }
.ld-dots span { display:inline-block; animation:ld-dot 1.2s ease-in-out infinite; }
.ld-dots span:nth-child(2) { animation-delay:.2s; }
.ld-dots span:nth-child(3) { animation-delay:.4s; }
@keyframes ld-bounce {
  0%,100% { transform:translateY(0) scale(1.05,.95); }
  15% { transform:translateY(0) scale(.97,1.03); }
  45% { transform:translateY(-34px) scale(1,1); }
  80% { transform:translateY(0) scale(1,1); }
}
@keyframes ld-shadow { 0%,100% { transform:scaleX(1.05); opacity:.8; } 45% { transform:scaleX(.7); opacity:.4; } }
@keyframes ld-slide { from { transform:translateX(-100%); } to { transform:translateX(250%); } }
@keyframes ld-dot { 50% { transform:translateY(-5px); } }
@media (prefers-reduced-motion:reduce) { .ld * { animation:none !important; } .ld-bar i { left:30%; } }
`

export default function Loader({ text = 'Sandali lang' }) {
  return (
    <main className="ld" role="status" aria-live="polite">
      <style>{css}</style>
      <img className="ld-logo" src={mark} alt="Ayaw Bayad?" />
      <div className="ld-shadow" aria-hidden="true" />
      <div className="ld-bar" aria-hidden="true"><i /></div>
      <p className="ld-text">
        {text}
        <span className="ld-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>
      </p>
    </main>
  )
}