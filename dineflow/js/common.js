export const $ = s => document.querySelector(s);
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const slug = n => String(n).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const hue = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h };
export const grad = n => { const h = hue(n); return `linear-gradient(135deg,hsl(${h},48%,36%),hsl(${h + 40},55%,15%))` };
// Dish ki photo: images/dishes/<dish-name-slug>.jpg  (jaise chilli-paneer.jpg). Na mile to gradient dikhega.
const EXT = ["jpg", "jpeg", "png", "webp"];
window.imgNext = i => { const n = +i.dataset.e + 1; if (n < EXT.length) { i.dataset.e = n; i.src = i.dataset.b + "." + EXT[n] } else i.remove() };
export const imgTag = (base, alt) => `<img src="${base}.jpg" data-b="${base}" data-e="0" alt="${alt}" loading="lazy" onerror="imgNext(this)">`;
// Dish ki photo: images/dishes/<dish-name-slug>.jpg (ya .jpeg/.png/.webp). Na mile to gradient dikhega.
export const pic = n => `<div class="pic" style="background:${grad(n)}">${esc(n[0] || "")}${imgTag("images/dishes/" + slug(n), esc(n))}</div>`;
export function toast(t) { let e = $("#toast"); if (!e) { e = document.createElement("div"); e.id = "toast"; document.body.append(e) } e.textContent = t; e.className = "s"; clearTimeout(toast.k); toast.k = setTimeout(() => e.className = "", 2800) }
export function beep() { try { const a = new AudioContext(), o = a.createOscillator(); o.connect(a.destination); o.frequency.value = 880; o.start(); setTimeout(() => { o.stop(); a.close() }, 250) } catch (e) { } }
