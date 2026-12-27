// Floating contact button: asks for a name, then a message, and saves it for the administrator.
// The browser keeps a private conversation key so the visitor can read replies and answer back.
const css = `
.ct-fab { position:fixed; right:clamp(16px,3vw,28px); bottom:clamp(16px,3vw,28px); z-index:50; width:56px; height:56px; border-radius:50%;
  display:grid; place-items:center; cursor:pointer; color:var(--gold); background:linear-gradient(135deg,var(--navy2),var(--navy));
  border:1.5px solid var(--gold); box-shadow:0 12px 30px rgba(20,33,61,.3); transition:transform .3s var(--ease), box-shadow .3s var(--ease); }
.ct-fab:hover, .ct-fab:focus-visible { transform:translateY(-3px) scale(1.04); box-shadow:0 18px 40px rgba(20,33,61,.35); outline:0; }
.ct-fab svg { width:24px; height:24px; }
.ct-card { position:fixed; right:clamp(16px,3vw,28px); bottom:calc(clamp(16px,3vw,28px) + 70px); z-index:50; width:min(340px, calc(100vw - 32px));
  background:#fffdf9; border:1px solid rgba(184,147,74,.5); border-radius:18px; box-shadow:0 24px 60px rgba(20,33,61,.28); padding:20px 20px 18px;
  opacity:0; transform:translateY(14px) scale(.97); transform-origin:bottom right; pointer-events:none; transition:opacity .3s var(--ease), transform .3s var(--ease); }
.ct-card.open { opacity:1; transform:none; pointer-events:auto; }
.ct-card h3 { margin:0 0 4px; font:700 1.2rem 'Playfair Display',serif; color:var(--navy); }
.ct-card p.ct-sub { margin:0 0 14px; color:var(--muted); font-size:.86rem; font-weight:300; }
.ct-card label { display:block; font-size:.72rem; letter-spacing:2px; text-transform:uppercase; color:var(--gold); font-weight:600; margin-bottom:6px; }
.ct-card input, .ct-card textarea { width:100%; font:400 .95rem 'Jost',sans-serif; color:var(--ink); padding:10px 12px; border:1px solid var(--line);
  border-radius:10px; background:#fff; outline:0; transition:border-color .2s; }
.ct-card input:focus, .ct-card textarea:focus { border-color:var(--gold); }
.ct-card textarea { min-height:110px; resize:vertical; }
.ct-row { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:12px; }
.ct-btn { border:0; cursor:pointer; padding:9px 20px; border-radius:50px; font:500 .88rem 'Jost',sans-serif; letter-spacing:.4px;
  background:linear-gradient(135deg,var(--navy2),var(--navy)); color:#fff; }
.ct-btn:disabled { opacity:.6; cursor:default; }
.ct-link { background:none; border:0; cursor:pointer; color:var(--muted); font:400 .85rem 'Jost',sans-serif; padding:4px; }
.ct-close { position:absolute; top:10px; right:12px; background:none; border:0; cursor:pointer; font-size:1.3rem; line-height:1; color:var(--muted); }
.ct-err { color:#a33; font-size:.82rem; margin-top:8px; min-height:1em; }
.ct-step[hidden] { display:none; }
.ct-hp { position:absolute; left:-9999px; }
.ct-done { text-align:center; padding:10px 0 4px; }
.ct-done .ct-check { font-size:2rem; color:var(--gold); }
.ct-dot { position:absolute; top:-2px; right:-2px; min-width:20px; height:20px; padding:0 5px; border-radius:20px; background:#c0392b; color:#fff;
  font:600 .72rem/20px 'Jost',sans-serif; text-align:center; border:2px solid #fffdf9; }
.ct-dot[hidden] { display:none; }
.ct-thread { display:flex; flex-direction:column; gap:8px; max-height:min(300px, 45vh); overflow-y:auto; margin:0 -4px 12px; padding:2px 4px; }
.ct-bub { max-width:85%; padding:8px 12px; border-radius:14px; white-space:pre-wrap; word-wrap:break-word; font-size:.9rem; line-height:1.45; }
.ct-bub.visitor { align-self:flex-end; background:linear-gradient(135deg,var(--navy2),var(--navy)); color:#fff; border-bottom-right-radius:4px; }
.ct-bub.admin { align-self:flex-start; background:#f3efe6; color:var(--ink); border-bottom-left-radius:4px; border:1px solid rgba(184,147,74,.35); }
.ct-bub small { display:block; margin-top:3px; font-size:.7rem; opacity:.7; }
.ct-wait { font-size:.8rem; color:var(--muted); text-align:center; margin:2px 0 0; }
.ct-card textarea#ct-reply { min-height:70px; }
.ct-card label .ct-optl { color:var(--muted); letter-spacing:1px; text-transform:none; font-weight:400; }
.ct-fab { width:auto; min-width:56px; padding:0 16px; border-radius:50px; display:flex; align-items:center; gap:0; }
.ct-fab .ct-lbl { max-width:0; overflow:hidden; white-space:nowrap; opacity:0; font:500 .92rem 'Jost',sans-serif; letter-spacing:.3px;
  transition:max-width .35s var(--ease), opacity .25s, margin .35s var(--ease); }
.ct-fab:hover .ct-lbl, .ct-fab:focus-visible .ct-lbl { max-width:260px; opacity:1; margin-left:10px; }
.ct-fab:hover, .ct-fab:focus-visible { transform:translateY(-3px); }
@media print { .ct-fab, .ct-card { display:none !important; } }
`;

