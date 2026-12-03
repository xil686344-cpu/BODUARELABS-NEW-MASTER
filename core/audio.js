/* ★ BoduareLabs Core/audio — decode file, catene filtri, render offline, export WAV. MIT 2026. Offline, zero dipendenze. */
(function(){
async function liveCtx(){ const AC = window.AudioContext || window.webkitAudioContext; const c = new AC(); if (c.state === "suspended"){ try{ await c.resume(); }catch(e){} } return c; }
BL.decodeFile = async file => { const ctx = await liveCtx(); const ab = await file.arrayBuffer(); const buf = await ctx.decodeAudioData(ab); return {ctx: ctx, buf: buf}; };
BL.applyChain = (ctx, src, o) => { let node = src;
  const mk = (type, freq, Q) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (Q) f.Q.value = Q; node.connect(f); node = f; };
  if (o.hp > 0) mk("highpass", o.hp);
  if (o.hum) [50, 100, 150].forEach(fq => mk("notch", fq, 12));
  if (o.lp > 0 && o.lp < 20000) mk("lowpass", o.lp);
  const g = ctx.createGain(); g.gain.value = o.gain || 1; node.connect(g); node = g; return node; };
BL.renderOffline = async (buf, build) => { const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext; const oc = new OC(buf.numberOfChannels, buf.length, buf.sampleRate); const src = oc.createBufferSource(); src.buffer = buf; const out = build(oc, src) || src; out.connect(oc.destination); src.start(0); return oc.startRendering(); };
BL.wavBlob = buf => { const n = buf.numberOfChannels, sr = buf.sampleRate, len = buf.length; const bytes = 44 + len * n * 2; const ab = new ArrayBuffer(bytes); const v = new DataView(ab); const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, "RIFF"); v.setUint32(4, bytes - 8, true); ws(8, "WAVE"); ws(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, n, true); v.setUint32(24, sr, true); v.setUint32(28, sr * n * 2, true); v.setUint16(32, n * 2, true); v.setUint16(34, 16, true); ws(36, "data"); v.setUint32(40, len * n * 2, true);
  const ch = []; for (let i = 0; i < n; i++) ch.push(buf.getChannelData(i)); let o = 44;
  for (let i = 0; i < len; i++) for (let c = 0; c < n; c++){ let s = Math.max(-1, Math.min(1, ch[c][i])); v.setInt16(o, s < 0 ? s * 32768 : s * 32767, true); o += 2; }
  return new Blob([ab], {type: "audio/wav"}); };
BL.playBuf = (ctx, buf, node) => { const src = ctx.createBufferSource(); src.buffer = buf; src.connect(node || ctx.destination); src.start(0); return src; };
BL.fmtTime = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
})();
