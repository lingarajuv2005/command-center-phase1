// import {auth,db} from './firebase.js';
// import {signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
// import {collection,onSnapshot} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// import {initAuth} from './auth.js';
// import {TABS,COLS} from './config.js';
// import {mountCollection,stopAll,track,esc} from './crud.js';
// // import {ensureUnlocked,isUnlocked,lockAll,minutes,changePin} from './pin.js';
// import {exportBackup,importBackup} from './backup.js';
// const $=s=>document.querySelector(s);
// let user=null,ws=localStorage.ws==='office'?'office':'personal',tab='home',sub=null,last=Date.now(),locking=false;
// document.documentElement.dataset.theme=localStorage.theme||'light';
// if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js');

// initAuth(async u=>{user=u;stopAll();//lockAll();$('#lock').hidden=true;$('#app').hidden=!u;if(u)await go(ws)});

// async function go(w){ws=w;localStorage.ws=w;tab='home';sub=null;stopAll();shell();//await ensureUnlocked(user.uid,w);
//                      last=Date.now();view()}
// function shell(){
//  $('#app').innerHTML='<header><b>⌘ Command Center</b><select id="ws"><option value="personal"'+(ws==='personal'?' selected':'')+'>Personal</option><option value="office"'+(ws==='office'?' selected':'')+'>Office</option></select><span id="sync" class="mu"></span><button class="btn ghost" id="out" title="'+esc(user.email)+'">Logout</button></header><nav>'+TABS[ws].map(t=>'<button data-t="'+t[0]+'"><span>'+t[2]+'</span>'+t[1]+'</button>').join('')+'</nav><main id="main"></main>';
//  $('#ws').onchange=e=>go(e.target.value);$('#out').onclick=()=>signOut(auth);
//  $('nav').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;sub=null;view()}};paintSync()}
// function view(){
//  stopAll();const t=TABS[ws].find(x=>x[0]===tab),m=$('#main');
//  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
//  if(tab==='home')return home(m);if(tab==='more')return more(m);
//  sub=sub||t[3][0];
//  m.innerHTML='<div class="pills">'+(t[3].length>1?t[3].map(id=>'<button class="btn '+(id===sub?'':'ghost')+'" data-sub="'+id+'">'+esc(COLS[id].name)+'</button>').join(''):'')+'</div><div id="box"></div>';
//  m.querySelector('.pills').onclick=e=>{const b=e.target.closest('[data-sub]');if(b){sub=b.dataset.sub;view()}};
//  mountCollection($('#box'),user.uid,sub)}
// function home(m){
//  const today=new Date().toLocaleDateString('en-CA'),ids=TABS[ws].flatMap(t=>t[3]),data={};
//  m.innerHTML='<section class="card"><h2>Welcome, '+esc(user.email.split('@')[0])+'</h2><p class="mu" id="clk"></p></section><div class="grid" id="cards"></div><section class="card" style="margin-top:14px"><h3>Quick actions</h3>'+TABS[ws].filter(t=>t[3].length).map(t=>'<button class="btn ghost" data-go="'+t[0]+'">'+t[2]+' '+t[1]+'</button>').join(' ')+'</section>';
//  const clk=()=>{const e=$('#clk');if(e)e.textContent=new Date().toLocaleString([],{dateStyle:'full',timeStyle:'short'})};clk();const iv=setInterval(clk,20000);track(()=>clearInterval(iv));
//  const paint=()=>{$('#cards').innerHTML=ids.map(id=>{const c=COLS[id],it=data[id]||[];let body=it.length+' records';
//   if(id.endsWith('_tasks')){const t=it.filter(x=>x.date===today&&!x.done);body=t.length+' pending today'+t.map(x=>'<br>• '+esc(x.title)).join('')}
//   if(c.summary)body=esc(c.summary(it));
//   if(id==='personal_duty'){const n=it.filter(x=>x.status==='Upcoming'&&x.date>=today).sort((a,b)=>a.date>b.date?1:-1)[0];body='Next duty: '+(n?esc(n.title+' – '+n.date+' '+(n.start||'')):'none scheduled')}
//   if(id==='office_notes')body='Recent: '+(it.filter(x=>!x.archived).sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,3).map(x=>esc(x.title)).join(', ')||'none');
//   return '<div class="card click" data-open="'+id+'"><h3>'+esc(c.name)+'</h3><p class="mu">'+body+'</p></div>'}).join('')};
//  ids.forEach(id=>track(onSnapshot(collection(db,'users',user.uid,id),s=>{data[id]=s.docs.map(d=>({id:d.id,...d.data()}));paint()})));paint();
//  m.onclick=e=>{const c=e.target.closest('[data-open],[data-go]');if(!c)return;
//   if(c.dataset.open){const t=TABS[ws].find(x=>x[3].includes(c.dataset.open));tab=t[0];sub=c.dataset.open}else{tab=c.dataset.go;sub=null}view()}}
// function more(m){
//  const pin=w=>'<div class="pin" data-w="'+w+'"><b>'+(w==='personal'?'Personal':'Office')+' PIN</b><input type="password" inputmode="numeric" maxlength="4" placeholder="Current PIN" class="o"><input type="password" inputmode="numeric" maxlength="4" placeholder="New PIN" class="n"><button class="btn ghost" data-pin>Change PIN</button> <span class="mu msg"></span></div>';
//  m.innerHTML='<section class="card"><h2>Settings</h2><label>Auto-lock after (minutes)<input id="al" type="number" min="1" max="120" value="'+minutes()+'"></label><label class="chk"><input id="dk" type="checkbox"'+(localStorage.theme==='dark'?' checked':'')+'> Dark mode</label></section><section class="card"><h2>Workspace PINs</h2>'+pin('personal')+pin('office')+'<p class="mu">PINs are convenience locks only. They are stored hashed in this browser, are not synced, and do not replace your login or Firestore rules.</p></section><section class="card"><h2>Backup, Restore & Export</h2><button class="btn" id="ex">Download JSON backup</button><p><input type="file" id="im" accept=".json"></p><p class="mu" id="bm"></p><p class="mu">Backups cover all text records. File attachments arrive in Phase 2.</p></section><section class="card"><h2>About</h2><p class="mu">Command Center v1 (Phase 1). Signed in as '+esc(user.email)+'.</p></section>';
//  $('#al').onchange=e=>localStorage.autolock=Math.max(1,+e.target.value||5);
//  $('#dk').onchange=e=>{localStorage.theme=e.target.checked?'dark':'light';document.documentElement.dataset.theme=localStorage.theme};
//  m.onclick=async e=>{if(e.target.dataset.pin!==undefined){const p=e.target.closest('.pin');p.querySelector('.msg').textContent=await changePin(user.uid,p.dataset.w,p.querySelector('.o').value,p.querySelector('.n').value)}};
//  $('#ex').onclick=async()=>{$('#bm').textContent=await exportBackup(user.uid)};
//  $('#im').onchange=async e=>{if(e.target.files[0])$('#bm').textContent=await importBackup(user.uid,e.target.files[0]);e.target.value=''}}
// const labels={syncing:'🔄 Syncing…',synced:'✅ Synced',failed:'⚠️ Sync failed'};let st='synced';
// function paintSync(){const e=$('#sync');if(e)e.textContent=!navigator.onLine?'📴 Offline':labels[st]||'🔄 Syncing…'}
// addEventListener('sync',e=>{st=e.detail==='cache'?'syncing':e.detail;paintSync()});addEventListener('online',paintSync);addEventListener('offline',paintSync);
// ['click','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>last=Date.now()));
// setInterval(async()=>{if(!user||locking||!isUnlocked(ws)||Date.now()-last<minutes()*60000)return;
//  locking=true;lockAll();stopAll();await ensureUnlocked(user.uid,ws);last=Date.now();view();locking=false},15000);


