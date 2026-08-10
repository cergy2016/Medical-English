const DB_NAME = 'DreamSpeakAudioDB';
const DB_VERSION = 1;
const STORE_NAME = 'audioFiles';

let dbInstance: IDBDatabase | null = null;

export function initDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (dbInstance) return resolve(dbInstance);
    if (typeof indexedDB === 'undefined') return resolve(null);

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e: IDBVersionChangeEvent) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = (e: Event) => {
      dbInstance = (e.target as IDBOpenDBRequest).result;
      resolve(dbInstance);
    };

    request.onerror = () => resolve(null);
  });
}

export async function saveAudioToDB(key: string, file: File): Promise<void> {
  const db = await initDB();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction([STORE_NAME], 'readwrite');
    tx.objectStore(STORE_NAME).put(file, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function getAudioFromDB(key: string): Promise<File | null> {
  const db = await initDB();
  if (!db) return null;
  return new Promise((resolve) => {
    const tx = db.transaction([STORE_NAME], 'readonly');
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => resolve(null);
  });
}
