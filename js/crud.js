// Generic add / edit / delete / search screen driven by config.js.
import {db} from './firebase.js';
import {collection,doc,onSnapshot,setDoc,deleteDoc,getDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {COLS} from './config.js';
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let unsubs=[];
export const track=u=>unsubs.push(u);
export const stopAll=()=>{unsubs.forEach(u=>u());unsubs=[]};
const emit=d=>dispatchEvent(new CustomEvent('sync',{detail:d}));
const field=(f,v)=>{const n='name="'+f.k+'"',lab='<label>'+esc(f.l);
 if(f.t==='checkbox')return '<label class="chk"><input type="checkbox" '+n+(v?' checked':'')+'> '+esc(f.l)+'</label>';
 if(f.t==='textarea')return lab+'<textarea '+n+' rows="4">'+esc(v)+'</textarea></label>';
 if(f.t==='select')return lab+'<select '+n+'><option value=""></option>'+f.o.map(o=>'<option'+(o===v?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select></label>';
 return lab+'<input type="'+f.t+'" '+n+(f.req?' required':'')+' value="'+esc(v)+'"'+(f.t==='number'?' step="any"':'')+'></label>'};

export function mountCollection(root,uid,id){
 const cfg=COLS[id],col=collection(db,'users',uid,id),hasDone=cfg.fields.some(f=>f.k==='done');
 let items=[],q='',all=false;
 root.innerHTML='<section class="card"><div class="row"><h2>'+esc(cfg.name)+'</h2><button class="btn" data-add>+ Add</button></div><input class="search" placeholder="Search…">'+(cfg.hide?'<label class="chk"><input type="checkbox" class="all"> Show archived</label>':'')+'<p class="mu sum"></p><ul class="list"></ul></section><dialog></dialog>';
 const ul=root.querySelector('.list'),dlg=root.querySelector('dialog');
 const draw=()=>{
  const v=items.filter(x=>(all||!cfg.hide?.(x))&&JSON.stringify(x).toLowerCase().includes(q));
  v.sort(cfg.sort||((a,b)=>String(b.date||b.deadline||b.examDate||'').localeCompare(String(a.date||a.deadline||a.examDate||''))||(b.updatedAt||0)-(a.updatedAt||0)));
  root.querySelector('.sum').textContent=cfg.summary?cfg.summary(items):'';
  ul.innerHTML=v.map(x=>'<li data-id="'+x.id+'"><div><label class="chk">'+(hasDone?'<input type="checkbox" class="tg"'+(x.done?' checked':'')+'>':'')+'<b class="'+(x.done?'dn':'')+'">'+(x.pinned?'📌 ':'')+esc(x.title)+'</b></label><div class="mu">'+esc(cfg.meta.map(k=>x[k]).filter(Boolean).join(' · '))+' · Modified '+new Date(x.updatedAt||0).toLocaleDateString()+'</div></div><div><button class="btn ghost ed">Edit</button> <button class="btn ghost del">Delete</button></div></li>').join('')||'<li class="mu">Nothing here yet.</li>'};
 track(onSnapshot(col,{includeMetadataChanges:true},s=>{items=s.docs.map(d=>({id:d.id,...d.data()}));emit(s.metadata.hasPendingWrites?'syncing':s.metadata.fromCache?'cache':'synced');draw()},()=>emit('failed')));
 root.querySelector('.search').oninput=e=>{q=e.target.value.toLowerCase();draw()};
 const al=root.querySelector('.all');if(al)al.onchange=e=>{all=e.target.checked;draw()};
 root.querySelector('[data-add]').onclick=()=>form();
 ul.onclick=e=>{const li=e.target.closest('li[data-id]');if(!li)return;const it=items.find(x=>x.id===li.dataset.id),c=e.target.classList;
  if(c.contains('tg'))setDoc(doc(col,it.id),{done:e.target.checked,updatedAt:Date.now()},{merge:true}).catch(()=>emit('failed'));
  else if(c.contains('ed'))form(it);
  else if(c.contains('del')&&confirm('Delete this record?'))deleteDoc(doc(col,it.id)).catch(()=>emit('failed'))};
 function form(it){
  const rid=it?.id||doc(col).id;let base=it?.updatedAt||0,created=it?.createdAt;
  dlg.innerHTML='<form><h3>'+(it?'Edit':'Add')+' – '+esc(cfg.name)+'</h3>'+cfg.fields.map(f=>field(f,it?.[f.k])).join('')+'<p class="mu st"></p><div class="row"><button type="button" class="btn ghost cl">Close</button><button class="btn">Save</button></div></form>';
  const fm=dlg.querySelector('form'),st=fm.querySelector('.st');
  const read=()=>{const o={};for(const f of cfg.fields){const el=fm.elements[f.k];o[f.k]=f.t==='checkbox'?el.checked:f.t==='number'?(el.value===''?'':Number(el.value)):el.value.trim()}return o};
  const save=async()=>{const o=read();
   try{const r=await getDoc(doc(col,rid));if(r.exists()&&(r.data().updatedAt||0)>base&&!confirm('This record was changed (maybe on another device) after you opened it. Overwrite with your version?'))return false}catch(e){}
   const now=Date.now();base=now;created=created||now;
   setDoc(doc(col,rid),{...o,updatedAt:now,createdAt:created},{merge:true}).catch(()=>emit('failed'));return true};
  if(cfg.auto){let t;fm.oninput=()=>{clearTimeout(t);t=setTimeout(async()=>{if(read().title&&await save())st.textContent='Autosaved '+new Date().toLocaleTimeString()},800)}}
  fm.onsubmit=async e=>{e.preventDefault();if(await save())dlg.close()};
  fm.querySelector('.cl').onclick=()=>dlg.close();
  dlg.showModal()}}
