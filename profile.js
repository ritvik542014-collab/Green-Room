/* ---------- PROFILE PAGE (profile.html?id=...) ---------- */
function profile(m){
  if(!m){ app.innerHTML = `<p class="empty">Profile not found. <a href="index.html">Back to discover</a></p>`; return; }
  document.title = m.name + " – Greenroom";
  const liked = getLiked();
  const links = [["Spotify",m.links.spotify],["YouTube Music",m.links.ytm],["Other",m.links.other]].filter(l => safe(l[1]));
  app.innerHTML = `<a class="back" href="index.html">← Discover</a>
    <h1>${esc(m.name)}</h1>
    <div class="meta">${esc(m.role)} · ${esc(m.genre)} · ${esc(m.city)}</div>
    <p class="bio">${esc(m.bio)}</p>
    <div class="meta">Open to: ${esc(m.open.join(", ")||"nothing yet")}</div>
    <h2>Listen</h2>
    ${m.tracks.length ? m.tracks.map((t,i) => `
      <div class="track"><div class="tt">${esc(t.title)}
        <button class="like" data-i="${i}" ${liked.includes(m.id+":"+i)?"disabled":""}>♥ ${t.likes}</button></div>
        <audio controls preload="none" data-i="${i}" src="${URL.createObjectURL(t.blob)}"></audio></div>`).join("")
      : `<p class="empty">No tracks uploaded yet.</p>`}
    ${gigsIn(m).length ? `<h2>Upcoming gigs</h2>${gigsIn(m).map(g => `<div class="gig"><span>${fmt(g.date)}</span>${esc(g.venue)}</div>`).join("")}` : ""}
    ${links.length ? `<h2>Find them elsewhere</h2>${embed(m.links.spotify)}${embed(m.links.ytm)}
      <ul class="links">${links.map(l=>`<li><a href="${esc(l[1])}" target="_blank" rel="noopener">${l[0]}</a></li>`).join("")}</ul>` : ""}
    ${m.open.includes("Bookings") ? `<h2>Book ${esc(m.name)}</h2>
      <form id="book">
        <label>Your name<input required></label>
        <label>Event type<select><option>Wedding</option><option>College fest</option><option>Café or restaurant</option><option>Private party</option><option>Other</option></select></label>
        <label>Date<input type="date" required></label>
        <label>Message<textarea rows="3"></textarea></label>
        <button class="btn">Send enquiry</button>
      </form>` : ""}`;
}

/* ---------- EVENTS (delegation: one listener on #app handles everything inside it) ---------- */
app.addEventListener("click", async e => {
  const b = e.target.closest(".like"); if(!b) return;
  const id = profileId(), i = +b.dataset.i, m = await get(id);
  m.tracks[i].likes++; await save(m);
  const liked = getLiked(); liked.push(id+":"+i);
  try { localStorage.setItem("liked", JSON.stringify(liked)); } catch {}
  b.textContent = "♥ " + m.tracks[i].likes; b.disabled = true;
});
app.addEventListener("play", async e => {            // "play" doesn't bubble, so we listen in the capture phase
  const a = e.target; if(!a.matches("audio") || a.dataset.counted) return;
  a.dataset.counted = 1;                              // count one play per page view
  const m = await get(profileId()); m.tracks[+a.dataset.i].plays++; await save(m);
}, true);
app.addEventListener("submit", e => {
  e.preventDefault();
  if(e.target.id === "book"){ toast("Enquiry sent (demo: nothing is emailed)"); e.target.reset(); }
});

/* ---------- START ---------- */
seed().then(() => get(profileId())).then(profile).then(showPendingToast).catch(startupError);
