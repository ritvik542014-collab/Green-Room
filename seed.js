/* ---------- SAMPLE DATA (a tiny generated melody so demo tracks are playable) ---------- */
function makeWav(notes){
  const sr=8000, dur=.35, n=Math.floor(notes.length*sr*dur), buf=new ArrayBuffer(44+n*2), v=new DataView(buf);
  const w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
  w(0,"RIFF"); v.setUint32(4,36+n*2,true); w(8,"WAVEfmt "); v.setUint32(16,16,true); v.setUint16(20,1,true);
  v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true);
  w(36,"data"); v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++){ const t=i/sr, f=notes[Math.floor(t/dur)], env=1-(t%dur)/dur; v.setInt16(44+i*2, Math.sin(2*Math.PI*f*t)*env*9000, true); }
  return new Blob([buf],{type:"audio/wav"});
}
async function seed(){
  if((await all()).length) return;
  const tr = (title, notes) => ({title, blob:makeWav(notes), plays:0, likes:0});
  const now = Date.now();
  const data = [
    ["aarav-sethi","Aarav Sethi","Lead guitar","Rock","Chandigarh","Plays covers and originals. Looking for a drummer.",["Bookings","Collaborations"],[tr("Sample riff",[330,392,440,392,330,294])]],
    ["meher-kaur","Meher Kaur","Vocals","Folk","Amritsar","Folk songs in Punjabi and Hindi, recorded at home.",["Just sharing"],[tr("Morning song",[262,294,330,392,330,294]),tr("Evening song",[392,349,330,294,262,294])]],
    ["night-owls","The Night Owls","Jazz trio","Jazz","Jalandhar","Piano, bass and drums. Cafés and private events.",["Bookings"],[tr("Late set",[294,349,440,523,440,349])]],
    ["harman-gill","Harman Gill","Tabla","Folk","Patiala","Accompanist for singers and bands.",["Collaborations","Bookings"],[tr("Short loop",[196,196,262,196,220,262])]],
    ["simran-bajwa","Simran Bajwa","Violin","Classical","Chandigarh","Student of classical violin, just starting to share recordings.",["Just sharing"],[tr("Practice take",[440,494,523,587,523,494])]]
  ];
  const gigsFor = {
    "aarav-sethi":[[5,"The Garage Café, Chandigarh"],[19,"College fest, main stage"]],
    "night-owls":[[2,"Studio 9, Jalandhar"],[40,"Winter jazz night"]],
    "harman-gill":[[12,"Open mic, Patiala"]]
  };
  for(const [i,d] of data.entries())
    await save({id:d[0],name:d[1],role:d[2],genre:d[3],city:d[4],bio:d[5],open:d[6],links:{},tracks:d[7],created:now-i*86400000,
      gigs:(gigsFor[d[0]]||[]).map(([n,v]) => ({date:iso(now+n*864e5), venue:v}))});
}
