{
const B=[["창세기", "창", 50], ["출애굽기", "출", 40], ["레위기", "레", 27], ["민수기", "민", 36], ["신명기", "신", 34], ["여호수아기", "수", 24], ["사사기", "삿", 21], ["룻기", "룻", 4], ["사무엘기상", "삼상", 31], ["사무엘기하", "삼하", 24], ["열왕기상", "왕상", 22], ["열왕기하", "왕하", 25], ["역대기상", "대상", 29], ["역대기하", "대하", 36], ["에스라기", "스", 10], ["느헤미야기", "느", 13], ["에스더기", "에", 10], ["욥기", "욥", 42], ["시편", "시", 150], ["잠언", "잠", 31], ["전도서", "전", 12], ["아가", "아", 8], ["이사야서", "사", 66], ["예레미야서", "렘", 52], ["예레미야애가", "애", 5], ["에스겔서", "겔", 48], ["다니엘서", "단", 12], ["호세아서", "호", 14], ["요엘서", "욜", 3], ["아모스서", "암", 9], ["오바댜서", "옵", 1], ["요나서", "욘", 4], ["미가서", "미", 7], ["나훔서", "나", 3], ["하박국서", "합", 3], ["스바냐", "습", 3], ["학개서", "학", 2], ["스가랴서", "슥", 14], ["말라기서", "말", 4], ["마태복음", "마", 28], ["마가복음", "막", 16], ["누가복음", "눅", 24], ["요한복음", "요", 21], ["사도행전", "행", 28], ["로마서", "롬", 16], ["고린도전서", "고전", 16], ["고린도후서", "고후", 13], ["갈라디아서", "갈", 6], ["에베소서", "엡", 6], ["빌립보서", "빌", 4], ["골로새서", "골", 4], ["데살로니가전서", "살전", 5], ["데살로니가후서", "살후", 3], ["디모데전서", "딤전", 6], ["디모데후서", "딤후", 4], ["디도서", "딛", 3], ["빌레몬서", "몬", 1], ["히브리서", "히", 13], ["야고보서", "약", 5], ["베드로전서", "벧전", 5], ["베드로후서", "벧후", 3], ["요한일서", "요일", 5], ["요한이서", "요이", 1], ["요한삼서", "요삼", 1], ["유다서", "유", 1], ["요한계시록", "계", 22]];
const G=[['구약',[['율법서',1,5],['역사서',6,17],['시가서',18,22],['대신언서',23,27],['소신언서',28,39]]],['신약',[['복음서와 사도행전',40,44],['바울의 서신',45,58],['공동 서신',59,65],['예언서',66,66]]]];
const TOTAL=B.reduce((n,x)=>n+x[2],0);
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),name=b=>B[b-1][0],unit=b=>b===19?'편':'장';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast('저장하지 못했습니다. 핸드폰 저장 공간을 확인해 주세요.');return false}};
const S=Object.assign({fs:19,en:'0',no:'fold',th:'auto',lh:'1.85',ff:'serif',rate:1,at:''},get('rcv',{}));
const M=get('rcv-marks',{}),R=get('rcv-read',{});
const save=()=>put('rcv',S);
let tt;const toast=(t,act,fn)=>{const o=$('toast');o.textContent=t;if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{o.hidden=true;fn()};o.append(b)}o.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{o.hidden=true},act?9000:2600)};
const cache={},load=b=>cache[b]||(cache[b]=Lock.json('data/'+String(b).padStart(2,'0')+'.bin').catch(e=>{delete cache[b];throw e}));
const strip=h=>{const d=document.createElement('textarea');d.innerHTML=h.replace(/<br\/>/g,' ').replace(/<[^>]+>/g,'');return d.value.replace(/\s+/g,' ').trim()};
const vtext=v=>strip(v.t.filter(z=>z[0]==='k').map(z=>z[1].join(' ')).join(' '));