const style = document.createElement("style");
style.textContent = css;
document.head.append(style);

const fab = document.createElement("button");
fab.className = "ct-fab";
fab.type = "button";
fab.setAttribute("aria-label", "Contact the Bekesher team");
fab.setAttribute("aria-expanded", "false");
fab.innerHTML = `<span class="ct-dot" hidden></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.3 9.3 9.3 0 0 1-3.6-.7L3 21l1.6-4.6A8 8 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3.2a8.4 8.4 0 0 1 9 8.3Z"/><circle cx="8" cy="11.6" r=".6" fill="currentColor"/><circle cx="12" cy="11.6" r=".6" fill="currentColor"/><circle cx="16" cy="11.6" r=".6" fill="currentColor"/></svg><span class="ct-lbl">Contact the Bekesher team</span>`;

const card = document.createElement("div");
card.className = "ct-card";
card.setAttribute("role", "dialog");
card.setAttribute("aria-label", "Contact");
card.innerHTML = `
  <button class="ct-close" type="button" aria-label="Close">×</button>
  <form name="contact" novalidate>
    <p class="ct-hp" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></p>
    <div class="ct-step" data-step="1">
      <h3>Send a message</h3>
      <p class="ct-sub">Tell us who you are.</p>
      <label for="ct-name">Your name</label>
      <input id="ct-name" name="name" type="text" maxlength="100" autocomplete="name">
      <label for="ct-phone" style="margin-top:12px">Phone <span class="ct-optl">(optional)</span></label>
      <input id="ct-phone" name="phone" type="tel" maxlength="40" autocomplete="tel" inputmode="tel">
      <div class="ct-err" aria-live="polite"></div>
      <div class="ct-row"><span></span><button class="ct-btn" type="button" data-next>Next</button></div>
    </div>
    <div class="ct-step" data-step="2" hidden>
      <h3>Your message</h3>
      <p class="ct-sub">Write your message below.</p>
      <label for="ct-msg">Message</label>
      <textarea id="ct-msg" name="message" maxlength="4000"></textarea>
      <div class="ct-err" aria-live="polite"></div>
      <div class="ct-row"><button class="ct-link" type="button" data-back>← Back</button><button class="ct-btn" type="submit">Send</button></div>
    </div>
    <div class="ct-step ct-done" data-step="3" hidden>
      <div class="ct-check">✦</div>
      <h3>Thank you!</h3>
      <p class="ct-sub">Your message was sent. When you get a reply, it appears right here in this message window.</p>
      <button class="ct-btn" type="button" data-close>Close</button>
    </div>
    <div class="ct-step" data-step="4" hidden>
      <h3>Your messages</h3>
      <p class="ct-sub">Replies show up here. You can answer back below.</p>
      <div class="ct-thread" aria-live="polite"></div>
      <label for="ct-reply">Your reply</label>
      <textarea id="ct-reply" maxlength="4000"></textarea>
      <div class="ct-err" aria-live="polite"></div>
      <div class="ct-row"><button class="ct-link" type="button" data-new>New message</button><button class="ct-btn" type="button" data-reply>Send</button></div>
    </div>
  </form>`;

document.body.append(card, fab);

const form = card.querySelector("form");
const nameEl = form.elements.name;
const msgEl = form.elements.message;
const phoneEl = form.elements.phone;
const replyEl = card.querySelector("#ct-reply");
const threadEl = card.querySelector(".ct-thread");
const dot = fab.querySelector(".ct-dot");
const steps = [...card.querySelectorAll(".ct-step")];
const KEY = "bk_conv", SEEN = "bk_conv_seen";
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} },
};
let thread = [];
let poll = null;

function show(n) {
  steps.forEach((s) => (s.hidden = s.dataset.step !== String(n)));
  steps.forEach((s) => s.querySelector(".ct-err") && (s.querySelector(".ct-err").textContent = ""));
  setTimeout(() => (n === 1 ? nameEl : n === 2 ? msgEl : n === 4 ? replyEl : card.querySelector("[data-close]")).focus(), 50);
}
const current = () => Number(steps.find((s) => !s.hidden)?.dataset.step || 1);
const err = (n, text) => (steps.find((s) => s.dataset.step === String(n)).querySelector(".ct-err").textContent = text);

