/* ---------- JOIN PAGE (join.html) ---------- */
$("join").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("err"), name = $("n").value.trim(), role = $("r").value.trim(), city = $("c").value.trim();
  const files = [...$("f").files].slice(0,3);
  if(!name || !role || !city){ err.textContent = "Enter your name, what you play and your city."; return; }
  if(files.some(f => f.size > 10*1024*1024)){ err.textContent = "Each song must be under 10 MB."; return; }
  err.textContent = "";
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") + "-" + Date.now().toString(36).slice(-3);
  await save({
    id, name, role, city, genre:$("ge").value, bio:$("b").value.trim(),
    open:[...document.querySelectorAll("[name=open]:checked")].map(c=>c.value),
    links:{spotify:$("sp").value.trim(), ytm:$("yt").value.trim(), other:$("ot").value.trim()},
    gigs:[1,2].map(i => ({date:$("g"+i+"d").value, venue:$("g"+i+"v").value.trim()})).filter(g => g.date && g.venue),
    tracks:files.map(f => ({title:f.name.replace(/\.[^.]+$/,""), blob:f, plays:0, likes:0})),
    created:Date.now()
  });
  try { sessionStorage.setItem("greenroom-toast", "Profile created"); } catch {}
  location.href = profileUrl(id);
});

/* make sure the sample musicians exist even if someone opens this page first */
seed().catch(startupError);