// ---- moving between screens; each history entry remembers its depth and scroll
let depth=history.state?.d||0,cur=null;const pos={};
const nav=(h,rep)=>{pos[depth]=scrollY;if(rep)history.replaceState({d:depth},'','#'+h);else history.pushState({d:++depth},'','#'+h);pos[depth]=0;route()};
const go=(b,c,v,rep)=>nav('b'+b+(c!=null?'-'+c:'')+(v?'-'+v:''),rep);
history.scrollRestoration='manual';
addEventListener('popstate',()=>{const h=location.hash;if(/^#k-/.test(h)&&Lock.norm(h.slice(3))!==Lock.norm(Lock.code)){location.reload();return}
 if(history.state==null){depth++;history.replaceState({d:depth},'',h);pos[depth]=0}else{depth=history.state.d}route(true)});
$('back').onclick=()=>{if(depth>0)history.back();else nav('home',true)};
const TABS={home:'home',chap:'home',read:'read',find:'find',mine:'mine',set:'set',install:'set'};
const show=(v,title)=>{for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!=='v-'+v;$('where').textContent=title;$('where').disabled=v!=='read';$('listen').hidden=v!=='read';$('back').hidden=v==='home'&&depth===0;
 for(const b of document.querySelectorAll('nav button'))b.dataset.go===TABS[v]?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');closeSheet();document.title=title+(v==='home'?'':' - 회복역 성경')};
document.querySelector('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;const g=b.dataset.go;if(g==='read')resume();else if(location.hash!=='#'+g)nav(g);else scrollTo(0,0)};
const resume=()=>{const m=S.at.split('-').map(Number);if(cur&&!$('v-read').hidden){scrollTo(0,0);return}m[0]&&B[m[0]-1]?nav('b'+m[0]+'-'+m[1]+(m[2]>1?'-'+m[2]+'r':'')):go(1,1)};
$('where').onclick=()=>{if(cur)go(cur[0])};
const label=a=>{const m=a.split('-').map(Number);return name(m[0])+' '+(m[1]?m[1]+unit(m[0])+(m[2]>1?' '+m[2]+'절':''):'소개')};

// ---- home and chapters
const cnt=b=>{let n=0;for(let c=1;c<=B[b-1][2];c++)if(R[b+'-'+c])n++;return n};
const home=()=>{cur=null;show('home','회복역 성경');Lock.mark();const n=Object.keys(R).length;$('prog').textContent=n?`1,189장 가운데 ${n.toLocaleString()}장을 읽으셨습니다`:'창세기부터 요한계시록까지 66권';
 $('go').textContent=S.at?'이어 읽기: '+label(S.at):'창세기 1장부터 읽기';
 $('books').innerHTML=G.map(([t,g])=>`<h2>${t}</h2>`+g.map(([n,a,z])=>`<h3>${n}</h3><div class="grid">`+B.slice(a-1,z).map((x,i)=>{const k=cnt(a+i);return`<button data-b="${a+i}">${x[0]}${k?`<small>${k===x[2]?'다 읽음':k+'/'+x[2]}</small>`:''}</button>`}).join('')+'</div>').join('')).join('')};
$('books').onclick=e=>{const b=e.target.closest('[data-b]');if(b){const n=+b.dataset.b;B[n-1][2]===1?go(n,1):go(n)}};
$('go').onclick=()=>resume();
const chap=b=>{cur=[b,null];show('chap',name(b));const at=S.at.split('-');$('chs').innerHTML=`<button class="full" data-c="0">${name(b)} 소개</button>`+Array.from({length:B[b-1][2]},(_,i)=>`<button data-c="${i+1}" class="${R[b+'-'+(i+1)]?'done ':''}${+at[0]===b&&+at[1]===i+1?'now':''}"${R[b+'-'+(i+1)]?` aria-label="${i+1}${unit(b)}, 읽음"`:''}>${i+1}</button>`).join('')};
$('chs').onclick=e=>{const b=e.target.closest('[data-c]');if(b)go(cur[0],+b.dataset.c)};

// ---- reading
const ab={};B.forEach((x,i)=>{ab[x[1]]=ab[x[0]]=i+1});B.forEach((x,i)=>{for(const k of[x[0].replace(/[기서]$/,''),x[0].replace(/기([상하])$/,'$1')])ab[k]??=i+1});
const groups=gs=>gs.map(g=>'<div class="g">'+g.map(([k,h])=>`<p class="${k}">${h}</p>`).join('')+'</div>').join('');
const note=(gs,lab)=>{if(!gs||!gs.length)return'';const t=(gs.flat().find(z=>z[0]==='t')||gs.flat().find(z=>strip(z[1]))||[])[1];let x=t?strip(t):'그림';if(x.length>70)x=x.slice(0,70)+'…';return`<details class="note"${S.no==='open'?' open':''}><summary><span>${lab} · ${esc(x)}</span></summary><div class="nb">${groups(gs)}</div></details>`};
const rx=new RegExp('(^|[^가-힣])('+B.map(x=>x[1]).sort((a,b)=>b.length-a.length).join('|')+')\\s?(\\d{1,3}):(\\d{1,3})','g');
const link=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode()){rx.lastIndex=0;if(!w.currentNode.parentElement.closest('a')&&rx.test(w.currentNode.data))L.push(w.currentNode)}
 for(const n of L){const f=document.createDocumentFragment();let p=0;for(const m of n.data.matchAll(rx)){const b=ab[m[2]];if(+m[3]<1||+m[3]>B[b-1][2])continue;const s=m.index+m[1].length;f.append(n.data.slice(p,s));const a=document.createElement('a');a.href='#b'+b+'-'+ +m[3]+'-'+ +m[4];a.textContent=m[0].slice(m[1].length);f.append(a);p=m.index+m[0].length}f.append(n.data.slice(p));n.replaceWith(f)}};
const paint=n=>{const el=$('v'+n);if(!el||!cur)return;const m=M[cur[0]+'-'+cur[1]+'-'+n]||{};m.c?el.dataset.c=m.c:delete el.dataset.c;el.classList.toggle('bm',!!m.b);el.querySelector('.my')?.remove();if(m.m){const p=document.createElement('p');p.className='my';p.innerHTML='<b>메모</b> '+esc(m.m);const nt=el.querySelector('.note');nt?nt.before(p):el.append(p)}};
const around=(b,c)=>[c>0?[b,c-1]:b>1?[b-1,B[b-2][2]]:null,c<B[b-1][2]?[b,c+1]:b<66?[b+1,0]:null];
const render=(b,c,d)=>{
 let h;
 if(c===0)h=`<h1>${name(b)} 소개</h1><div class="intro">`+d[0].intro.map(([k,x])=>`<p class="${k==='e'?'enl':k}">${x}</p>`).join('')+'</div>';
 else{const r=d[c];h=`<h1>${name(b)} ${c}${unit(b)}</h1>`+r.h.map(([k,x])=>`<p class="${k==='part'?'part':k==='e'?'enl':'sup'}">${x}</p>`).join('')+note(r.p,'이 '+unit(b)+'의 주석');
  h+=r.v.map(z=>(z.h||[]).map(x=>`<p class="acro">${x}</p>`).join('')+`<div class="v" id="v${z.n}" data-n="${z.n}"><b class="n">${z.n}</b>`+z.t.map(([k,l])=>l.map((x,i)=>k==='e'?`<p class="e" lang="en">${x}</p>`:`<p class="${i?'l':''}"><span class="k">${x}</span></p>`).join('')).join('')+note(z.a,'주석')+'</div>').join('')}
 $('read').innerHTML=h.replace(/src="(img\/[^"]+)"/g,'data-src="$1.bin"');Lock.pics($('read'));document.querySelectorAll('.nb,.intro').forEach(link);
 if(c)for(const v of d[c].v)if(M[b+'-'+c+'-'+v.n])paint(v.n);
 const[P,N]=around(b,c),lab=x=>(x[0]===b?'':name(x[0])+' ')+(x[1]?x[1]+unit(x[0]):'소개');
 for(const[i,x]of[['pv',P],['nx',N]]){$(i).hidden=!x;$(i).textContent=x?(i==='nx'?'다음: ':'')+lab(x):'';$(i).onclick=()=>go(...x,0,true)}
};
let tok=0;
async function route(popped){const t=++tok,h=location.hash.slice(1);if(speaking&&!/^b/.test(h))hush();
 const back=()=>{if(t===tok)scrollTo(0,popped?pos[depth]||0:0)};
 if(h==='find'){cur=null;show('find','찾기');if(!popped&&!$('sres').childElementCount)$('q').focus();return back()}
 if(h==='mine'){cur=null;show('mine','내 표시');await mine();return back()}
 if(h==='set'){cur=null;show('set','설정');return back()}
 if(h==='install'){cur=null;show('install','핸드폰에 설치하기');return back()}
 const m=/^b(\d+)(?:-(\d+))?(?:-(\d+)(r?))?$/.exec(h);
 if(!m||!B[m[1]-1]){home();return back()}
 const b=+m[1];if(m[2]==null){chap(b);return back()}
 const c=Math.min(+m[2],B[b-1][2]),v=+m[3]||0;cur=[b,c];show('read',name(b)+' '+(c?c+unit(b):'소개')+' ▾');$('where').setAttribute('aria-label',name(b)+' '+c+unit(b)+', 다른 장 고르기');
 const slow=setTimeout(()=>{if(t===tok){$('read').innerHTML='<p class="dim">불러오는 중…</p>';$('turn').hidden=true}},150);
 try{const d=await load(b);clearTimeout(slow);if(t!==tok)return;$('turn').hidden=false;render(b,c,d);
  if(popped&&pos[depth]!=null)back();else{const el=v&&$('v'+v);if(el){el.scrollIntoView();if(!m[4])el.classList.add('hit')}else scrollTo(0,0)}
  if(m[4])history.replaceState(history.state,'','#b'+b+'-'+c);
  S.at=b+'-'+c+(v?'-'+v:'');save();ends.observe($('turn'));const N=around(b,c)[1];if(N)load(N[0]).catch(()=>{})}
 catch(e){clearTimeout(slow);if(t===tok){$('turn').hidden=true;$('read').innerHTML='<p>본문을 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.</p><button class="act" id="again">다시 불러오기</button>';$('again').onclick=()=>route()}}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();nav(a.getAttribute('href').slice(1))}});