function renderThread() {
  const fmt = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });
  threadEl.replaceChildren(...thread.map((m) => {
    const b = document.createElement("div");
    b.className = "ct-bub " + m.sender;
    b.textContent = m.body;
    const t = document.createElement("small");
    t.textContent = `${m.sender === "admin" ? "Reply" : "You"} · ${fmt.format(new Date(m.createdAt))}`;
    b.append(t);
    return b;
  }));
  if (!thread.some((m) => m.sender === "admin")) {
    const w = document.createElement("p");
    w.className = "ct-wait";
    w.textContent = "No reply yet. Check back here soon.";
    threadEl.append(w);
  }
  threadEl.scrollTop = threadEl.scrollHeight;
}
function updateDot() {
  const seen = Number(store.get(SEEN) || 0);
  const unseen = thread.filter((m) => m.sender === "admin" && m.id > seen).length;
  if (card.classList.contains("open") && current() === 4) { markSeen(); return (dot.hidden = true); }
  dot.textContent = unseen > 9 ? "9+" : String(unseen);
  dot.hidden = !unseen;
  fab.setAttribute("aria-label", unseen ? `Messages: ${unseen} new repl${unseen === 1 ? "y" : "ies"}` : "Contact the Bekesher team");
}
function markSeen() {
  const last = Math.max(0, ...thread.filter((m) => m.sender === "admin").map((m) => m.id));
  if (last) store.set(SEEN, String(last));
}
async function loadThread() {
  const token = store.get(KEY);
  if (!token) return false;
  try {
    const r = await fetch(`/api/contact/${encodeURIComponent(token)}`, { cache: "no-store" });
    if (r.status === 404) { store.set(KEY, null); store.set(SEEN, null); thread = []; return false; }
    if (!r.ok) return !!thread.length;
    thread = (await r.json()).thread || [];
    renderThread();
    updateDot();
    return true;
  } catch { return !!thread.length; }
}

async function setOpen(open) {
  card.classList.toggle("open", open);
  fab.setAttribute("aria-expanded", String(open));
  clearInterval(poll);
  if (!open) return;
  if (store.get(KEY)) {
    if (current() !== 4) show(4);
    renderThread();
    if (await loadThread()) { markSeen(); updateDot(); }
    else { form.reset(); show(1); }
    poll = setInterval(loadThread, 20000);
    return;
  }
  const cur = current();
  if (cur === 3 || cur === 4) { form.reset(); show(1); } else show(cur);
}

fab.addEventListener("click", () => setOpen(!card.classList.contains("open")));
card.querySelector(".ct-close").addEventListener("click", () => setOpen(false));
card.querySelector("[data-close]").addEventListener("click", () => setOpen(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && card.classList.contains("open") && setOpen(false));

function next() {
  if (!nameEl.value.trim()) return err(1, "Please enter your name.");
  show(2);
}
card.querySelector("[data-next]").addEventListener("click", next);
nameEl.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); next(); } });
card.querySelector("[data-back]").addEventListener("click", () => show(1));
phoneEl.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); next(); } });
card.querySelector("[data-new]").addEventListener("click", () => {
  if (!confirm("Start a new message? Your current conversation will no longer show here.")) return;
  store.set(KEY, null); store.set(SEEN, null); thread = []; clearInterval(poll); updateDot();
  form.reset(); show(1);
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (current() === 4) return sendReply();
  if (current() === 1) return next();
  const name = nameEl.value.trim();
  if (!msgEl.value.trim()) return err(2, "Please write a message.");
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true; btn.textContent = "Sending…";
  try {
    const r = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone: phoneEl.value.trim(), message: msgEl.value.trim(), website: form.elements.website.value }),
    });
    if (!r.ok) throw new Error();
    const data = await r.json().catch(() => ({}));
    if (data.token) {
      store.set(KEY, data.token); store.set(SEEN, null);
      thread = [{ id: 0, sender: "visitor", body: msgEl.value.trim(), createdAt: new Date().toISOString() }];
    }
    show(3);
  } catch {
    err(2, "Sorry, the message couldn't be sent. Please try again.");
  } finally {
    btn.disabled = false; btn.textContent = "Send";
  }
});

async function sendReply() {
  const text = replyEl.value.trim();
  if (!text) return err(4, "Please write a message.");
  const btn = card.querySelector("[data-reply]");
  btn.disabled = true; btn.textContent = "Sending…";
  try {
    const r = await fetch(`/api/contact/${encodeURIComponent(store.get(KEY) || "")}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error);
    replyEl.value = "";
    err(4, "");
    await loadThread();
  } catch (e) {
    err(4, e.message || "Sorry, the message couldn't be sent. Please try again.");
  } finally {
    btn.disabled = false; btn.textContent = "Send";
  }
}
card.querySelector("[data-reply]").addEventListener("click", sendReply);
replyEl.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); sendReply(); } });

// Check for new replies when the page loads so the button can show a badge.
loadThread();
