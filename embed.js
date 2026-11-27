/* ---------- EMBEDS: turn pasted links into players ---------- */
function embed(u){
  if(!safe(u)) return "";
  const x = new URL(u);
  if(x.hostname.endsWith("spotify.com")) return `<iframe src="https://open.spotify.com/embed${esc(x.pathname)}" height="152" loading="lazy" allow="encrypted-media" title="Spotify player"></iframe>`;
  const v = x.searchParams.get("v");
  if(x.hostname.endsWith("youtube.com") && v) return `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(v)}" height="220" loading="lazy" allowfullscreen title="YouTube player"></iframe>`;
  return "";
}