// a chapter counts as read once its end has been on screen, not just because it is short
let moved=false;const ends=new IntersectionObserver(es=>{if(es[0].isIntersecting&&cur&&cur[1]&&!$('v-read').hidden&&(moved||document.documentElement.scrollHeight<=innerHeight+80)){const k=cur[0]+'-'+cur[1];if(!R[k]){R[k]=1;put('rcv-read',R)}}});
let st;addEventListener('scroll',()=>{moved=true;clearTimeout(st);st=setTimeout(()=>{if(!cur||!cur[1]||$('v-read').hidden)return;const y=70;for(const v of document.querySelectorAll('#read .v'))if(v.getBoundingClientRect().bottom>y){S.at=cur[0]+'-'+cur[1]+'-'+v.dataset.n;save();break}},250)},{passive:true});
// swipe sideways to turn the chapter (the screen edge is left to the phone's own back gesture)
let sw=null;$('v-read').addEventListener('touchstart',e=>{const t=e.touches[0];sw=e.touches.length===1&&t.clientX>28&&t.clientX<innerWidth-28?[t.clientX,t.clientY,Date.now()]:null},{passive:true});
$('v-read').addEventListener('touchend',e=>{if(!sw||!cur)return;const t=e.changedTouches[0],dx=t.clientX-sw[0],dy=t.clientY-sw[1];if(Math.abs(dx)>80&&Math.abs(dy)<45&&Date.now()-sw[2]<600&&!String(getSelection())){const x=around(...cur)[dx<0?1:0];if(x)go(...x,0,true)}sw=null},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('zoom'))$('zoom').remove();else closeSheet()}if($('v-read').hidden||/INPUT|TEXTAREA/.test(e.target.tagName)||!cur)return;const x=e.key==='ArrowRight'?around(...cur)[1]:e.key==='ArrowLeft'?around(...cur)[0]:null;if(x)go(...x,0,true)});

