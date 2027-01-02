export const css = `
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
.db h2 { font:700 1.3rem Kalam,cursive; margin:24px 0 4px; color:#c92a3e; }
.narrow { max-width:560px; }
.glist button { display:block; width:100%; text-align:left; margin:8px 0; padding:8px 14px; }
.glist small { display:block; font-weight:400; }
.gbar { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:6px 0 0; }
/* responsive fixes */
.pad { min-width:0; }
.cols > section { min-width:0; }
.addform input, .addform select, .addform button { flex:1 1 100%; width:100%; }
.db select { text-overflow:ellipsis; }
.db li { flex-wrap:wrap; }
.db li > div:first-child { flex:1 1 150px; min-width:0; overflow-wrap:anywhere; }
.db li .right { flex:0 0 auto; margin-left:auto; max-width:100%; }
.db .note, .db .err, .gbar { overflow-wrap:anywhere; }
@media (max-width:480px) {
  .pad { padding:16px 12px 32px 50px; }
  .db h1 { font-size:1.2rem; }
  .sum b { font-size:2.1rem; }
  .gbar button { flex:1 1 100%; }
}
/* reveal after loading */
@keyframes reveal { from { opacity:0; transform:translateY(18px); } }
.pad > *, .cols > section > * { animation:reveal .55s cubic-bezier(.2,.9,.3,1) both; }
.pad > :nth-child(2), .cols > section > :nth-child(1) { animation-delay:.08s; }
.pad > :nth-child(3), .cols > section > :nth-child(2) { animation-delay:.16s; }
.pad > :nth-child(4), .cols > section > :nth-child(3) { animation-delay:.24s; }
.pad > :nth-child(5), .cols > section > :nth-child(4) { animation-delay:.32s; }
.pad > :nth-child(n+6), .cols > section > :nth-child(n+5) { animation-delay:.4s; }
/* "bayad na?" confirmation popup */
.confirm-overlay { position:fixed; inset:0; z-index:30; display:grid; place-items:center; padding:20px; background:#000b; animation:cf-fade .2s both; }
.confirm-wrap { position:relative; width:100%; max-width:360px; margin-top:90px; animation:cf-pop .5s cubic-bezier(.2,1.5,.4,1) both; }
.confirm-dog { position:absolute; z-index:1; left:50%; bottom:calc(100% - 40px); width:180px; height:auto; transform-origin:50% 100%;
  filter:drop-shadow(0 6px 6px #0006); animation:cf-sway 3.2s ease-in-out infinite; }
.confirm-card { position:relative; z-index:2; padding:30px 22px 22px; text-align:center; color:#2b2400; background:#ffe866;
  box-shadow:6px 10px 24px #0008; transform:rotate(-1deg); }
.confirm-card h2 { margin:0 0 8px; font:1.4rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; }
.confirm-card p { margin:6px 0; overflow-wrap:anywhere; font-size:1.1rem; }
.confirm-actions { display:flex; flex-wrap:wrap; gap:10px; margin-top:16px; }
.confirm-actions button { flex:1 1 120px; margin:0; }
.db .confirm-actions button.yes { background:#173a8c; color:#fff; }
.db .confirm-actions button.yes:hover:not(:disabled) { background:#c92a3e; border-color:#c92a3e; color:#fff; }
.confirm-card > :not(.confirm-stamp) { transition:opacity .25s; }
.confirm-card.done > :not(.confirm-stamp) { opacity:.2; }
.confirm-stamp { position:absolute; z-index:3; left:50%; top:55%; padding:0 16px; border:6px double #c92a3e; color:#c92a3e;
  font:2.6rem 'Rubik Mono One',Impact,sans-serif; background:#ffe866e6; transform:translate(-50%,-50%) rotate(-14deg); animation:cf-stamp .35s cubic-bezier(.2,1.6,.4,1) both; }
.sr-only { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
@keyframes cf-fade { from { opacity:0; } }
@keyframes cf-pop { from { opacity:0; transform:translateY(40px) scale(.85); } }
@keyframes cf-sway { 0%,100% { transform:translateX(-50%) rotate(-5deg); } 50% { transform:translateX(-50%) rotate(5deg); } }
@keyframes cf-stamp { from { opacity:0; transform:translate(-50%,-50%) rotate(-14deg) scale(2.8); } }
/* members popup */
.mem-card { position:relative; width:100%; max-width:460px; max-height:86dvh; overflow:auto; padding:22px 20px 20px 50px; color:#173a8c;
  border-radius:4px 14px 14px 4px; box-shadow:0 20px 50px #000a; animation:cf-pop .4s cubic-bezier(.2,1.4,.4,1) both;
  background-color:#fdfcf5; background-attachment:local;
  background-image:linear-gradient(90deg,transparent 34px,#e2586b 34px 36px,transparent 36px), repeating-linear-gradient(transparent 0 31px,#2864c847 31px 32px); }
.mem-head { display:flex; justify-content:space-between; align-items:center; gap:8px; }
.db .mem-card h2 { margin:0; font:1.3rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; }
.db .mem-card h3 { margin:18px 0 4px; font:700 1.15rem Kalam,cursive; color:#c92a3e; }
.mem-sub { margin:4px 0 0; font-weight:700; }
.mem-list { list-style:none; margin:10px 0; padding:0; }
.mem-row { display:flex; align-items:center; flex-wrap:wrap; gap:8px; padding:8px 0; border-bottom:2px solid #173a8c33; }
.mem-row .nm { flex:1 1 120px; min-width:0; overflow-wrap:anywhere; font-weight:700; font-size:1.1rem; }
.mem-row button { margin:0; min-height:36px; padding:2px 12px; font-size:.95rem; }
.db .mem-row button.ok { background:#173a8c; color:#fff; }
.db .mem-row button.ok:hover:not(:disabled) { background:#c92a3e; border-color:#c92a3e; color:#fff; }
.chip { padding:0 10px; font-size:.8rem; white-space:nowrap; background:#ffe866; border:2px solid #173a8c; border-radius:999px; }
.mem-note { display:block; margin-top:6px; font-size:.95rem; }
.switch { display:flex; align-items:flex-start; gap:10px; margin:10px 0 2px; font-weight:700; cursor:pointer; }
.db .switch input { appearance:none; -webkit-appearance:none; flex:0 0 46px; width:46px; min-height:0; height:26px; margin:0; padding:0; position:relative; cursor:pointer;
  background:#fdfcf5; border:2px solid #173a8c; border-radius:999px; transition:background-color .25s, border-color .25s; }
.db .switch input::after { content:''; position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%; background:#173a8c; transition:transform .25s, background-color .25s; }
.db .switch input:checked { background:#c92a3e; border-color:#c92a3e; }
.db .switch input:checked::after { transform:translateX(20px); background:#fff; }
.badge { display:inline-grid; place-items:center; min-width:22px; height:22px; margin-left:6px; padding:0 6px; border-radius:11px; background:#c92a3e; color:#fff; font-size:.85rem; }
.glist.plain { list-style:none; margin:6px 0; padding:0; font-weight:700; }
.glist.plain li { padding:6px 0; border-bottom:2px solid #173a8c33; }
.okmsg { font-weight:700; color:#127a4b; overflow-wrap:anywhere; }
.mem-leave { margin-top:22px; padding-top:10px; border-top:2px dashed #173a8c55; }
.db .mem-leave button { margin:0; background:transparent; color:#c92a3e; border-color:#c92a3e; }
.db .mem-leave button:hover:not(:disabled) { background:#c92a3e; color:#fff; }
/* members loading animation */
.ml { padding:6px 0 4px; }
.ml-heads { display:flex; justify-content:center; padding:10px 0 6px; }
.ml-head { width:60px; height:60px; margin-left:-14px; object-fit:cover; background:#ffe866; border:3px solid #173a8c; border-radius:50%;
  animation:ml-hop 1.1s ease-in-out infinite; transform-origin:50% 100%; }
.ml-head:first-child { margin-left:0; }
.ml-row { position:relative; overflow:hidden; display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:2px solid #173a8c22; animation:ml-in .5s both; }
.ml-row::after { content:''; position:absolute; inset:0; background:linear-gradient(90deg,transparent,#fff9,transparent); transform:translateX(-100%); animation:ml-shine 1.5s ease-in-out infinite; }
.ml-dot { flex:0 0 28px; height:28px; border-radius:50%; background:#173a8c26; }
.ml-bar { flex:0 1 auto; height:14px; border-radius:7px; background:#173a8c26; }
.ml-chip { flex:0 0 54px; height:20px; margin-left:auto; border-radius:10px; background:#ffe86699; }
.ml-text { margin:10px 0 0; text-align:center; font-weight:700; }
.ml-dots span { display:inline-block; animation:ml-dot 1.2s ease-in-out infinite; }
.ml-dots span:nth-child(2) { animation-delay:.2s; }
.ml-dots span:nth-child(3) { animation-delay:.4s; }
@keyframes ml-hop { 0%,100% { transform:translateY(0) scale(1.06,.94); } 40% { transform:translateY(-16px) scale(.96,1.05); } 70% { transform:translateY(0) scale(1,1); } }
@keyframes ml-in { from { opacity:0; transform:translateX(-14px); } }
@keyframes ml-shine { to { transform:translateX(100%); } }
@keyframes ml-dot { 50% { transform:translateY(-5px); } }
/* partial payments */
.prog { height:8px; margin:6px 0 2px; overflow:hidden; border-radius:4px; background:#173a8c26; }
.prog i { display:block; height:100%; border-radius:4px; background:#173a8c; animation:prog-fill .9s cubic-bezier(.2,.9,.3,1) both; }
@keyframes prog-fill { from { width:0 !important; } }
.pay-hist { margin-top:4px; font-size:.95rem; }
.pay-hist summary { cursor:pointer; font-weight:700; }
.pay-hist ul { list-style:none; margin:4px 0 0; padding:0; }
.db .pay-hist li { display:flex; align-items:center; flex-wrap:wrap; gap:8px; padding:3px 0; border:0; font-size:.9rem; }
.pay-hist .pn { overflow-wrap:anywhere; opacity:.85; }
.db .pay-hist button { margin:0 0 0 auto; min-height:26px; padding:0 10px; font-size:.8rem; }
.db .confirm-card.pay-form { display:block; margin:0; }
.pay-form input { display:block; width:100%; margin-top:8px; }
.pay-quick { display:flex; gap:8px; margin:10px 0 0; }
.pay-quick button { flex:1; margin:0; min-height:34px; padding:2px 8px; }
.pay-coin { position:absolute; z-index:3; right:12px; bottom:calc(100% + 8px); width:64px; height:auto; filter:drop-shadow(0 4px 4px #0006); animation:coin-flip 1.8s linear infinite; }
.pay-coin.drop { animation:coin-drop .6s cubic-bezier(.5,0,.9,.5) both; }
@keyframes coin-flip { from { transform:rotateY(0) translateY(0); } 50% { transform:rotateY(180deg) translateY(-8px); } to { transform:rotateY(360deg) translateY(0); } }
@keyframes coin-drop { to { transform:translateY(130px) scale(.5); opacity:0; } }
/* account popup */
.hbtns { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:8px; }
.hbtns button { margin:0; }
.db .acct form { display:block; margin:0; }
.acct label { display:block; margin-top:10px; font-weight:700; }
.db .acct label input:not([type=checkbox]) { display:block; width:100%; margin-top:2px; }
.acct .switch.show { margin-top:12px; }
.db .acct button.save { margin-top:12px; }
/* desk + notebook sheet */
body { background:#14214f; }
.db { display:block; position:relative; min-height:100dvh; padding:24px 14px 48px; background:#14214f; }
.db::before { content:''; position:fixed; inset:0; pointer-events:none; z-index:0;
  background:radial-gradient(circle 45vmax at 25% 18%,#ffe86638,transparent 60%),
  linear-gradient(#ffffff40 2px,transparent 2px) 0 0/120px 120px, linear-gradient(90deg,#ffffff40 2px,transparent 2px) 0 0/120px 120px,
  linear-gradient(#ffffff1c 1px,transparent 1px) 0 0/24px 24px, linear-gradient(90deg,#ffffff1c 1px,transparent 1px) 0 0/24px 24px; }
.db::after { content:''; position:fixed; inset:0; pointer-events:none; z-index:0; box-shadow:inset 0 0 18vmax #000c; }
.pad { position:relative; z-index:1; flex:none; max-width:1100px; margin:0 auto; min-height:calc(100dvh - 72px);
  border-radius:6px 16px 16px 6px; box-shadow:0 24px 60px #000a; }
.pad.slim { max-width:680px; min-height:0; }
.pad::after { content:''; position:absolute; left:10px; top:70px; bottom:30px; width:28px; pointer-events:none;
  background:radial-gradient(circle at center,#14214f 0 8px,#0a1230 9px 11px,transparent 12px) 0 0/28px 140px repeat-y; }
.desk-item { position:fixed; bottom:-200px; height:auto; z-index:0; pointer-events:none; will-change:transform; animation:desk-rise linear infinite; }
@keyframes desk-rise { to { transform:translate(var(--sway),-125vh) rotate(var(--spin)); } }
@media (min-width:861px) and (hover:hover) {
  .db::before { inset:-120px; will-change:transform; animation:desk-grid 30s linear infinite; }
  .hello .me { animation:hello-bob 3.5s ease-in-out infinite; }
}
@media (prefers-reduced-motion:reduce) { .db::before { animation:none !important; } }
@keyframes desk-grid { to { transform:translate(120px,120px); } }
@keyframes hello-bob { 50% { transform:translateY(-5px) rotate(4deg); } }
@media (max-width:480px) { .db { padding:12px 8px 32px; } .pad::after { left:6px; } }

/* greeting + totals */
.hello { display:flex; align-items:center; gap:14px; margin:12px 0 2px; }
.hello .me { flex:0 0 64px; width:64px; height:64px; object-fit:cover; background:#ffe866; border:3px solid #173a8c; border-radius:50%; box-shadow:3px 3px 0 #173a8c; }
.hello .hi { margin:0; font-size:1.5rem; line-height:1.15; overflow-wrap:anywhere; }
.stats { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin:14px 0 6px; }
.stat { position:relative; overflow:hidden; padding:12px 14px 10px; box-shadow:3px 5px 10px #0003; transform:rotate(-1deg); }
.stat.get { background:#ffe866; color:#2b2400; }
.stat.owe { background:#fdfcf5; color:#173a8c; border:2px solid #173a8c; transform:rotate(1deg); }
.stat .lbl { display:block; font-weight:700; }
.stat b { display:block; font-size:2rem; line-height:1.15; font-variant-numeric:tabular-nums; }
.stat.owe b { color:#c92a3e; }
.stat small { display:block; opacity:.85; }
.stat-coin { position:absolute; right:-8px; top:-8px; width:54px; height:auto; transform:rotate(18deg); opacity:.95; }
@media (max-width:480px) { .stat b { font-size:1.4rem; } .hello .hi { font-size:1.25rem; } }

/* rows + empty state */
.rowL { display:flex; align-items:flex-start; gap:10px; }
.rowT { flex:1; min-width:0; }
.av { flex:0 0 40px; width:40px; height:40px; display:grid; place-items:center; border:2px solid #173a8c; border-radius:50%; font-weight:700; }
.empty { padding:22px 0; text-align:center; }
.empty img { width:110px; height:110px; object-fit:cover; background:#ffe866; border:3px solid #173a8c; border-radius:50%; box-shadow:4px 4px 0 #173a8c; }
.empty p { margin:14px 0 0; font-weight:700; font-size:1.15rem; }
/* things lying on the desk (wide screens only) */
.desk-prop { display:none; position:fixed; z-index:0; pointer-events:none; }
@media (min-width:1280px) and (hover:hover) {
  .desk-prop { display:block; }
  .desk-pencil { left:-40px; bottom:120px; width:320px; transform:rotate(-24deg); filter:drop-shadow(6px 10px 8px #0008); }
  .desk-ruler { right:24px; top:130px; width:58px; height:auto; transform:rotate(3deg); filter:drop-shadow(6px 8px 8px #0008); }
  .desk-note { left:28px; top:130px; width:150px; padding:22px 14px 16px; transform:rotate(-6deg); background:#ffe866; color:#2b2400; font:700 1.15rem Kalam,cursive;
    box-shadow:5px 8px 12px #0007; }
  .desk-note::before { content:''; position:absolute; left:50%; top:-12px; width:60px; height:22px; margin-left:-30px; background:#ffffff80; transform:rotate(3deg); }
  .desk-note b { display:block; font:1rem 'Rubik Mono One',Impact,sans-serif; color:#c92a3e; margin-bottom:4px; }
}
/* payment reports */
.confirm-overlay { overflow-y:auto; align-items:safe center; }
.chips { display:flex; flex-wrap:wrap; gap:6px; margin:10px 0 0; }
.db .chips button { flex:1 1 auto; margin:0; min-height:34px; padding:2px 10px; font-size:.95rem; }
.db .chips button[aria-checked=true] { background:#173a8c; color:#fff; }
.pay-form label { display:block; margin-top:10px; font-weight:700; text-align:left; }
.claim { display:block; margin-top:4px; font-weight:700; }
.claim.wait { color:#173a8c; }
.claim.no { color:#c92a3e; }
.db .claim button { margin:0 0 0 8px; min-height:24px; padding:0 8px; font-size:.8rem; }
`