// --------------time 2 --------------------

// import {auth,db} from './firebase.js';
// import {signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
// import {collection,onSnapshot} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// import {initAuth} from './auth.js';
// import {TABS,COLS} from './config.js';
// import {mountCollection,stopAll,track,esc} from './crud.js';
// import {exportBackup,importBackup} from './backup.js';

// const $=s=>document.querySelector(s);

// let user=null,ws=localStorage.ws==='office'?'office':'personal',tab='home',sub=null;

// document.documentElement.dataset.theme=localStorage.theme||'light';

// if('serviceWorker' in navigator)
//   navigator.serviceWorker.register('service-worker.js');

// initAuth(async u=>{
//   user=u;
//   stopAll();
//   $('#lock').hidden=true;
//   $('#app').hidden=!u;
//   if(u)await go(ws);
// });

// async function go(w){
//   ws=w;
//   localStorage.ws=w;
//   tab='home';
//   sub=null;
//   stopAll();
//   shell();
//   view();
// }

// function shell(){
//   $('#app').innerHTML=
//     '<header><b>⌘ Command Center</b><select id="ws"><option value="personal"'+(ws==='personal'?' selected':'')+'>Personal</option><option value="office"'+(ws==='office'?' selected':'')+'>Office</option></select><span id="sync" class="mu"></span><button class="btn ghost" id="out" title="'+esc(user.email)+'">Logout</button></header><nav>'+
//     TABS[ws].map(t=>'<button data-t="'+t[0]+'"><span>'+t[2]+'</span>'+t[1]+'</button>').join('')+
//     '</nav><main id="main"></main>';