// ---- choosing verses: highlight, bookmark, memo, copy, share
let sel=[];
const closeSheet=()=>{for(const v of document.querySelectorAll('.v.sel'))v.classList.remove('sel');sel=[];$('sheet').hidden=true;$('mbox').hidden=true};
const key=n=>cur[0]+'-'+cur[1]+'-'+n;
const ref=()=>{const s=[...sel].sort((a,b)=>a-b),o=[];for(const n of s){const l=o[o.length-1];l&&l[1]===n-1?l[1]=n:o.push([n,n])}return`${name(cur[0])} ${cur[1]}:`+o.map(([a,b])=>a===b?a:a+'-'+b).join(', ')};
const sheet=()=>{if(!sel.length)return closeSheet();$('sheet').hidden=false;$('sref').textContent=ref();const ms=sel.map(n=>M[key(n)]||{});for(const b of document.querySelectorAll('[data-hl]'))b.setAttribute('aria-pressed',!!b.dataset.hl&&ms.every(m=>m.c===b.dataset.hl));$('abm').setAttribute('aria-pressed',ms.every(m=>m.b));$('ame').hidden=false;$('ame').disabled=false;$('mbox').hidden=true};
$('read').addEventListener('click',e=>{const im=e.target.closest('img');if(im&&im.src&&im.naturalWidth>300){zoom(im);return}if(e.target.closest('a,.note,button'))return;const v=e.target.closest('.v');if(!v){closeSheet();return}const n=+v.dataset.n;sel.includes(n)?sel=sel.filter(x=>x!==n):sel.push(n);v.classList.toggle('sel');v.classList.remove('hit');sheet();
 const r=v.getBoundingClientRect(),top=$('sheet').hidden?innerHeight:$('sheet').getBoundingClientRect().top;if(sel.includes(n)&&r.bottom>top)scrollBy({top:Math.min(r.bottom-top+12,r.top-70)})});
