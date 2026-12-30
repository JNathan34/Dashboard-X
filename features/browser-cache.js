// Best-effort data cache: IndexedDB keeps larger responses out of synchronous
// localStorage. User-authored dashboard data continues to use its existing keys.
let database;
const openDatabase = () => database ||= new Promise(resolve => {
  try {
    if (!globalThis.indexedDB) return resolve(null);
    const request = indexedDB.open('dashboard-cache', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('responses');
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); database = null; };
      resolve(db);
    };
    request.onerror = request.onblocked = () => { database = null; resolve(null); };
  } catch { resolve(null); }
});

async function transaction(mode, operation) {
  const db = await openDatabase();
  if (!db) return null;
  return new Promise(resolve => {
    try {
      const tx = db.transaction('responses', mode);
      const request = operation(tx.objectStore('responses'));
      tx.oncomplete = () => resolve(request.result ?? null);
      tx.onabort = tx.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}

export async function readWeatherCache(now = Date.now()) {
  const cached = await transaction('readonly', store => store.get('weather'));
  const age = now - cached?.savedAt;
  const weather = cached?.data?.current_weather;
  if (!Number.isFinite(age) || age < 0 || age > 24 * 60 * 60 * 1000
    || !Number.isFinite(weather?.temperature) || !Number.isFinite(weather?.weathercode)) return null;
  return cached;
}

export async function writeWeatherCache(data, source) {
  // A single bounded entry, never dashboard notes, tokens or chat histories.
  if (JSON.stringify(data).length > 350000) return;
  return transaction('readwrite', store => store.put({ savedAt: Date.now(), data, source }, 'weather'));
}

export async function clearWeatherCache() {
  return transaction('readwrite', store => store.delete('weather'));
}
