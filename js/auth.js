import {auth} from './firebase.js';
import {onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,setPersistence,browserLocalPersistence,browserSessionPersistence} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
export function initAuth(onUser){
 const box=document.getElementById('auth');
 box.innerHTML='<form class="card login"><h1>⌘ Command Center</h1><input id="em" type="email" placeholder="Email" required autocomplete="username"><input id="pw" type="password" placeholder="Password (min 6 characters)" minlength="6" autocomplete="current-password"><label class="chk"><input id="rm" type="checkbox" checked> Remember me</label><p class="err" id="msg"></p><button class="btn">Log in</button> <button type="button" class="btn ghost" data-a="up">Register</button> <button type="button" class="btn ghost" data-a="reset">Forgot password</button></form>';
 const msg=t=>box.querySelector('#msg').textContent=t;
 const run=async a=>{const em=box.querySelector('#em').value.trim(),pw=box.querySelector('#pw').value;
  try{if(!em)return msg('Enter your email first.');
   if(a==='reset'){await sendPasswordResetEmail(auth,em);return msg('Reset email sent. Check spam too.')}
   if(pw.length<6)return msg('Password must be at least 6 characters.');
   await setPersistence(auth,box.querySelector('#rm').checked?browserLocalPersistence:browserSessionPersistence);
   a==='up'?await createUserWithEmailAndPassword(auth,em,pw):await signInWithEmailAndPassword(auth,em,pw)}
  catch(e){msg('Failed: '+(e.code||e.message))}};
 box.querySelector('form').onsubmit=e=>{e.preventDefault();run('in')};
 box.onclick=e=>{const a=e.target.dataset.a;if(a)run(a)};
 onAuthStateChanged(auth,u=>{box.hidden=!!u;onUser(u)});
}