const upd=fn=>{for(const n of sel){const k=key(n),m=Object.assign({},M[k]);fn(m);m.t=Date.now();if(m.c||m.b||m.m)M[k]=m;else delete M[k];paint(n)}return put('rcv-marks',M)};
document.querySelector('.hl').onclick=e=>{const b=e.target.closest('[data-hl]');if(!b)return;upd(m=>{b.dataset.hl?m.c=b.dataset.hl:delete m.c});closeSheet()};
$('abm').onclick=()=>{const on=!sel.every(n=>M[key(n)]?.b);if(upd(m=>{on?m.b=1:delete m.b}))toast(on?'책갈피를 꽂았습니다':'책갈피를 뺐습니다');closeSheet()};
$('ame').onclick=()=>{sel=[Math.min(...sel)];for(const v of document.querySelectorAll('.v.sel'))v.classList.toggle('sel',+v.dataset.n===sel[0]);$('sref').textContent=ref();$('memo').value=M[key(sel[0])]?.m||'';$('mbox').hidden=false;$('memo').focus()};
$('msave').onclick=()=>{const t=$('memo').value.trim();if(upd(m=>{t?m.m=t:delete m.m}))toast(t?'메모를 저장했습니다':'메모를 지웠습니다');closeSheet()};
const picked=async()=>{const d=await load(cur[0]),s=[...sel].sort((a,b)=>a-b);return s.map(n=>(s.length>1?n+' ':'')+vtext(d[cur[1]].v[n-1])).join('\n')+'\n('+ref()+', 회복역)'};
const copy=async t=>{try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok)return toast('복사하지 못했습니다')}toast('복사했습니다')};
$('acp').onclick=async()=>{await copy(await picked());closeSheet()};
$('ash').onclick=async()=>{const t=await picked();if(navigator.share)try{await navigator.share({text:t})}catch(e){if(e.name!=='AbortError')await copy(t)}else await copy(t);closeSheet()};
$('sx').onclick=closeSheet;
const zoom=im=>{const z=document.createElement('div');z.id='zoom';z.className=im.naturalWidth<700?'wide':'';const c=document.createElement('img'),b=document.createElement('button');const cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;cv.getContext('2d').drawImage(im,0,0);c.src=cv.toDataURL('image/png');b.textContent='닫기';b.onclick=()=>z.remove();z.append(c,b);document.body.append(z);b.focus()};

