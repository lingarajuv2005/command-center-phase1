import {db} from './firebase.js';
import {COLS} from './config.js';
import {collection,getDocs,doc,setDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export async function exportBackup(uid){
 const data={};for(const id of Object.keys(COLS)){const s=await getDocs(collection(db,'users',uid,id));data[id]=s.docs.map(d=>({id:d.id,...d.data()}))}
 const b={app:'command-center',version:1,date:new Date().toISOString(),data};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(b,null,2)],{type:'application/json'}));
 a.download='command-center-backup-'+b.date.slice(0,10)+'.json';a.click();return 'Backup downloaded ('+b.date.slice(0,10)+')'}
export async function importBackup(uid,file){
 let b;try{b=JSON.parse(await file.text())}catch(e){return 'Not a valid JSON file'}
 if(b.app!=='command-center'||b.version!==1||typeof b.data!=='object'||!b.data)return 'Not a Command Center backup';
 let n=0;for(const id in b.data){if(!COLS[id]||!Array.isArray(b.data[id]))return 'Invalid section in backup: '+id;
  if(b.data[id].some(r=>!/^[\w-]{1,64}$/.test(r.id)))return 'Invalid record id in '+id;n+=b.data[id].length}
 if(localStorage.lastImport===b.date&&!confirm('This exact backup was already imported. Import again?'))return 'Cancelled';
 if(!confirm('Backup dated '+new Date(b.date).toLocaleString()+' has '+n+' records. Records with the same ID will be overwritten. Continue?'))return 'Cancelled';
 for(const id in b.data)for(const r of b.data[id]){const {id:rid,...rest}=r;await setDoc(doc(db,'users',uid,id,rid),rest)}
 localStorage.lastImport=b.date;return 'Restored '+n+' records'}