//   $('#ws').onchange=e=>go(e.target.value);
//   $('#out').onclick=()=>signOut(auth);

//   $('nav').onclick=e=>{
//     const b=e.target.closest('button');
//     if(b){
//       tab=b.dataset.t;
//       sub=null;
//       view();
//     }
//   };

//   paintSync();
// }

// function view(){
//   stopAll();

//   const t=TABS[ws].find(x=>x[0]===tab);
//   const m=$('#main');

//   document.querySelectorAll('nav button').forEach(b=>
//     b.classList.toggle('on',b.dataset.t===tab)
//   );

//   if(tab==='home')return home(m);
//   if(tab==='more')return more(m);

//   sub=sub||t[3][0];

//   m.innerHTML=
//     '<div class="pills">'+
//     (t[3].length>1?t[3].map(id=>
//       '<button class="btn '+(id===sub?'':'ghost')+'" data-sub="'+id+'">'+esc(COLS[id].name)+'</button>'
//     ).join(''):'')+
//     '</div><div id="box"></div>';

//   m.querySelector('.pills').onclick=e=>{
//     const b=e.target.closest('[data-sub]');
//     if(b){
//       sub=b.dataset.sub;
//       view();
//     }
//   };

//   mountCollection($('#box'),user.uid,sub);
// }

// function home(m){
//   const today=new Date().toLocaleDateString('en-CA');
//   const ids=TABS[ws].flatMap(t=>t[3]);
//   const data={};

//   m.innerHTML=
//     '<section class="card"><h2>Welcome, '+esc(user.email.split('@')[0])+'</h2><p class="mu" id="clk"></p></section>'+
//     '<div class="grid" id="cards"></div>'+
//     '<section class="card" style="margin-top:14px"><h3>Quick actions</h3>'+
//     TABS[ws].filter(t=>t[3].length).map(t=>
//       '<button class="btn ghost" data-go="'+t[0]+'">'+t[2]+' '+t[1]+'</button>'
//     ).join(' ')+
//     '</section>';

//   const clk=()=>{
//     const e=$('#clk');
//     if(e)e.textContent=new Date().toLocaleString([],{dateStyle:'full',timeStyle:'short'});
//   };

//   clk();

//   const iv=setInterval(clk,20000);
//   track(()=>clearInterval(iv));

//   const paint=()=>{
//     $('#cards').innerHTML=ids.map(id=>{
//       const c=COLS[id],it=data[id]||[];
//       let body=it.length+' records';

//       if(id.endsWith('_tasks')){
//         const t=it.filter(x=>x.date===today&&!x.done);
//         body=t.length+' pending today'+t.map(x=>'<br>• '+esc(x.title)).join('');
//       }

//       if(c.summary)body=esc(c.summary(it));

//       if(id==='personal_duty'){
//         const n=it.filter(x=>x.status==='Upcoming'&&x.date>=today)
//           .sort((a,b)=>a.date>b.date?1:-1)[0];

//         body='Next duty: '+(n?esc(n.title+' – '+n.date+' '+(n.start||'')):'none scheduled');
//       }