// ---- my marks
let mt='all';const byRef=(a,b)=>{a=a.split('-');b=b.split('-');return a[0]-b[0]||a[1]-b[1]||a[2]-b[2]};
const mine=async()=>{const T=[['all','모두',()=>true],['c','형광펜',m=>m.c],['b','책갈피',m=>m.b],['m','메모',m=>m.m]];$('mtab').innerHTML=T.map(([k,l])=>`<button data-m="${k}" aria-pressed="${mt===k}">${l}</button>`).join('');
 const f=T.find(x=>x[0]===mt)[2],ks=Object.keys(M).filter(k=>f(M[k])).sort(byRef);if(!ks.length){$('mlist').innerHTML='<p>아직 표시가 없습니다. 성경을 읽다가 절을 누르면 형광펜, 책갈피, 메모를 남길 수 있습니다.</p>';return}
 const o=[];for(const k of ks){const[b,c,v]=k.split('-').map(Number);let t='';try{t=vtext((await load(b))[c].v[v-1])}catch(e){}const m=M[k];o.push(`<button class="res" data-g="${k}"${m.c?` data-c="${m.c}"`:''}><b>${name(b)} ${c}:${v}${m.b?' · 책갈피':''}</b><span>${esc(t)}</span>${m.m?`<i>메모: ${esc(m.m)}</i>`:''}</button>`)}$('mlist').innerHTML=o.join('')};
$('mtab').onclick=e=>{const b=e.target.closest('[data-m]');if(b){mt=b.dataset.m;mine()}};
$('mlist').onclick=$('sres').onclick=e=>{const b=e.target.closest('[data-g]');if(b)go(...b.dataset.g.split('-').map(Number))};

