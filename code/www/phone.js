// What the phone offers. In the store apps, Capacitor puts its plugins on window.Capacitor; on the web, the browser's own features are used.
const native = () => window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins : null;
export const isNative = () => !!native();
export function tick() {
  const p = native(); try { if (p?.Haptics) p.Haptics.selectionChanged().catch(() => {}); else navigator.vibrate?.(4); } catch { /* no vibration here */ }
}
export function turning(on) { const h = native()?.Haptics; if (h) (on ? h.selectionStart() : h.selectionEnd()).catch(() => {}); }
const base64 = (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });
export const canShare = (file) => !!native()?.Share || !!navigator.canShare?.({ files: [file] });
// Gives back 'shared', 'saved' (downloaded) or 'closed' (the person closed the share menu).
export async function share(file, text) {
  const p = native();
  try {
    if (p?.Share) { const { uri } = await p.Filesystem.writeFile({ path: file.name, data: await base64(file), directory: 'CACHE' }); await p.Share.share({ text, files: [uri] }); return 'shared'; }
    if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text }); return 'shared'; }
  } catch (e) { if (e?.name === 'AbortError' || /cancel/i.test(e?.message || '')) return 'closed'; throw e; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return 'saved';
}
