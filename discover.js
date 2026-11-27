/* ---------- DISCOVER PAGE (index.html) ---------- */
function discover(ms){
  // fill the genre dropdown from the data
  const genres = [...new Set(ms.map(m=>m.genre))].sort();
  $("g").insertAdjacentHTML("beforeend", genres.map(g=>`<option>${esc(g)}</option>`).join(""));

  const draw = () => {
    const q=$("q").value.toLowerCase(), g=$("g").value, s=$("s").value, gm=$("gm").checked;
    const list = ms
      .filter(m => (!g||m.genre===g) && (!gm||gigsIn(m,30).length) && [m.name,m.role,m.city,m.genre].join(" ").toLowerCase().includes(q))
      .sort((a,b) => s==="plays" ? plays(b)-plays(a) : b.created-a.created);
    $("list").innerHTML = list.length ? list.map(m => `
      <a class="row" href="${profileUrl(m.id)}">
        <div><h3>${esc(m.name)}</h3>
        <div class="meta">${esc(m.role)} · ${esc(m.genre)} · ${esc(m.city)}</div>
        <div class="meta">Open to: ${esc(m.open.join(", ")||"nothing yet")}</div>${gigsIn(m,30)[0] ? `<div class="meta nextgig">Next gig: ${fmt(gigsIn(m,30)[0].date)} · ${esc(gigsIn(m,30)[0].venue)}</div>` : ""}</div>
        <div class="stats">${plays(m)} plays<br>${likes(m)} likes</div>
      </a>`).join("") : `<p class="empty">No one matches that yet. Try fewer words, or <a href="join.html">create a profile</a>.</p>`;
  };
  ["q","g","s","gm"].forEach(i => $(i).addEventListener("input", draw));
  draw();
}

/* ---------- START ---------- */
seed().then(all).then(discover).catch(startupError);