//       if(id==='office_notes'){
//         body='Recent: '+(
//           it.filter(x=>!x.archived)
//           .sort((a,b)=>b.updatedAt-a.updatedAt)
//           .slice(0,3)
//           .map(x=>esc(x.title))
//           .join(', ')||'none'
//         );
//       }

//       return '<div class="card click" data-open="'+id+'"><h3>'+esc(c.name)+'</h3><p class="mu">'+body+'</p></div>';
//     }).join('');
//   };

//   ids.forEach(id=>
//     track(onSnapshot(collection(db,'users',user.uid,id),s=>{
//       data[id]=s.docs.map(d=>({id:d.id,...d.data()}));
//       paint();
//     }))
//   );

//   paint();

//   m.onclick=e=>{
//     const c=e.target.closest('[data-open],[data-go]');
//     if(!c)return;

//     if(c.dataset.open){
//       const t=TABS[ws].find(x=>x[3].includes(c.dataset.open));
//       tab=t[0];
//       sub=c.dataset.open;
//     }else{
//       tab=c.dataset.go;
//       sub=null;
//     }

//     view();
//   };
// }

// function more(m){
//   m.innerHTML=
//     '<section class="card"><h2>Settings</h2>'+
//     '<label class="chk"><input id="dk" type="checkbox"'+
//     (localStorage.theme==='dark'?' checked':'')+'> Dark mode</label>'+
//     '</section>'+

//     '<section class="card"><h2>Backup, Restore & Export</h2>'+
//     '<button class="btn" id="ex">Download JSON backup</button>'+
//     '<p><input type="file" id="im" accept=".json"></p>'+
//     '<p class="mu" id="bm"></p>'+
//     '<p class="mu">Backups cover all text records. File attachments arrive in Phase 2.</p>'+
//     '</section>'+

//     '<section class="card"><h2>About</h2>'+
//     '<p class="mu">Command Center v1 (Phase 1). Signed in as '+esc(user.email)+'.</p>'+
//     '</section>';

//   $('#dk').onchange=e=>{
//     localStorage.theme=e.target.checked?'dark':'light';
//     document.documentElement.dataset.theme=localStorage.theme;
//   };

//   $('#ex').onclick=async()=>{
//     $('#bm').textContent=await exportBackup(user.uid);
//   };

//   $('#im').onchange=async e=>{
//     if(e.target.files[0])
//       $('#bm').textContent=await importBackup(user.uid,e.target.files[0]);

//     e.target.value='';
//   };
// }

// const labels={
//   syncing:'🔄 Syncing…',
//   synced:'✅ Synced',
//   failed:'⚠️ Sync failed'
// };

// let st='synced';

// function paintSync(){
//   const e=$('#sync');
//   if(e)e.textContent=!navigator.onLine?'📴 Offline':labels[st]||'🔄 Syncing…';
// }

// addEventListener('sync',e=>{
//   st=e.detail==='cache'?'syncing':e.detail;
//   paintSync();
// });

// addEventListener('online',paintSync);
// addEventListener('offline',paintSync);


// --------- time 3---------------




import {auth,db} from './firebase.js';
import {signOut} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {collection,onSnapshot} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {initAuth} from './auth.js';
import {TABS,COLS} from './config.js';
import {mountCollection,stopAll,track,esc} from './crud.js';
import {exportBackup,importBackup} from './backup.js';

const $=s=>document.querySelector(s);

let user=null;
let ws=localStorage.ws==='office'?'office':'personal';
let tab='home';
let sub=null;

document.documentElement.dataset.theme=localStorage.theme||'light';

if('serviceWorker' in navigator){
  navigator.serviceWorker.register('service-worker.js')
    .catch(e=>console.error('Service worker error:',e));
}

// Firebase authentication
initAuth(async u=>{
  user=u;
  stopAll();

  const lock=$('#lock');
  if(lock)lock.hidden=true;

  $('#app').hidden=!u;

  if(u)await go(ws);
});

// Workspace navigation
async function go(w){
  ws=w;
  localStorage.ws=w;
  tab='home';
  sub=null;

  stopAll();
  shell();
  view();
}

