/* ---------- HELPERS (shared by every page) ---------- */
const $ = id => document.getElementById(id);
const app = $("app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); // stops XSS
function toast(t){ const el=$("toast"); el.textContent=t; el.classList.add("on"); setTimeout(()=>el.classList.remove("on"),2200); }
const safe = u => { try { return /^https?:$/.test(new URL(u).protocol); } catch { return false; } }; // only http(s) links
const getLiked = () => { try { return JSON.parse(localStorage.getItem("liked")||"[]"); } catch { return []; } };
const iso = t => new Date(t - new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);   // timestamp -> "YYYY-MM-DD"
const fmt = d => new Date(d+"T00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"});  // "YYYY-MM-DD" -> "5 Dec"
const gigsIn = (m, days=3650) => (m.gigs||[])                                                      // upcoming gigs within N days, soonest first
  .filter(g => g.date >= iso(Date.now()) && g.date <= iso(Date.now()+days*864e5))
  .sort((a,b) => a.date.localeCompare(b.date));
const plays = m => m.tracks.reduce((a,t)=>a+t.plays,0);
const likes = m => m.tracks.reduce((a,t)=>a+t.likes,0);

/* Which musician is this page showing? profile.html?id=aarav-sethi */
const profileId = () => new URLSearchParams(location.search).get("id") || "";
const profileUrl = id => "profile.html?id=" + encodeURIComponent(id);

/* Shown after a redirect (e.g. join.html -> profile.html) */
function showPendingToast(){
  try {
    const t = sessionStorage.getItem("greenroom-toast");
    if(t){ sessionStorage.removeItem("greenroom-toast"); toast(t); }
  } catch {}
}

/* If anything fails on start-up, show a readable message instead of a blank page */
function startupError(err){
  console.error("Greenroom could not start:", err);
  app.innerHTML = `<h1>Greenroom couldn't start</h1>
    <p class="lead">The app hit a startup error. Try opening this file in a current version of Edge or Chrome, then refresh.</p>
    <p class="meta">${esc(err && err.message ? err.message : String(err))}</p>`;
}
