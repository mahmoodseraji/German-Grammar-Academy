// Grammar Academy owns its database and never opens or upgrades Deutsch Meister's DB.
export const DB_NAME = "GrammarAcademyDB";
export const DB_VERSION = 1;
export const STORE_PROGRESS = "lessonProgress";
export const STORE_SETTINGS = "settings";
export function openGrammarDatabase() {
 return new Promise((resolve,reject)=>{
  if(!("indexedDB" in globalThis)){reject(new Error("IndexedDB is not available in this browser."));return;}
  const request=indexedDB.open(DB_NAME,DB_VERSION);
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(STORE_PROGRESS))db.createObjectStore(STORE_PROGRESS,{keyPath:"lessonId"});if(!db.objectStoreNames.contains(STORE_SETTINGS))db.createObjectStore(STORE_SETTINGS,{keyPath:"key"});};
  request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error("Could not open Grammar Academy storage."));request.onblocked=()=>reject(new Error("Grammar Academy storage upgrade is blocked by another tab."));
 });
}
export async function saveLessonProgress(record){
 const db=await openGrammarDatabase();try{return await new Promise((resolve,reject)=>{const tx=db.transaction(STORE_PROGRESS,"readwrite");tx.objectStore(STORE_PROGRESS).put({lessonId:record.lessonId,level:record.level||"A1",completed:true,score:record.score,total:record.total,completedAt:record.completedAt||new Date().toISOString()});tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error||new Error("Could not save lesson progress."));tx.onabort=()=>reject(tx.error||new Error("Saving lesson progress was cancelled."));});}finally{db.close();}
}
export async function getAllLessonProgress(){
 const db=await openGrammarDatabase();try{return await new Promise((resolve,reject)=>{const tx=db.transaction(STORE_PROGRESS,"readonly");const request=tx.objectStore(STORE_PROGRESS).getAll();request.onsuccess=()=>resolve(request.result||[]);request.onerror=()=>reject(request.error||new Error("Could not read lesson progress."));});}finally{db.close();}
}