// Main application layout
function shell(){

  $('#app').innerHTML=
    '<header>'+
      '<b>⌘ Command Center</b>'+
      '<select id="ws">'+
        '<option value="personal"'+(ws==='personal'?' selected':'')+'>Personal</option>'+
        '<option value="office"'+(ws==='office'?' selected':'')+'>Office</option>'+
      '</select>'+
      '<span id="sync" class="mu"></span>'+
      '<button class="btn ghost" id="out" title="'+esc(user.email)+'">Logout</button>'+
    '</header>'+
    '<nav>'+
      TABS[ws].map(t=>
        '<button data-t="'+t[0]+'"><span>'+t[2]+'</span>'+t[1]+'</button>'
      ).join('')+
    '</nav>'+
    '<main id="main"></main>';

  $('#ws').onchange=e=>go(e.target.value);

  $('#out').onclick=()=>signOut(auth);

  $('nav').onclick=e=>{
    const b=e.target.closest('button');

    if(b){
      tab=b.dataset.t;
      sub=null;
      view();
    }
  };

  paintSync();
}

// Display selected tab
function view(){

  stopAll();

  const t=TABS[ws].find(x=>x[0]===tab);
  const m=$('#main');

  document.querySelectorAll('nav button').forEach(b=>
    b.classList.toggle('on',b.dataset.t===tab)
  );

  if(tab==='home')return home(m);
  if(tab==='more')return more(m);

  sub=sub||t[3][0];

  m.innerHTML=
    '<div class="pills">'+
      (t[3].length>1?
        t[3].map(id=>
          '<button class="btn '+(id===sub?'':'ghost')+'" data-sub="'+id+'">'+
          esc(COLS[id].name)+
          '</button>'
        ).join('')
      :'')+
    '</div>'+
    '<div id="box"></div>';

  m.querySelector('.pills').onclick=e=>{
    const b=e.target.closest('[data-sub]');

    if(b){
      sub=b.dataset.sub;
      view();
    }
  };

  mountCollection($('#box'),user.uid,sub);
}

// Local date helper: YYYY-MM-DD
function localDate(d=new Date()){
  const year=d.getFullYear();
  const month=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');

  return year+'-'+month+'-'+day;
}

// Dashboard with real-time Firestore updates
function home(m){

  const today=localDate();

  const ids=TABS[ws].flatMap(t=>t[3]);

  const data={};
  const errors={};

  m.innerHTML=
    '<section class="card">'+
      '<h2>Welcome, '+esc(user.email.split('@')[0])+'</h2>'+
      '<p class="mu" id="clk"></p>'+
    '</section>'+
    '<div class="grid" id="cards">'+
      '<p class="mu">Loading dashboard data…</p>'+
    '</div>'+
    '<section class="card" style="margin-top:14px">'+
      '<h3>Quick actions</h3>'+
      TABS[ws].filter(t=>t[3].length).map(t=>
        '<button class="btn ghost" data-go="'+t[0]+'">'+
          t[2]+' '+t[1]+
        '</button>'
      ).join(' ')+
    '</section>';

  const cards=m.querySelector('#cards');

  // Live clock
  const clk=()=>{
    const e=m.querySelector('#clk');

    if(e){
      e.textContent=new Date().toLocaleString([],{
        dateStyle:'full',
        timeStyle:'short'
      });
    }
  };

  clk();

  const iv=setInterval(clk,20000);
  track(()=>clearInterval(iv));

  // Render dashboard cards
  const paint=()=>{

    if(!cards)return;

    cards.innerHTML=ids.map(id=>{

      const c=COLS[id];
      const it=data[id]||[];

      let body=it.length+' records';

      // Daily tasks
      if(id.endsWith('_tasks')){

        const pending=it.filter(x=>
          x.date===today&&!x.done
        );

        body=pending.length+' pending today'+
          pending.map(x=>
            '<br>• '+esc(x.title)
          ).join('');
      }

      // Configured collection summaries
      if(c.summary){
        body=esc(c.summary(it));
      }

      // Civil Defence duties
      if(id==='personal_duty'){

        const n=it
          .filter(x=>
            x.status==='Upcoming'&&
            x.date>=today
          )
          .sort((a,b)=>
            String(a.date||'').localeCompare(String(b.date||''))
          )[0];

        body='Next duty: '+(
          n
            ?esc(n.title+' – '+n.date+' '+(n.start||''))
            :'none scheduled'
        );
      }

      // Office notes
      if(id==='office_notes'){

        const recent=it
          .filter(x=>!x.archived)
          .sort((a,b)=>
            (Number(b.pinned)||0)-(Number(a.pinned)||0)||
            (b.updatedAt||0)-(a.updatedAt||0)
          )
          .slice(0,3)
          .map(x=>esc(x.title));

        body='Recent: '+(recent.join(', ')||'none');
      }

      // Show individual collection errors
      if(errors[id]){
        body='Unable to load: '+esc(errors[id]);
      }

      return '<div class="card click" data-open="'+id+'">'+
        '<h3>'+esc(c.name)+'</h3>'+
        '<p class="mu">'+body+'</p>'+
      '</div>';

    }).join('')||'<p class="mu">No dashboard sections available.</p>';
  };

  // Subscribe to every collection in the current workspace
  ids.forEach(id=>{

    const unsubscribe=onSnapshot(
      collection(db,'users',user.uid,id),

      {includeMetadataChanges:true},

      snapshot=>{

        data[id]=snapshot.docs.map(d=>({
          id:d.id,
          ...d.data()
        }));

        delete errors[id];

        paint();

      },

      error=>{

        console.error(
          'Dashboard Firestore error:',
          id,
          error
        );

        errors[id]=error.code||error.message;

        paint();
      }
    );

    track(unsubscribe);
  });

  // Dashboard card navigation
  m.onclick=e=>{

    const c=e.target.closest('[data-open],[data-go]');

    if(!c)return;

    if(c.dataset.open){

      const t=TABS[ws].find(x=>
        x[3].includes(c.dataset.open)
      );

      if(!t)return;

      tab=t[0];
      sub=c.dataset.open;

    }else{

      tab=c.dataset.go;
      sub=null;
    }

    view();
  };
}