// ---- find
let scope='all',sid=0,hits=[],shown=0,words=null;const plain={};
const scopes=()=>{$('scope').innerHTML=[['all','전체'],['old','구약'],['new','신약'],['note','주석']].map(([k,l])=>`<button type="button" data-s="${k}" aria-pressed="${scope===k}">${l}</button>`).join('')};scopes();
$('scope').onclick=e=>{const b=e.target.closest('[data-s]');if(b){scope=b.dataset.s;scopes();if($('q').value.trim())find()}};
const texts=async(b,nt)=>plain[b+nt]||(plain[b+nt]=(await load(b)).slice(1).flatMap(r=>(nt&&r.p?.length?[[b+'-'+r.c+'-0',strip(r.p.flat().map(z=>z[1]).join(' '))]]:[]).concat(r.v.flatMap(v=>nt?(v.a?.length?[[b+'-'+r.c+'-'+v.n,strip(v.a.flat().map(z=>z[1]).join(' '))]]:[]):[[b+'-'+r.c+'-'+v.n,vtext(v)]]))));
const more=()=>{const h=hits.slice(shown,shown+100).map(([k,t])=>{const p=k.split('-');if(scope==='note'){const i=Math.max(0,t.search(words[0])-40);t=(i?'…':'')+t.slice(i,i+160)+(t.length>i+160?'…':'')}let o='',l=0;for(const m of t.matchAll(new RegExp(words.map(w=>w.source).join('|'),'gi'))){if(!m[0])continue;o+=esc(t.slice(l,m.index))+'<mark>'+esc(m[0])+'</mark>';l=m.index+m[0].length}return`<button class="res" data-g="${k}"><b>${name(+p[0])} ${+p[2]?p[1]+':'+p[2]:p[1]+unit(+p[0])}</b><span>${o+esc(t.slice(l))}</span></button>`}).join('');shown+=100;$('sres').insertAdjacentHTML('beforeend',h);$('more').hidden=shown>=hits.length};
$('more').onclick=more;
const find=async()=>{const q=$('q').value.trim().replace(/\s+/g,' '),id=++sid;if(!q)return;
 const m=/^([가-힣]+)\s*(\d+)\s*(?:[:.장편\s]\s*(\d+)?)?\s*절?$/.exec(q),bk=ab[q]&&B.some(x=>x[0]===q)?ab[q]:0;if(m&&ab[m[1]])return go(ab[m[1]],Math.max(1,+m[2]),+m[3]||0);if(bk&&scope!=='note')return go(bk);
 $('q').blur();words=q.split(' ').map(w=>new RegExp([...w].map(c=>c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s?'),'i'));hits=[];shown=0;$('sres').innerHTML='';$('more').hidden=true;
 const[a,z]=scope==='old'?[1,39]:scope==='new'?[40,66]:[1,66],nt=scope==='note'?1:0;
 try{for(let b=a;b<=z;b++){$('smsg').textContent=`찾는 중… ${name(b)}`;const L=await texts(b,nt);if(id!==sid)return;for(const x of L)if(words.every(w=>w.test(x[1])))hits.push(x);}
  if(hits.length)more();$('smsg').textContent=hits.length?`“${q}” ${hits.length.toLocaleString()}곳`:`“${q}”을(를) 찾지 못했습니다. 더 짧은 낱말로 찾아보세요.`}
 catch(e){if(id===sid)$('smsg').textContent='찾는 중에 문제가 생겼습니다. 다시 눌러 주세요.'}};
$('sform').onsubmit=e=>{e.preventDefault();find()};

// ---- listening
let speaking=null,wake=null;const syn=self.speechSynthesis,RT=[.8,1,1.2,1.5];
const hush=()=>{speaking=null;syn?.cancel();$('player').hidden=true;document.querySelector('.v.say')?.classList.remove('say');wake?.release?.().catch(()=>{});wake=null};
const speak=async(b,c,i)=>{const me=speaking={b,c,i};syn.cancel();$('player').hidden=false;$('ppause').textContent='잠시 멈춤';$('pslow').textContent='빠르기 '+S.rate;let d;try{d=await load(b)}catch(e){toast('본문을 불러오지 못했습니다');return hush()}if(speaking!==me)return;
 const r=d[c];if(!r||i>=r.v.length){const n=around(b,c)[1];if(!n)return hush();const[nb,nc]=[n[0],n[1]||1];if(cur&&cur[0]===b&&cur[1]===c)go(nb,nc,0,true);return speak(nb,nc,0)}
 const v=r.v[i];$('pnow').textContent=`${name(b)} ${c}:${v.n}`;document.querySelector('.v.say')?.classList.remove('say');if(cur&&cur[0]===b&&cur[1]===c){const el=$('v'+v.n);if(el){el.classList.add('say');const q=el.getBoundingClientRect();if(q.top<70||q.bottom>innerHeight-150)el.scrollIntoView({block:'center'})}}
 const u=new SpeechSynthesisUtterance(vtext(v));u.lang='ko-KR';u.rate=S.rate;const vo=syn.getVoices().find(x=>/^ko/i.test(x.lang));if(vo)u.voice=vo;u.onend=()=>{if(speaking===me)speak(b,c,i+1)};u.onerror=e=>{if(speaking===me&&!/interrupted|canceled/.test(e.error)){hush();toast('이 핸드폰에서 읽어 주기를 시작하지 못했습니다')}};me.u=u;syn.speak(u)};
$('listen').onclick=()=>{if(speaking)return hush();if(!syn||!self.SpeechSynthesisUtterance)return toast('이 브라우저는 읽어 주기를 지원하지 않습니다');if(!cur[1])return toast('장을 열고 눌러 주세요');const s=sel.length?Math.min(...sel):+(S.at.split('-')[2]||1);closeSheet();navigator.wakeLock?.request('screen').then(w=>{speaking?wake=w:w.release()}).catch(()=>{});speak(cur[0],cur[1],s-1)};
$('ppause').onclick=()=>{if(!speaking)return;const s=speaking;if(s.paused){speak(s.b,s.c,s.i)}else{speaking={...s,paused:true};syn.cancel();$('ppause').textContent='계속 듣기'}};
$('pslow').onclick=()=>{S.rate=RT[(RT.indexOf(S.rate)+1)%RT.length];save();$('pslow').textContent='빠르기 '+S.rate;if(speaking&&!speaking.paused)speak(speaking.b,speaking.c,speaking.i)};
$('pstop').onclick=hush;

// ---- settings
const O=[['영어 본문','en',[['0','숨김'],['1','보임']]],['주석','no',[['hide','숨김'],['fold','접기'],['open','펼침']]],['화면 밝기','th',[['auto','자동'],['light','밝게'],['dark','어둡게']]],['글꼴','ff',[['serif','명조'],['sans','고딕']]],['줄 간격','lh',[['1.6','좁게'],['1.85','보통'],['2.15','넓게']]]];
const dark=matchMedia('(prefers-color-scheme:dark)');
const opts=()=>{const r=document.documentElement;r.style.setProperty('--fs',S.fs+'px');r.style.setProperty('--lh',S.lh);r.style.setProperty('--read',`var(--${S.ff})`);r.dataset.theme=S.th==='auto'?dark.matches?'dark':'light':S.th;document.querySelector('meta[name=theme-color]').content=r.dataset.theme==='dark'?'#4a0e1c':'#6b1428';document.body.classList.toggle('noen',S.en!=='1');document.body.classList.toggle('nonote',S.no==='hide');$('fm').disabled=S.fs<=15;$('fp').disabled=S.fs>=34;
 $('opts').innerHTML=O.map(([t,k,o])=>`<div class="row"><span>${t}</span><div class="seg" role="group" aria-label="${t}">`+o.map(([v,l])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${l}</button>`).join('')+'</div></div>').join('')};
dark.addEventListener('change',opts);
$('opts').onclick=e=>{const b=e.target.closest('[data-k]');if(b){const{k,v}=b.dataset;S[k]=v;save();opts();document.querySelector(`[data-k="${k}"][data-v="${v}"]`).focus()}};
$('fm').onclick=()=>{S.fs=Math.max(15,S.fs-2);save();opts()};$('fp').onclick=()=>{S.fs=Math.min(34,S.fs+2);save();opts()};

// ---- installing and keeping a copy on the phone
const ua=navigator.userAgent,inapp=/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\/|; wv\)/i.test(ua);
if(!Lock.app){$('toinst').hidden=$('toinst2').hidden=false;$(inapp?'ikakao':Lock.ios?'iios':/Android/.test(ua)?'iand':'ipc').hidden=false}
$('toinst').onclick=$('toinst2').onclick=()=>nav('install');
$('icopy').onclick=()=>copy(location.href.split('#')[0]+'#k-'+Lock.code);
if(/KAKAOTALK/i.test(ua))$('iopen').hidden=false;
$('iopen').onclick=()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href.split('#')[0]+'#k-'+Lock.code)};
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('iadd').hidden=false;$('iman').hidden=true});
$('iadd').onclick=async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;$('iadd').hidden=true;$('iman').hidden=false};
addEventListener('appinstalled',()=>{$('toinst').hidden=$('toinst2').hidden=true;toast('설치했습니다. 홈 화면의 아이콘으로 열어 주세요.')});
const keep=()=>{const w=navigator.serviceWorker;if(!w)return;const say=t=>{$('save').textContent=t},had=!!w.controller;
 w.addEventListener('message',e=>{const d=e.data;say(d.fail?'저장이 중간에 멈췄습니다. 인터넷이 될 때 다시 열면 이어서 저장합니다.':d.ok?'66권이 모두 저장되어 인터넷 없이도 읽을 수 있습니다.':`인터넷 없이 읽도록 저장하는 중… ${Math.floor(d.done/d.all*100)}%`)});
 w.addEventListener('controllerchange',()=>{if(had)toast('앱이 새로워졌습니다.','새로 열기',()=>location.reload())});
 w.register('sw.js',{updateViaCache:'none'}).then(()=>w.ready).then(r=>{navigator.storage?.persist?.().catch(()=>{});r.active.postMessage('save-all')}).catch(()=>{})};

opts();
Lock.start().then(()=>{document.body.classList.remove('locked');$('icode').textContent=Lock.code;if(history.state==null)history.replaceState({d:0},'',/^#k-/.test(location.hash)?'#home':location.hash||'#home');route();keep()})
 .catch(()=>{$('gate').hidden=false;document.body.classList.add('locked');$('gform').hidden=true;$('gate').querySelector('h1').textContent='앱을 불러오지 못했습니다';$('gmsg').textContent='인터넷 연결을 확인하고 다시 열어 주세요.'});
}
