/* ---------- STORAGE: IndexedDB (can hold audio files, localStorage cannot) ---------- */
const DB = new Promise((res, rej) => {
  const r = indexedDB.open("greenroom2", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("m", {keyPath:"id"});
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});
// Keep the demo usable even if the browser blocks IndexedDB (for example,
// under restrictive file:// settings). The fallback lasts until this tab closes.
const memoryStore = new Map();
async function tx(mode, fn){
  try {
    const db = await DB;
    return await new Promise((res, rej) => {
      const t = db.transaction("m", mode), rq = fn(t.objectStore("m"));
      t.oncomplete = () => res(rq.result);
      t.onerror = () => rej(t.error || new Error("Database transaction failed"));
      t.onabort = () => rej(t.error || new Error("Database transaction was aborted"));
    });
  } catch (err) {
    console.warn("IndexedDB unavailable; using temporary in-memory storage.", err);
    const fallback = {
      getAll: () => ({result: [...memoryStore.values()]}),
      get: id => ({result: memoryStore.get(id)}),
      put: value => { memoryStore.set(value.id, value); return {result: value.id}; }
    };
    return fn(fallback).result;
  }
}
const all = () => tx("readonly", s => s.getAll());
const get = id => tx("readonly", s => s.get(id));
const save = m => tx("readwrite", s => s.put(m));