// More / Settings
function more(m){

  m.innerHTML=
    '<section class="card">'+
      '<h2>Settings</h2>'+
      '<label class="chk">'+
        '<input id="dk" type="checkbox"'+
        (localStorage.theme==='dark'?' checked':'')+
        '> Dark mode'+
      '</label>'+
    '</section>'+

    '<section class="card">'+
      '<h2>Backup, Restore & Export</h2>'+
      '<button class="btn" id="ex">Download JSON backup</button>'+
      '<p><input type="file" id="im" accept=".json"></p>'+
      '<p class="mu" id="bm"></p>'+
      '<p class="mu">Backups cover all text records. File attachments arrive in Phase 2.</p>'+
    '</section>'+

    '<section class="card">'+
      '<h2>About</h2>'+
      '<p class="mu">Command Center v1 (Phase 1). Signed in as '+
      esc(user.email)+'.</p>'+
    '</section>';

  // Dark mode
  $('#dk').onchange=e=>{

    localStorage.theme=e.target.checked?'dark':'light';

    document.documentElement.dataset.theme=localStorage.theme;
  };

  // Export backup
  $('#ex').onclick=async()=>{

    try{
      $('#bm').textContent=await exportBackup(user.uid);
    }catch(e){
      console.error('Backup error:',e);
      $('#bm').textContent='Backup failed: '+(e.code||e.message);
    }
  };

  // Import backup
  $('#im').onchange=async e=>{

    try{
      if(e.target.files[0]){
        $('#bm').textContent=await importBackup(
          user.uid,
          e.target.files[0]
        );
      }
    }catch(err){
      console.error('Restore error:',err);
      $('#bm').textContent='Restore failed: '+(err.code||err.message);
    }

    e.target.value='';
  };
}

// Firebase sync status
const labels={
  syncing:'🔄 Syncing…',
  synced:'✅ Synced',
  failed:'⚠️ Sync failed'
};

let st='synced';

function paintSync(){

  const e=$('#sync');

  if(!e)return;

  e.textContent=
    !navigator.onLine
      ?'📴 Offline'
      :labels[st]||'🔄 Syncing…';
}

addEventListener('sync',e=>{

  st=e.detail==='cache'?'syncing':e.detail;

  paintSync();
});

addEventListener('online',paintSync);
addEventListener('offline',paintSync);

