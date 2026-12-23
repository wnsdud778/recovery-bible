// Every Bible file is AES-GCM encrypted; the key comes from the invite code in the link.
const Lock=(()=>{
 const $=i=>document.getElementById(i),dec=new TextDecoder(),enc=new TextEncoder();
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 // iPhone keeps this page's own address, invite included, only when there is no manifest.
 if(!ios){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)}
 let key=null,code='',info=null;
 const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 const imp=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
 const open=(k,buf,name)=>crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12),additionalData:enc.encode(name)},k,buf.slice(12));
 const check=async k=>{try{return dec.decode(await open(k,un(info.test).buffer,'test'))==='ok'}catch(e){return false}};
 const keep=raw=>{try{localStorage.setItem('rcv-key',JSON.stringify({k:b64(raw),c:code}))}catch(e){}};
 const tryCode=async c=>{c=norm(c);if(c.length!==16)return false;
  const base=await crypto.subtle.importKey('raw',enc.encode(c),'PBKDF2',false,['deriveBits']);
  const raw=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:un(info.salt),iterations:info.iter},base,256),k=await imp(raw);
  if(!await check(k))return false;key=k;code=c.match(/.{4}/g).join('-');keep(raw);return true};
 return{ios,app,norm,
  async start(){
   info=await(await fetch('lock.json')).json();
   const m=/^#k-([a-zA-Z0-9-]+)$/.exec(location.hash);
   let s=null;try{s=JSON.parse(localStorage.getItem('rcv-key'))}catch(e){}
   if(m&&!(s&&norm(s.c||'')===norm(m[1]))&&await tryCode(m[1]))return;
   try{if(s){const k=await imp(un(s.k));if(await check(k)){key=k;code=s.c;return}}}catch(e){}
   if(m&&await tryCode(m[1]))return;
   if(m)$('gmsg').textContent='이 초대 링크는 더 이상 쓸 수 없습니다. 새 초대 링크를 받아 주세요.';
   document.body.classList.add('locked');$('gate').hidden=false;
   if(!info)throw 0;await new Promise(ok=>{$('gform').onsubmit=async e=>{e.preventDefault();$('gmsg').textContent='확인하는 중…';if(await tryCode($('gcode').value))ok();else $('gmsg').textContent='초대 번호가 맞지 않습니다. 다시 확인해 주세요.'}});
   $('gate').hidden=true;document.body.classList.remove('locked');
  },
  // On iPhone the home page carries the invite so the installed icon opens unlocked.
  mark(){if(ios&&!app&&code)history.replaceState(history.state,'','#k-'+code);else if(/^#k-/.test(location.hash))history.replaceState(history.state,'','#home')},
  get code(){return code},
  async read(name){const r=await fetch(name);if(!r.ok)throw Error(r.status);return open(key,await r.arrayBuffer(),name)},
  async json(name){return JSON.parse(dec.decode(await this.read(name)))},
  async pics(root){for(const i of root.querySelectorAll('img[data-src]')){try{const n=i.dataset.src,u=URL.createObjectURL(new Blob([await this.read(n)],{type:/jpg/.test(n)?'image/jpeg':'image/png'}));i.onload=()=>URL.revokeObjectURL(u);i.src=u}catch(e){i.alt='그림을 불러오지 못했습니다'}}}
 };
})();
