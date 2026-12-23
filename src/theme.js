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
`