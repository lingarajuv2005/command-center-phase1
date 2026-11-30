// Convenience PIN lock. Hashed (PBKDF2 + salt), stored in this browser only. NOT real security.
const K=(u,w)=>'pin_'+u+'_'+w,enc=new TextEncoder(),unlocked=new Set();
async function hash(pin,salt){const k=await crypto.subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveBits']);
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:150000,hash:'SHA-256'},k,256);return btoa(String.fromCharCode(...new Uint8Array(b)))}
const get=(u,w)=>JSON.parse(localStorage.getItem(K(u,w))||'null');
async function store(u,w,p){const s=crypto.randomUUID();localStorage.setItem(K(u,w),JSON.stringify({s,h:await hash(p,s)}))}
export const minutes=()=>+localStorage.autolock||5;
export const lockAll=()=>unlocked.clear();
export const isUnlocked=w=>unlocked.has(w);
export function ensureUnlocked(uid,w){
 if(unlocked.has(w))return Promise.resolve();
 const el=document.getElementById('lock'),rec=get(uid,w);el.hidden=false;
 const inp=p=>'<input type="password" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" required placeholder="'+p+'">';
 el.innerHTML='<form class="card login"><h2>'+(w==='personal'?'Personal':'Office')+' workspace</h2><p class="mu">'+(rec?'Enter your 4-digit PIN':'Create a 4-digit PIN for this workspace')+'</p>'+inp('PIN')+(rec?'':inp('Confirm PIN'))+'<p class="err"></p><button class="btn">'+(rec?'Unlock':'Set PIN')+'</button></form>';
 return new Promise(res=>{const fm=el.querySelector('form'),ins=fm.querySelectorAll('input'),err=fm.querySelector('.err');ins[0].focus();
  fm.onsubmit=async e=>{e.preventDefault();const p=ins[0].value;
   if(rec){if(await hash(p,rec.s)!==rec.h)return err.textContent='Wrong PIN'}
   else{if(p!==ins[1].value)return err.textContent='PINs do not match';await store(uid,w,p)}
   unlocked.add(w);el.hidden=true;res()}})}
export async function changePin(uid,w,oldP,newP){const rec=get(uid,w);
 if(rec&&await hash(oldP,rec.s)!==rec.h)return 'Wrong current PIN';
 if(!/^[0-9]{4}$/.test(newP))return 'New PIN must be 4 digits';
 await store(uid,w,newP);return 'PIN changed'}
