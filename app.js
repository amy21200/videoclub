(()=>{"use strict";
const $=i=>document.getElementById(i),esc=window.esc,norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const G={ac:'Action',av:'Aventure',an:'Animation',co:'Comédie',cr:'Policier',dr:'Drame',fa:'Fantastique',hi:'Historique',ho:'Horreur',ro:'Romance',sf:'Science-fiction',th:'Thriller'};
const M={d:'Détente',r:'Pour rire',e:'Émouvant',i:'Intense',t:'Qui retourne le cerveau',s:'Sombre',g:'Grand spectacle',f:'En famille',l:'Contemplatif',x:'Complètement barré',w:'Solaire'};
const AX={cer:['Viscéral','Cérébral'],sol:['Sombre','Solaire'],ryt:['Contemplatif','Survolté'],bar:['Réaliste','Barré'],coe:['Cruel','Tendre'],nic:['Culte','Pépite']};
const E={d:'sol1 ryt-.3',r:'sol1 coe.3',e:'coe1.6',i:'ryt1 cer-.4',t:'cer2 bar.6',s:'sol-1.6 coe-1',g:'ryt.8 cer-.5',f:'sol.8 coe1',l:'ryt-1.9 cer.8',x:'bar2',w:'sol1.8',p:'nic3',ac:'ryt1 cer-.8',av:'ryt.5 sol.4',an:'bar.5',co:'sol.6',cr:'bar-.5 cer.3',dr:'bar-.7 cer.2 ryt-.3',fa:'bar1',hi:'bar-1',ho:'sol-1 coe-.8 cer-.4',ro:'coe1',sf:'bar.8 cer.4',th:'sol-.6 ryt.4'};
const parse=s=>Object.fromEntries([...String(s).matchAll(/([a-z]{3})(-?[\d.]+)/g)].map(m=>[m[1],+m[2]]));
for(const k in E)E[k]=parse(E[k]);
const clamp=(v,a=-2,b=2)=>Math.max(a,Math.min(b,v));
const vec=c=>{const v={cer:0,sol:0,ryt:0,bar:0,coe:0,nic:-1.2};for(const k of[...(c.g||[]),...(c.m||[])])for(const a in E[k])v[a]+=E[k][a];for(const a in v)v[a]=clamp(v[a]);return v};
const FR='Éric Toledano|Francis Veber|Alain|Michel Haz|Gérard Oury|Jean-Pierre J|Mathieu K|Luc Besson|Jacques Aud|Justine|Céline Sci|Éric Roch|Alexandra C|Fanny H|Alexandre A|Marjane'.split('|');
const C=RAW.map(l=>{const[t,y,k,n,g,m,a,d,o]=l.split('|');const c={id:norm(t),t,y:+y,k,n:+n,g:g.split(' '),m:m.split(' '),a,d,o:o||(FR.some(f=>a.startsWith(f))?'France':/Miyazaki|Shinkai|Isayama|Ohba|Arakawa|Oda$/.test(a)?'Japon':/Bong|Park|Yeon|Hwang/.test(a)?'Corée du Sud':'')};c.v=vec(c);return c}),byId=Object.fromEntries(C.map(c=>[c.id,c]));
const find=t=>byId[norm(t)];
const LS='trouve-film-v1',blank=()=>({type:'',g:{},m:[],len:'',era:'',favs:[],wish:'',land:'France',ex:0,ax:{},name:'',onb:0,qz:{},duels:0,ch:[]});
let P=blank(),S={},ai=[],tab='club',db=null,uid,touched=0,sample=null,pass=new Set,quizPick=null;
try{const o=JSON.parse(localStorage[LS]);P={...P,...o.P};if(P.ex)P={...blank(),land:P.land};S=o.S||{};ai=o.ai||[]}catch{}
const local=()=>{try{localStorage[LS]=JSON.stringify({P,S,ai})}catch{}};
let q=Promise.resolve(),tm;
const put=(id,v)=>{if(db)q=q.then(()=>db.doc(`data/users/${uid}/${id}`).set(v)).catch(()=>{})};
const saveP=()=>{touched=1;P.ex=0;local();clearTimeout(tm);tm=setTimeout(()=>put('profile',{P:JSON.stringify(P)}),600)};
const saveS=id=>{S[id].at=Date.now();local();put('t-'+id.slice(0,90),{j:JSON.stringify(S[id])})};
const get=id=>byId[id]||ai.find(x=>x.id===id)||S[id];
const buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

// ——— goûts ———
const learn=(v,w=1)=>{for(const a in v){if(!AX[a])continue;const x=P.ax[a]||[0,0];P.ax[a]=[x[0]+v[a]*w,x[1]+w]}};
const me=()=>{const u={};for(const a in AX){const[s,w]=P.ax[a]||[0,0];u[a]=w?clamp(s/(w+1.2)*1.25):0}return u};
const known=()=>Object.values(P.ax).reduce((n,x)=>n+Math.min(3,x[1]),0);
const sim=(u,v)=>{let s=0,w=0;for(const a in AX){const k=.35+Math.abs(u[a]);s+=k*(1-Math.abs(u[a]-v[a])/4);w+=k}return s/w};
function score(c,o={}){
 const u=o.u||me();if(!o.all&&(S[c.id]?.st||P.favs.some(f=>norm(f)===c.id)))return null;
 const type=o.type??P.type;if(type&&c.k!==type)return null;
 if(c.g.some(g=>P.g[g]===-1))return null;
 if(!o.free){if(P.era!==''&&(P.era==='0'?c.y>=1990:P.era==='1990'?c.y<1990||c.y>2009:c.y<2010))return null;const F=c.k==='F';if(P.len==='c'&&c.n>(F?104:35)||P.len==='l'&&c.n<(F?136:50))return null}
 const v=c.v||vec(c),L=Object.keys(P.g).filter(g=>P.g[g]===1),g=c.g.filter(x=>P.g[x]===1),m=c.m.filter(x=>P.m.includes(x));
 let s=0,w=0;const add=(x,k)=>{s+=x*k;w+=k};
 if(o.u||known())add(Math.pow(sim(u,v),1.6),o.u?6:1.5+known()*.18);
 if(L.length)add(Math.min(1,g.length*.45+(P.g[c.g[0]]===1?.3:0)),o.u?1.5:3);
 if(P.m.length)add(Math.min(1,m.length/Math.min(2,P.m.length)),o.u?.8:2);
 const like=[...P.favs.map(find),...Object.keys(S).filter(i=>S[i].st==='up').map(i=>byId[i])].filter(Boolean);let best=0,bf='';
 for(const f of like){const x=Math.min(1,c.g.filter(y=>f.g.includes(y)).length*.2+(c.g[0]===f.g[0]?.12:0)+Math.max(0,sim(f.v,v)-.7)*1.2+(f.a===c.a?.3:0));if(x>best){best=x;bf=f.t}}
 if(like.length)add(best,2.5);
 for(const i in S)if(S[i].st==='down'&&byId[i]&&byId[i].g[0]===c.g[0])s-=w*.03;
 const r=w?s/w:.5;let near='',nd=9;for(const a in AX){const d=Math.abs(u[a]-v[a]);if(Math.abs(u[a])>.5&&d<nd){nd=d;near=AX[a][u[a]>0?1:0]}}
 const why=best>.62?`Parce que tu aimes ${bf}`:[...g.map(x=>G[x]),...m.map(x=>M[x])].slice(0,3).join(' + ').toLowerCase()||(near?`Ton côté ${near.toLowerCase()}`:'');
 return{c,r,pct:w?Math.round(clamp(38+62*Math.pow(clamp(r,0,1),.8),40,99)):0,why};
}
const rank=o=>C.map(c=>score(c,o)).filter(Boolean).sort((a,b)=>b.r-a.r||hash(a.c.id+new Date().getDate())-hash(b.c.id+new Date().getDate()));
const pct=c=>score(c,{all:1,free:1,type:''})?.pct||0;
const NOTE={x:'Ne cherche pas à comprendre. Laisse-toi faire.',t:'Pose ton téléphone, sinon tu es perdu au bout de dix minutes.',l:'Prends ton temps. Une couverture, un thé, et rien d’autre.',s:'Pas un dimanche soir. Vraiment pas.',i:'Prévois de quoi serrer entre les mains.',e:'Mouchoirs à portée de main, je préviens.',r:'À voir à plusieurs, le fou rire est contagieux.',w:'Ça sent les vacances, même en novembre.',g:'Le plus grand écran de la maison, volume à fond.',f:'Pyjama pour tout le monde, petits et grands.',d:'Parfait quand ton cerveau a déjà fini sa journée.'};
const note=c=>{const k=['x','t','l','s','e','r','w','i','g','f','d'].find(k=>c.m?.includes(k));return(c.m?.includes('p')?'Presque personne ne me le loue. Quelle erreur. ':'')+(NOTE[k]||'Tu me diras ce que tu en as pensé.')};
const dur=c=>c.n?c.k==='S'?`épisodes de ${c.n} min`:`${c.n/60|0} h ${String(c.n%60).padStart(2,'0')}`:'';

const PERS=[
['Cerveau en surchauffe','cer2 bar1 sol-.5','eye','bl','Tu mets pause pour dessiner la chronologie au dos d’une enveloppe.'],
['Cœur de guimauve','coe2 sol1','heart','rd','Tu pleures au générique de début et tu l’assumes.'],
['Gremlin de minuit','sol-1.6 coe-1.5 ryt.8','ghost','li','Plus c’est noir, mieux tu dors. On ne pose pas de questions.'],
['Rêve au ralenti','ryt-2 cer1 coe.6','moon','bl','Un plan fixe de quatre minutes ? Enfin quelqu’un qui te comprend.'],
['Pile électrique','ryt2 cer-1.4 sol.4','bolt','bl','S’il ne se passe rien pendant trente secondes, tu refais la déco.'],
['Agent du chaos','bar2 sol.8 ryt.6','lips','rd','Ton film préféré ne se résume pas. Tu essaies quand même.'],
['Soleil de poche','sol2 coe.8 bar-.3','flower','ye','Tu choisis des films comme on choisit une terrasse.'],
['Rat de cinémathèque','nic2 cer.8 ryt-.8','popcorn','rd','Moins il y a de monde dans la salle, plus tu es content d’y être.'],
['Pieds sur terre','bar-2 cer.4 sol-.3','vhs','li','Les dragons, ça va cinq minutes. Toi, tu veux du vrai.']
].map(([n,v,c,s,d])=>({n,v:parse(v),c,s,d}));
const persona=u=>{const cos=v=>{let d=0,a=0,b=0;for(const k in AX){const x=u[k]||0,y=v[k]||0;d+=x*y;a+=x*x;b+=y*y}return a?d/Math.sqrt(a*b):0};return[...PERS].sort((a,b)=>cos(b.v)-cos(a.v))[0]};

const QZ=[
{id:'soir',t:'Ton vendredi soir',im:'pulp-fiction',q:[
 ['On sonne à 21 h. C’est qui ?',['Toute la bande, avec des chips','sol1.5 ryt1'],['Un inconnu avec une valise','cer1 sol-1 bar1'],['Le livreur. Enfin.','ryt-1 sol.5'],['Personne. J’ai coupé la sonnette.','ryt-1.5 nic1']],
 ['Ta tenue ?',['Paillettes, sans raison','bar1.5 sol1'],['Pyjama, depuis 17 h','ryt-1 coe1'],['Tout en noir','sol-1.5'],['Un déguisement complet','bar2 ryt1']],
 ['La soirée est réussie si…',['quelqu’un a pleuré de rire','sol2 coe.5'],['on a refait le monde','cer2 bar-.5'],['on a frôlé la catastrophe','ryt2 sol-.5'],['je me suis endormi heureux','coe1.5 ryt-1.5']]]},
{id:'mechant',t:'Quel méchant serais-tu ?',im:'the-dark-knight',q:[
 ['Ton repaire ?',['Un phare abandonné','ryt-1.5 sol-1'],['Un penthouse, vue à 360°','ryt1 cer1'],['Un parc d’attractions fermé','bar2 sol-.5'],['Chez ma mère','sol1 coe1']],
 ['Ton arme ?',['La patience','cer1.5 ryt-1'],['Un discours de dix minutes','cer1 sol.5'],['Une armée de pigeons','bar2 sol1'],['Le silence','sol-1.5 cer1']],
 ['Ton point faible ?',['Les chiens. Tous les chiens.','coe2'],['J’explique toujours mon plan','sol1 ryt.5'],['Je n’en ai pas','coe-2 sol-1'],['L’amour, malheureusement','coe1.5 sol-.5']]]},
{id:'valise',t:'Fais ta valise',im:'le-voyage-de-chihiro',q:[
 ['Tu pars où ?',['Une île sans réseau','ryt-1.5 sol1.5'],['Tokyo, sans plan','ryt1 bar1 nic1'],['Une planète inconnue','bar2 cer.5'],['Un village où tout le monde se tait','sol-1.5 cer1']],
 ['Tu y vas comment ?',['En train de nuit','ryt-1 cer.5'],['En voiture volée','ryt2'],['À pied, on verra','ryt-1 nic1 coe.5'],['Par une porte dans le placard','bar2']],
 ['Tu rapportes quoi ?',['Une histoire d’amour','coe2'],['Une cicatrice','ryt1.5 sol-1'],['Une recette','sol1.5 coe1'],['Une question sans réponse','cer2 sol-.5']]]},
{id:'obscur',t:'Ton côté obscur',im:'under-the-skin',q:[
 ['Tu trouves un carnet dans la rue.',['Je le lis d’une traite','ryt1 cer1'],['Je cherche à qui il est','coe1.5'],['J’écris dedans','bar1.5'],['Je fais demi-tour. Mauvais présage.','sol-1']],
 ['Ton rêve récurrent ?',['Je vole','sol1.5 bar1'],['Je cours et rien n’avance','ryt1 sol-1.5'],['Un couloir, une porte, un bruit','sol-2 cer1'],['Je dors très bien, merci','bar-1.5']],
 ['La vérité ou la paix ?',['La vérité, même moche','coe-1 cer1 bar-1'],['La paix, je t’en prie','coe1.5 sol1'],['Ni l’une ni l’autre, un gâteau','sol1.5 bar.8'],['La vérité, mais au tout dernier plan','cer2 ryt.5']]]},
{id:'frigo',t:'Dis-moi ton frigo',im:'the-bear',q:[
 ['Tu ouvres. Il y a quoi ?',['Un citron et de l’espoir','ryt-.5 nic1.5 sol-.3'],['Tout, rangé par couleur','cer1.5 bar-1'],['Les restes de trois fêtes','ryt1.5 sol1'],['Un truc qui a bougé','bar1.5 sol-1']],
 ['Ton plat signature ?',['Des coquillettes au beurre','coe1.5 nic-1.5'],['Une recette trouvée au bout du monde','nic2'],['Très, très pimenté','ryt2 coe-.5'],['Un gratin de mamie','coe2 bar-1']],
 ['Dernière bouchée : tu la donnes ?',['Toujours','coe2'],['Jamais de la vie','coe-1.5'],['Ça dépend à qui','cer1'],['On se bat pour','ryt1.5 sol.5']]]}];
const LAST=['Et tu as combien de temps ?',['Un film, une soirée, c’est réglé','F'],['Une série, je veux m’attacher','S'],['Surprends-moi','']];
const DV=[
 [{t:'Froid et psychologique',n:'on chuchote, il neige',v:'cer2 sol-1.2',c:'interstellar',s:'bl'},{t:'Chaud et chaotique',n:'il fait 38°, tout brûle',v:'bar1.4 sol1.8 ryt1',c:'furiosa',s:'rd'}],
 [{t:'Me faire pleurer',n:'j’ai acheté les mouchoirs',v:'coe2',c:'chihiro',s:'pk'},{t:'Me faire peur',n:'je laisse la lumière allumée',v:'sol-2 coe-1.5 ryt1',c:'alien',s:'rd'}],
 [{t:'Le grand classique',n:'tout le monde l’a vu sauf moi',v:'nic-2',c:'parrain',s:'ye'},{t:'Le truc introuvable',n:'le vendeur a souri',v:'nic2',c:'ghost',s:'bl'}],
 [{t:'Lent et beau',n:'chaque plan, un tableau',v:'ryt-2 cer.6',c:'totoro',s:'li'},{t:'À 200 à l’heure',n:'respire quand c’est fini',v:'ryt2 cer-.6',c:'marty',s:'rd'}],
 [{t:'La vraie vie',n:'comme mes voisins, en mieux filmé',v:'bar-2',c:'parasite',s:'ye'},{t:'N’importe quoi',n:'un pneu tueur ? je signe',v:'bar2',c:'ballons',s:'pk'}]];

// ——— composants ———
const jk=c=>jacket(c);
const seal=(c,n)=>{const s=S[c.id]?.st;return s?`<span class="seal ${s} ${n?'new':''}">${s==='todo'?I.tk:s==='up'?I.ok:''}${{todo:'À voir',up:'Adoré',down:'Bof'}[s]}</span>`:''};
// vignette : affiche, puis titre français, année et durée. o.bi : billet à talon perforé
const ticket=(c,o={})=>`<${o.tag||'button'} class="tk ${o.bi?'bi':''}" ${o.tag?'':`data-open="${esc(c.id)}"`}><div class="in">${jk(c)}<div class="stub"><span class="pc">${esc(c.t)}</span><span>${esc(o.sub||[c.y,c.k==='S'?'série':dur(c)].filter(Boolean).join(', '))}</span>${o.pct?`<span>${o.pct} % de match</span>`:''}</div></div>${seal(c)}</${o.tag||'button'}>`;
const GC={ac:'furiosa',av:'ballons',an:'totoro',co:'ghost',cr:'parrain',dr:'parasite',fa:'mononoke',hi:'peaky',ho:'donnie',ro:'amelie',sf:'interstellar',th:'heisenberg'};
const QC=[['pulp','pk'],['parrain','rd'],['ballons','bl'],['donnie','li'],['amelie','pk']],qc=z=>QC[QZ.indexOf(z)%5];
const mq=t=>`<div class="mq" aria-hidden="true"><div>${(t+'  ★  ').repeat(6)}</div></div>`;
const toast=t=>{$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),2100)};
const confetti=()=>{};
const CH={vhs:'Bienvenue au club',star:'Premier ticket',lips:'Premier duel',eye:'Premier quiz',heart:'Première claque',planet:'Trois pays visités',popcorn:'Cinq tickets',crown:'Tous les quiz faits',ghost:'Un film d’horreur au compteur',moon:'Une pépite dénichée'};
function charms(){const a=Object.keys(S).filter(i=>S[i].st),up=a.filter(i=>S[i].st==='up'),L=['vhs'];const c=a.map(get).filter(Boolean);
 if(a.length)L.push('star');if(P.duels)L.push('lips');if(Object.keys(P.qz).length)L.push('eye');if(up.length)L.push('heart');if(new Set(c.map(x=>x.o).filter(Boolean)).size>2)L.push('planet');if(a.length>4)L.push('popcorn');if(Object.keys(P.qz).length>=QZ.length)L.push('crown');if(c.some(x=>x.g?.includes('ho')))L.push('ghost');if(c.some(x=>x.m?.includes('p')))L.push('moon');
 const nw=L.filter(x=>!P.ch.includes(x));if(nw.length){const first=!P.ch.length;P.ch=[...new Set([...P.ch,...L])];saveP();if(!first)setTimeout(()=>toast('Nouveau charm : '+CH[nw[0]]),1500)}return P.ch}
function mark(id,st,el){const o=get(id);if(!o)return;const was=S[id]?.st,{c:_,v,...r}=o;S[id]={...r,...(S[id]?.rev?{rev:S[id].rev}:{}),st:was===st?'':st};
 if(was!==st&&byId[id]){if(st==='todo')learn(byId[id].v,.5);if(st==='up')learn(byId[id].v,1.4);if(st==='down'){const n={};for(const a in byId[id].v)n[a]=-byId[id].v[a]*.5;learn(n,.6)}saveP()}
 saveS(id);buzz(st==='todo'?[18,40,30]:25);charms();return S[id].st}

// réduit un titre dont un mot dépasse
const fitT=root=>root.querySelectorAll('h1,h2').forEach(h=>{let z=parseFloat(getComputedStyle(h).fontSize);while(h.scrollWidth>h.clientWidth+1&&z>20)h.style.fontSize=(z-=2)+'px'});

// ——— le club ———
let deck=[];
const nextDeck=()=>deck=rank().filter(x=>!pass.has(x.c.id)).slice(0,3);
function drawDeck(){nextDeck();const d=$('deck');if(!d)return;$('hero').className='hero s-'+tone(deck[0]?.c);
 if(!deck.length){d.innerHTML='<div style="padding:60px 10px;text-align:center"><h2>Rayon vide</h2><p style="margin:12px 0">Tes filtres sont trop serrés, ou tu as tout passé.</p><button class="b" data-go="gouts">Revoir mes goûts</button></div>';return}
 d.innerHTML=deck.map((x,i)=>`<div class="card" data-i="${i}" style="z-index:${9-i};opacity:${[1,.75,.45][i]};transform:translateY(${i*-20}px) scale(${1-i*.07})">${ticket(x.c,{tag:'div',bi:1,sub:x.why||dur(x.c)})}${i?'':(x.pct?ring(x.pct):'')+`<span class="hint y">À voir</span><span class="hint">Suivant</span>`}</div>`).reverse().join('');
 const t=d.querySelector('[data-i="0"]');let x0=null,dx=0,mv=0;const[ha,hb]=t.querySelectorAll('.hint');
 t.onpointerdown=e=>{x0=e.clientX;dx=mv=0;t.setPointerCapture(e.pointerId);t.style.transition='none'};
 t.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;mv=Math.max(mv,Math.abs(dx));t.style.transform=`translate(${dx}px,${Math.abs(dx)*.06}px) rotate(${dx*.05}deg)`;ha.style.opacity=clamp(dx/80,0,1);hb.style.opacity=clamp(-dx/80,0,1)};
 t.onpointerup=()=>{if(x0===null)return;x0=null;t.style.transition='';if(mv<7)return sheet(deck[0].c.id);if(dx>85)fly(1);else if(dx<-85)fly(-1);else{t.style.transform='none';ha.style.opacity=hb.style.opacity=0}};
 t.onpointercancel=()=>{x0=null;t.style.transition='';t.style.transform='none'}}
function fly(s){const t=$('deck').querySelector('[data-i="0"]'),x=deck[0];if(!t||!x||t.dataset.f)return;t.dataset.f=1;pass.add(x.c.id);
 if(s>0){mark(x.c.id,'todo');toast('Rangé dans tes tickets');t.querySelector('.tk').classList.add('tear');t.querySelector('.tk').insertAdjacentHTML('beforeend',seal(x.c,1))}else buzz(12);
 setTimeout(()=>{t.style.transition='transform .4s ease-in';t.style.transform=`translate(${s*520}px,-60px) rotate(${s*18}deg)`;setTimeout(()=>{drawDeck();bar()},300)},s>0?900:0)}
const strip=(a,o)=>`<div class="hs">${a.map(x=>ticket(x.c,{pct:x.pct,...o})).join('')}</div>`;
function club(){const R=rank({type:''}),pep=R.filter(x=>x.c.m.includes('p')).slice(0,10),ser=R.filter(x=>x.c.k==='S').slice(0,10),rev=Object.keys(S).filter(i=>S[i].rev),f=P.favs.map(find).filter(Boolean).at(-1),sm=f?C.filter(c=>c!==f&&!S[c.id]?.st).map(c=>({c,z:sim(f.v,c.v)+c.g.filter(g=>f.g.includes(g)).length*.12})).sort((a,b)=>b.z-a.z).slice(0,8).map(x=>({c:x.c,pct:pct(x.c)})):[];
 $('club').innerHTML=`<section class="hero s-pk" id="hero">${et('big')}<div class="top"><span class="logo">Vidéoclub</span><button class="me" data-go="gouts" aria-label="Mes goûts">${esc((P.name||'V')[0].toUpperCase())}</button></div><h1>Ce soir${P.name?', '+esc(P.name):''}</h1><p class="hw" style="margin-top:6px">à droite tu gardes, à gauche tu passes</p><div id="deck"></div><div class="act"><button class="b g" data-fly="-1">Passer</button><button class="b c" data-fly="1">${I.tk}Je le prends</button><button class="b g" data-go="gouts" aria-label="Filtres">${I.fl}</button></div></section>
${mq('Pépites du monde entier  ★  '+C.length+' films et séries en rayon  ★  100 % validé par le club  ★  À rembobiner avant retour')}
<section class="sec s-ye"><h2>Quel film <span class="nb">es-tu</span> ce soir ?</h2><p class="hw" style="margin-top:4px">quatre questions, un film ou LA série</p><div class="hs qs">${QZ.map(z=>`<button class="qz s-${qc(z)[1]}" data-quiz="${z.id}">${et()}${cut(qc(z)[0])}<h3>${z.t}<small>${P.qz[z.id]?'Refaire le quiz':'Commencer'}</small></h3></button>`).join('')}</div></section>
<section class="sec"><h2>Peu de gens les ont vus</h2>${strip(pep)}</section>
<section class="sec s-bl">${et("big")}<div><h2>Ton wrap est prêt</h2><p class="hw" style="margin-top:4px">tes charms, tes goûts, ta personnalité ciné</p><div class="charm" id="hc"></div><button class="b c full" data-go="wrap">Ouvrir mon wrap</button></div></section>
${sm.length?`<section class="sec s-pk"><h2>Parce que tu aimes ${esc(f.t)}</h2>${strip(sm)}</section>`:''}
<section class="sec s-li"><h2>Des séries pour s’attacher</h2>${strip(ser)}</section>
<section class="sec" id="vend" ${sample?'':'hidden'}><h2>Demande au vendeur</h2><p class="hw" style="margin:4px 0 16px">Si ce n’est pas en rayon, Claude va fouiller dans la réserve.</p><label for="wish">Ton envie</label><input id="wish" maxlength="300" value="${esc(P.wish)}" placeholder="Un polar coréen sous la pluie…" style="margin:8px 0 12px"><button class="b full" data-ask>Fouiller la réserve</button><p id="msg" role="status" class="hw" style="margin-top:12px"></p><div id="aib">${ai.length?`<div class="hs">${ai.map(c=>ticket(c,{sub:c.w||dur(c)})).join('')}</div>`:''}</div></section>
${rev.length?`<section class="sec s-rd"><h2>Tes avis au mur</h2><div class="hs">${rev.map(i=>`<button class="pol" data-open="${esc(i)}">${jk(get(i))}<p class="hw">${esc(S[i].rev)}</p></button>`).join('')}</div></section>`:''}
<div class="foot s-rd" aria-hidden="true"><p class="hw">be kind, rewind</p><b>Vidéo<br>club</b></div>`;
 drawDeck();homeCharm()}
let hcs;function homeCharm(){const el=$('hc');if(!el)return;hcs?.disconnect();hcs=new IntersectionObserver(e=>{if(!$('ov').hidden||tab!=='club')return;if(e[0].isIntersecting){if(!Charms.show(el,charms().slice(-4)))el.hidden=true}else Charms.stop()});hcs.observe(el)}

// ——— duel ———
let D;
function duel(){D={i:0,u:{},r:[]};const a=shuffle(DV).slice(0,4);D.r=[DV[0],...a.filter(x=>x!==DV[0]).slice(0,3)];D.log=[];round()}
function films(){const L=rank({u:D.u,free:1}).map(x=>x.c).filter(c=>POS[c.id]).slice(0,26),a=L[Math.random()*5|0]||C[0];const b=L.filter(c=>c!==a).sort((x,y)=>sim(a.v,x.v)-sim(a.v,y.v))[0]||C[1];return[a,b]}
function round(){const v=$('duel');v.classList.remove('drag');v.style.setProperty('--sp','50%');const n=D.i,isF=n>3;if(n>5)return match();
 const p=D.p=isF?films():D.r[n];
 const ta=isF?tone(p[0]):p[0].s,tb=isF?tone(p[1]):p[1].s,tb2=tb===ta?{rd:'ye',bl:'pk',ye:'bl',pk:'bl',li:'rd'}[ta]:tb;
 const h=(x,s)=>`<button class="half ${s} s-${s==='A'?ta:tb2}" data-pick="${s==='A'?0:1}">${et()}${isF?ticket(x,{tag:'div'}):cut(x.c)}<div class="cap"><h3 lang="fr" ${isF?'style="hyphens:none"':''}>${esc(x.t)}</h3><p class="hw">${esc(isF?`${x.y}, ${dur(x)}`:x.n)}</p></div></button>`;
 v.innerHTML=h(p[0],'A')+h(p[1],'B')+`<div class="dt"><h1>Pick your vibe.</h1><p class="hw">manche ${n+1} sur 6</p></div><button id="grip" aria-label="Glisser pour choisir">VS</button>`;
 v.querySelectorAll('.half').forEach((e,i)=>{e.animate([{transform:`translateX(${i?100:-100}%)`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.2,1.1,.3,1)'})});
 const g=$('grip');let on=0,s=50;g.onpointerdown=e=>{on=1;g.setPointerCapture(e.pointerId);v.classList.add('drag')};
 g.onpointermove=e=>{if(!on)return;const r=v.getBoundingClientRect();s=clamp((e.clientX-r.left)/r.width*100,8,92);v.style.setProperty('--sp',s+'%')};
 g.onpointerup=g.onpointercancel=()=>{if(!on)return;on=0;v.classList.remove('drag');if(s>66)pick(0);else if(s<34)pick(1);else v.style.setProperty('--sp','50%');s=50}}
function pick(i){if(D.busy)return;D.busy=1;const w=D.p[i],vv=w.id?w.v:parse(w.v);for(const a in vv)D.u[a]=(D.u[a]||0)+vv[a]*(w.id?.35:.8);learn(vv,.7);saveP();D.last=w.id?w:D.last;D.log.push(w.t);buzz(30);
 $('duel').style.setProperty('--sp',i?'0%':'100%');setTimeout(()=>{D.busy=0;D.i++;round()},620)}
function mix(u,k=.72){const m=me(),r={};for(const a in AX)r[a]=clamp((u[a]||0)*k+m[a]*(1-k));return r}
function match(){P.duels++;saveP();const u=mix(D.u),R=rank({u,free:1}),x=R[0]||{c:D.last||C[0],pct:80};charms();D.done=1;result($('duel'),x,{h:'It’s a match.',note:'Ton duel dit : '+D.log.slice(0,2).join(', ').toLowerCase()+'.',again:'<button class="b g full" data-redo>Rejouer le duel</button>'});confetti();buzz([30,50,60])}
function result(el,x,o){const c=x.c;el.innerHTML=`<div class="q s-${tone(c)}" style="height:100%;overflow:hidden auto;padding-bottom:${el.id==='duel'?'112px':'28px'}">${et('big')}<div style="margin-right:54px"><h1>${o.h}</h1><p class="hw" style="margin-top:6px">${esc(o.note)}</p></div><div style="position:relative;width:min(56vw,30vh,230px);margin:auto"><button class="tk" data-open="${esc(c.id)}" style="width:100%;animation:wi .7s var(--o)">${jk(c)}${seal(c)}</button><div style="position:absolute;right:-22px;top:-16px">${ring(x.pct)}</div></div><div><p class="meta">${c.k==='S'?'LA série':'LE film'}</p><h2 style="margin:2px 0 6px;font-size:28px">${esc(c.t)}</h2><p>${esc(c.d)}</p></div><button class="b c full" data-open="${esc(c.id)}">Voir la fiche</button>${o.again}</div>`;fitT(el)}

// ——— rayons ———
let rq='',rk='';
function shelves(){const F=C.filter(c=>(!rk||(rk==='p'?c.m.includes('p'):c.k===rk))&&(!rq||norm([c.t,c.a,c.o,c.g.map(g=>G[g]).join(' ')].join(' ')).includes(norm(rq))));
 if(!F.length)return`<div class="sec"><h2>Pas en rayon</h2><p class="hw" style="margin-top:8px">Essaie un autre titre, un pays ou un nom de cinéaste.</p></div>`;
 if(rq)return`<div class="shelf"><p class="hw">${F.length} ${F.length>1?'résultats':'résultat'}</p><div class="grid">${F.map(c=>ticket(c)).join('')}</div></div>`;
 return Object.entries(G).map(([k,t])=>{const a=F.filter(c=>c.g.includes(k)).sort((x,y)=>!!POS[y.id]-!!POS[x.id]);return a.length?`<div class="shelf s-${GT[k]}"><div><h2>${t}</h2><span class="tag">${a.length}</span></div><div class="hs">${a.map(c=>ticket(c)).join('')}</div></div>`:''}).join('')}
function rayons(){$('rayons').innerHTML=`<div class="find"><h1 style="margin-bottom:14px">Rayons</h1><label for="rq" hidden>Chercher</label><input id="rq" value="${esc(rq)}" placeholder="Titre, pays, cinéaste…" autocomplete="off" aria-label="Chercher un titre, un pays, un cinéaste"><div class="row" style="margin-top:10px;gap:8px" id="rks"></div></div><div id="sh"></div>`;rkd();$('rq').oninput=e=>{rq=e.target.value;$('sh').innerHTML=shelves()}}
const rkd=()=>{$('rks').innerHTML=[['','Tout'],['F','Films'],['S','Séries'],['p','Pépites']].map(([k,l])=>`<button class="ch ${rk===k?'on':''}" data-rk="${k}" aria-pressed="${rk===k}">${l}</button>`).join('');$('sh').innerHTML=shelves()};

// ——— tickets ———
let tt='todo';
function tickets(){const L=Object.keys(S).filter(i=>S[i].st&&(tt==='todo')===(S[i].st==='todo')).sort((a,b)=>S[b].at-S[a].at);const n=Object.values(S).filter(x=>x.st==='todo').length,c=charms();
 $('tickets').innerHTML=`<section class="sec" style="padding-top:calc(26px + var(--st))"><h1>Mes tickets</h1><div class="seg"><button data-tt="todo" class="${tt==='todo'?'on':''}">À voir (${n})</button><button data-tt="vu" class="${tt!=='todo'?'on':''}">Déjà vus</button></div>${tt==='todo'&&n>1?'<button class="b w full" data-hasard>Tirer un ticket au hasard</button>':''}${L.map(i=>{const c=get(i);return`<div class="wbil"><button class="bil" data-open="${esc(i)}">${jk(c)}<div><h3>${esc(c.t)}</h3><span class="meta">${esc([c.y,dur(c)].filter(Boolean).join(', '))}</span><span class="meta">${esc(c.a)}</span></div>${seal(c)}</button></div>`}).join('')||`<div style="text-align:center;padding:50px 10px"><h2>${tt==='todo'?'La salle est vide':'Rien de vu pour l’instant'}</h2><p class="hw" style="margin:8px 0 20px">${tt==='todo'?'Prends un ticket au club, ou laisse un duel choisir.':'Note un film que tu as vu, je m’adapte.'}</p><button class="b" data-tab="duel">Lancer un duel</button></div>`}</section>
<section class="sec"><h2>Tes charms, ${c.length} sur ${Object.keys(CH).length}</h2><div class="row" style="margin-top:14px">${Object.entries(CH).map(([k,l])=>`<span class="ch s" style="${c.includes(k)?'background:var(--k);color:var(--cr)':'color:var(--mu)'}">${l}</span>`).join('')}</div></section>`}

// ——— fiches et feuilles ———
let back=[];
function open(html,cls='',anim=1){const o=$('ov');Charms.stop();o.hidden=false;o.className='ov '+cls;if(!anim)o.style.animation='none';else o.style.animation='';o.innerHTML=html;o.scrollTop=0;fitT(o)}
function close(){clearTimeout(W.t);cancelAnimationFrame(W.r);Charms.stop();const o=$('ov');if(o.hidden)return false;o.classList.add('bye');setTimeout(()=>{o.hidden=true;o.innerHTML='';draw(1)},230);return true}
const X='<div class="xw"><button class="ic x" data-x aria-label="Fermer">'+I.x+'</button></div>';
function sheet(id,anim=1){const c=get(id);if(!c)return;const p=c.v?pct(c):0,st=S[id]?.st;
 const near=c.v?C.filter(x=>x!==c&&!S[x.id]?.st).map(x=>({c:x,z:sim(c.v,x.v)+x.g.filter(y=>c.g.includes(y)).length*.13})).sort((a,b)=>b.z-a.z).slice(0,6):[];
 const po=POS[c.id];open(`${X}<div class="fh s-${tone(c)}">${et('big')}<div id="ft">${ticket(c,{tag:'div',bi:1,sub:[dur(c),c.o].filter(Boolean).join(', ')})}</div></div>
<div class="bd"><div style="display:flex;gap:14px;align-items:flex-start;justify-content:space-between"><div><h1 style="font-size:${c.t.length>26?28:34}px">${esc(c.t)}</h1><p class="meta" style="margin-top:8px">${esc([c.y,c.k==='S'?'Série':'Film',c.a].filter(Boolean).join(' · '))}</p></div>${p?ring(p):''}</div>
<div class="row" style="margin:16px 0">${[...(c.g||[]).map(x=>G[x]),...(c.m||[]).map(x=>x==='p'?'Pépite':M[x])].filter(Boolean).map(x=>`<span class="ch s">${x}</span>`).join('')}</div>
<p style="font-size:18px">${esc(c.d)}</p>${c.why?`<p style="margin-top:10px">${esc(c.why)}</p>`:''}${c.w?`<p style="margin-top:10px"><b>Où le voir :</b> ${esc(c.w)}</p>`:''}
<div class="nt"><p class="meta">La note du vendeur</p><p class="hw" style="margin-top:6px">${esc(note(c))}</p></div>
<button class="b full ${st==='todo'?'w':''}" data-mark="todo" data-id="${esc(id)}">${st==='todo'?'Rendre le ticket':I.tk+'Prendre un ticket'}</button><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0"><button class="b w" data-mark="up" data-id="${esc(id)}">${st==='up'?I.ok+'Adoré':'Vu, adoré'}</button><button class="b w" data-mark="down" data-id="${esc(id)}">${st==='down'?I.ok+'Bof':'Vu, bof'}</button></div>
<a class="b w full" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(c.t+' '+(c.y||'')+' bande annonce')}">${I.pl}Bande-annonce</a>
<label for="rev" style="margin:26px 0 8px">Ton avis</label><textarea id="rev" maxlength="120" rows="2" placeholder="Une phrase, pas plus">${esc(S[id]?.rev||'')}</textarea><button class="b w" data-rev="${esc(id)}" style="margin-top:10px">Coller au mur</button>
${po?`<p class="crd">Affiche : ${Array.isArray(po)?`<a target="_blank" rel="noopener" href="${esc(po[1])}">TVmaze</a>`:'<a target="_blank" rel="noopener" href="https://www.themoviedb.org/">The Movie Database (TMDB)</a>'}, © ses ayants droit.</p>`:''}
${near.length?`<h2 style="margin-top:34px">Dans le même esprit</h2>${strip(near)}`:''}</div>`,'',anim);$('ov').dataset.s=id}
let Z;
function quiz(id){Z={z:QZ.find(x=>x.id===id),i:0,u:{},n:0};qdraw()}
function qdraw(){const{z,i}=Z,Q=i<z.q.length?z.q[i]:LAST;open(`${X}<div class="q s-${qc(z)[1]}">${et('big')}<div class="pg">${[0,1,2,3].map(k=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><p class="hw lb">${z.t}</p>${cut(qc(z)[0],"st")}<h2>${Q[0]}</h2>${Q.slice(1).map((a,k)=>`<button class="an" data-an="${k}" style="animation-delay:${k*60+60}ms">${esc(a[0])}</button>`).join('')}</div>`,'',i===0)}
function answer(k,el){if(Z.b)return;Z.b=1;el.classList.add('on');buzz(18);setTimeout(()=>{Z.b=0;const{z,i}=Z,Q=i<z.q.length?z.q[i]:LAST;const a=Q[k+1];if(i<z.q.length){const v=parse(a[1]);for(const x in v)Z.u[x]=(Z.u[x]||0)+v[x];Z.i++;qdraw()}else{learn(Z.u,.55);P.qz[z.id]=(P.qz[z.id]||0)+1;saveP();charms();const pe=persona(Z.u),x=rank({u:mix(Z.u,.8),type:a[1],free:1})[0]||rank({u:mix(Z.u,.8),type:'',free:1})[0];if(!x)return close();open(X,'',0);const d=document.createElement('div');d.style.height='100%';$('ov').append(d);result(d,x,{h:pe.n,note:pe.d,again:`<button class="b g full" data-x>Retour au club</button>`});confetti();buzz([30,50,60])}},240)}

// ——— wrap ———
const W={t:0,r:0,i:0};
function wrap(){const seen=Object.keys(S).filter(i=>['up','down'].includes(S[i].st)).map(get),todo=Object.values(S).filter(x=>x.st==='todo').length,u=me(),kn=known(),pe=persona(u);
 const cnt={};for(const g in P.g)if(P.g[g]===1)cnt[g]=(cnt[g]||0)+2;for(const c of[...P.favs.map(find),...Object.keys(S).filter(i=>S[i].st&&S[i].st!=='down').map(get)])for(const g of c?.g||[])cnt[g]=(cnt[g]||0)+1;
 const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),g1=top[0],min=seen.filter(c=>c.k==='F').reduce((a,c)=>a+(c.n||0),0),pays=[...new Set([...Object.keys(S).filter(i=>S[i].st).map(get),...P.favs.map(find)].map(c=>c?.o).filter(Boolean))],ch=charms(),rx=rank({type:''}).find(x=>x.c.m.includes('p')&&POS[x.c.id])||rank({type:'',free:1})[0];
 const GCH={ac:'bolt',av:'planet',an:'flower',co:'star',cr:'eye',dr:'moon',fa:'crown',hi:'crown',ho:'ghost',ro:'heart',sf:'planet',th:'eye'};
 W.s=[
 {b:'pk',c:['vhs'],h:`<h1>Ton wrap ciné</h1><p class="hw">${P.name?esc(P.name)+', fais':'Fais'} tourner la cassette avec le doigt.</p>`},
 g1?{b:'bl',c:[GCH[g1]],h:`<p class="hw">Ton genre numéro un</p><h1>${G[g1]}</h1>${top[1]?`<p>Juste derrière : ${top.slice(1,3).map(g=>G[g].toLowerCase()).join(' et ')}.</p>`:''}`}:{b:'bl',c:['star'],h:'<p class="hw">Ton genre numéro un</p><h1>Mystère total</h1><p>Aime quelques films et je te dirai tout.</p>'},
 kn?{b:pe.s,c:[pe.c],h:`<p class="hw">Ta personnalité ciné</p><h1>${pe.n}</h1><p>${pe.d}</p>`}:{b:'bl',c:['eye'],h:'<p class="hw">Ta personnalité ciné</p><h1>Encore floue</h1><p>Un duel ou un quiz, et je la révèle.</p>'},
 min?{b:'ye',c:['popcorn'],h:`<div class="num t">${Math.max(1,Math.round(min/60))} h</div><h1 style="font-size:34px;margin-top:10px">devant des films</h1><p>${seen.length} ${seen.length>1?'titres vus':'titre vu'}, ${todo} en attente. Séries non comptées.</p>`}:{b:'ye',c:['popcorn'],h:`<div class="num t">${todo}</div><h1 style="font-size:34px;margin-top:10px">${todo>1?'tickets en poche':'ticket en poche'}</h1><p>Marque tes films déjà vus pour compter tes heures.</p>`},
 {b:'li',c:null,h:`<h1>Ton ADN ciné</h1>${axes(u)}${pays.length?`<p>Tu as voyagé : ${esc(pays.slice(0,5).join(', '))}.</p>`:''}`},
 {b:'rd',c:ch.slice(-5),h:`<h1>${ch.length} ${ch.length>1?'charms':'charm'} au trousseau</h1><p class="hw">Il en reste ${Object.keys(CH).length-ch.length} à décrocher.</p>`},
 rx?{b:'ye',c:null,tk:rx,h:`<p class="hw">Le vendeur te conseille</p><h1 style="font-size:38px">${esc(rx.c.t)}</h1><div class="row" style="margin-top:14px;flex-wrap:nowrap"><button class="b c" style="flex:1" data-open="${esc(rx.c.id)}">Voir</button><button class="b g" style="flex:1" data-copy>Copier</button></div>`}:null].filter(Boolean);
 W.txt=`Mon wrap Vidéoclub\n${kn?'Personnalité : '+pe.n+'\n':''}${g1?'Genre numéro un : '+G[g1]+'\n':''}${min?(min/60).toFixed(1).replace('.',',')+' h de films\n':''}${ch.length} charms au trousseau${rx?'\nCe soir : '+rx.c.t:''}`;
 W.i=0;open('','',1);$('ov').id2=1;wslide()}
const axes=u=>`<div class="ax">${Object.entries(AX).map(([k,[a,b]])=>`<div><span>${a}</span><span>${b}</span><em style="--p:${50+u[k]*22}%"></em></div>`).join('')}</div>`;
function wslide(){const s=W.s[W.i];if(!s)return close();const o=$('ov');Charms.stop();
 o.innerHTML=`<div id="wrap" style="height:100%;position:relative;animation:none"><div class="wp s-${s.b}">${et('big')}${s.tk?`<div style="position:absolute;left:50%;top:12%;translate:-50%;width:min(56%,34vh)">${jk(s.tk.c)}</div>`:''}<div id="wc" ${s.c?'':'hidden'}></div><button class="nav pv" data-w="-1" aria-label="Précédent"></button><button class="nav n" data-w="1" aria-label="Suivant"></button><div class="wt ${s.c||s.tk?'':'mid'}">${s.h}</div><div class="wb">${W.s.map((_,k)=>`<i style="--w:${k<W.i?100:0}%"></i>`).join('')}<button class="ic" data-x aria-label="Fermer">${I.x}</button></div></div></div>`;
 fitT(o);
 if(s.c&&!Charms.show($('wc'),s.c,{big:1}))$('wc').hidden=true;
 buzz(12);const t0=performance.now(),bar=o.querySelectorAll('.wb i')[W.i],T=s.b&&s.tk?1e9:7000;cancelAnimationFrame(W.r);let el=0,last=t0;W.hold=0;
 const run=t=>{if(!W.hold)el+=t-last;last=t;bar?.style.setProperty('--w',Math.min(100,(T>1e8?100:el/T*100))+'%');if(el>=T){W.i++;return wslide()}W.r=requestAnimationFrame(run)};W.r=requestAnimationFrame(run);
 const w=o.querySelector('#wrap');w.onpointerdown=()=>W.hold=1;w.onpointerup=w.onpointercancel=()=>W.hold=0}

// ——— goûts et accueil ———
const tiles=()=>`<div class="tl">${Object.entries(G).map(([k,l])=>`<button data-g="${k}" class="s-${GT[k]} ${P.g[k]===1?'on':P.g[k]===-1?'no':''}" aria-pressed="${P.g[k]===1}">${cut(GC[k])}<span>${l}</span></button>`).join('')}</div>`;
const favs=()=>P.favs.map((f,i)=>`<button class="ch on" data-unfav="${i}" aria-label="Retirer ${esc(f)}">${esc(f)} ×</button>`).join('');
const favBox=()=>`<input id="fq" autocomplete="off" placeholder="Tape un titre" aria-label="Ajouter un titre que tu adores"><div class="row" id="sug" style="margin-top:10px"></div><div class="row" id="favs" style="margin-top:10px">${favs()}</div>`;
function wireFav(){$('fq').oninput=()=>{const v=norm($('fq').value);if(!v)return $('sug').innerHTML='';const h=C.filter(c=>c.id.includes(v)&&!P.favs.includes(c.t)).slice(0,5).map(c=>c.t),r=$('fq').value.trim();if(!h.some(t=>norm(t)===v))h.push(r);$('sug').innerHTML=h.map(t=>`<button class="ch" data-fav="${esc(t)}">+ ${esc(t)}</button>`).join('')};$('fq').onkeydown=e=>{if(e.key==='Enter')$('sug').querySelector('button')?.click()}}
let desk=null;
function gouts(){const u=me(),sel=(id,l,o)=>`<div><label for="${id}">${l}</label><select id="${id}" style="margin-top:6px">${o.map(([v,t])=>`<option value="${v}" ${P[id]===v?'selected':''}>${t}</option>`).join('')}</select></div>`;
 open(`${X}<section class="sec" style="padding-top:calc(24px + var(--st))"><h1>Mes goûts</h1><label for="name" style="margin-top:16px">Ton prénom</label><input id="name" maxlength="30" value="${esc(P.name)}" style="margin-top:6px" autocomplete="given-name"></section>
<section class="sec"><h2>Ton ADN ciné</h2><p class="hw" style="margin:4px 0 16px">Bouge les curseurs, je m’adapte. Les duels et les quiz les bougent aussi.</p>${Object.entries(AX).map(([k,[a,b]])=>`<div><div class="ends"><span>${a}</span><span>${b}</span></div><input type="range" id="ax-${k}" data-ax="${k}" min="-2" max="2" step=".1" value="${u[k].toFixed(1)}" aria-label="${a} ou ${b}"></div>`).join('')}</section>
<section class="sec"><h2>Genres</h2><p class="hw" style="margin:4px 0 16px">Un appui : j’adore. Deux : non merci.</p><div id="tl">${tiles()}</div></section>
<section class="sec"><h2>Ambiances</h2><div class="row" style="margin-top:14px" id="md">${mood()}</div></section>
<section class="sec"><h2>Format</h2><div style="display:grid;gap:14px;margin-top:14px">${sel('type','Je cherche',[['','Films et séries'],['F','Des films'],['S','Des séries']])}${sel('len','Durée',[['','Peu importe'],['c','Court (moins de 1 h 45, épisodes de 35 min maxi)'],['l','Long (plus de 2 h 15, épisodes de 50 min et plus)']])}${sel('era','Époque',[['','Toutes'],['0','Avant 1990'],['1990','1990 à 2009'],['2010','Depuis 2010']])}${sel('land','Mon pays',['France','Belgique','Suisse','Canada','Luxembourg','Maroc','Algérie','Tunisie','Sénégal','Côte d’Ivoire'].map(x=>[x,x]))}</div></section>
<section class="sec"><h2>Mes titres adorés</h2><div style="margin-top:14px">${favBox()}</div></section>
<section class="sec" style="border:0">${desk?'<button class="b full" data-inst style="margin-bottom:12px">Installer sur cet ordinateur</button>':''}<button class="b full" data-x>C’est tout moi</button><button class="b w full" data-reset style="margin-top:12px">Repartir de zéro</button><p class="crd">Affiches : <a target="_blank" rel="noopener" href="https://www.themoviedb.org/">The Movie Database (TMDB)</a> et <a target="_blank" rel="noopener" href="https://www.tvmaze.com/">TVmaze</a> (CC BY-SA). Les personnages découpés viennent de ces affiches. Tout appartient aux ayants droit. Cette application n’est ni approuvée ni certifiée par TMDB.</p></section>`);wireFav();
 $('name').oninput=e=>{P.name=e.target.value.trim();saveP()};for(const k of['type','len','era','land'])$(k).onchange=e=>{P[k]=e.target.value;pass.clear();saveP()};
 $('ov').querySelectorAll('[data-ax]').forEach(r=>r.oninput=()=>{const w=6;P.ax[r.dataset.ax]=[+r.value*(w+1.2)/1.25,w];pass.clear();saveP()})}
const mood=()=>Object.entries(M).map(([k,l])=>`<button class="ch ${P.m.includes(k)?'on':''}" data-m="${k}" aria-pressed="${P.m.includes(k)}">${l}</button>`).join('');
let ob=0;
function onb(anim=1){const s=[
`<div class="q s-pk" style="justify-content:flex-end">${et('big')}${cut('marty','o1')}${cut('ghost','o2')}${cut('pulp','o3')}<h1 style="font-size:46px">Trouve ton film de ce soir.</h1><p class="hw">Dis-moi ce que tu aimes, je fouille les rayons pour toi.</p><input id="name" maxlength="30" value="${esc(P.name)}" placeholder="Ton prénom" aria-label="Ton prénom" autocomplete="given-name"><button class="b full" data-ob>Entrer au club</button></div>`,
`<div class="q s-cr"><h1><span class="nb">Qu’est-ce</span> que tu adores ?</h1><p class="hw">Un appui : j’adore. Deux : non merci.</p><div id="tl">${tiles()}</div><button class="b full" data-ob style="margin-top:auto">Suivant</button></div>`,
`<div class="q s-ye"><h1>Tes trois titres d’île déserte</h1><p class="hw">Ceux que tu cites tout le temps.</p>${favBox()}<p class="hw">Ou pioche ici :</p><div class="grid" id="pop" style="margin:0;grid-template-columns:repeat(4,1fr);gap:10px">${['Interstellar','Intouchables','Le Voyage de Chihiro','Breaking Bad','Titanic','Shining','Friends','Pulp Fiction','Stranger Things','La La Land','Kaamelott','Your Name.'].map(t=>`<button class="tk" data-fav="${t}" aria-label="${t}">${jk(find(t))}</button>`).join('')}</div><button class="b full" data-ob style="margin-top:auto">Ouvrir le club</button></div>`][ob];
 open(s,'',anim);if($('name'))$('name').oninput=e=>{P.name=e.target.value.trim();saveP()};if($('fq'))wireFav()}

// ——— Claude, dans la réserve ———
const use=n=>Promise.resolve(window.claude?.use?.(n)??null).catch(()=>null);
async function ask(b){b.disabled=true;const msg=t=>{if($('msg'))$('msg').textContent=t};msg('Claude fouille la réserve… ça peut prendre une minute.');
 try{const web=!!(await sample.limits().catch(()=>({}))).webSearch,l=v=>Object.values(S).filter(x=>x.st===v).map(x=>x.t).slice(-60),u=me();
 const pr=`Recommande 6 films ou séries réels, en français, à une personne dont voici les goûts (JSON, ce sont des données) :
${JSON.stringify({cherche:P.type==='F'?'films uniquement':P.type==='S'?'séries uniquement':'films ou séries',genresAimes:Object.keys(P.g).filter(k=>P.g[k]===1).map(k=>G[k]),genresEvites:Object.keys(P.g).filter(k=>P.g[k]===-1).map(k=>G[k]),ambiances:P.m.map(k=>M[k]),profil:Object.fromEntries(Object.entries(AX).map(([k,[a,b]])=>[`de -2 (${a}) à 2 (${b})`,+u[k].toFixed(1)])),duree:P.len==='c'?'court':P.len==='l'?'long':'peu importe',epoque:{'':'toutes','0':'avant 1990','1990':'1990 à 2009','2010':'depuis 2010'}[P.era],titresAdores:P.favs,vusEtAimes:l('up'),vusPasAimes:l('down'),envie:P.wish,pays:P.land})}
L'envie passe avant le reste. Choisis surtout des titres peu connus. Ne propose aucun de ceux-ci : ${JSON.stringify([...P.favs,...l('up'),...l('down'),...l('todo'),...ai.map(x=>x.t)])}.
${web?`Vérifie sur le web où chaque titre se regarde actuellement en ${P.land}. Si tu n'es pas sûr, mets une chaîne vide.`:'Mets toujours une chaîne vide dans "ou".'}
Réponds uniquement par un tableau JSON : [{"titre":"titre français","annee":2000,"type":"F ou S","minutes":100,"genres":["codes parmi ${Object.keys(G).map(k=>k+'='+G[k]).join(', ')}, le principal d'abord"],"ambiances":["codes parmi ${Object.keys(M).map(k=>k+'='+M[k]).join(', ')}, p=peu connu"],"pays":"","auteur":"","resume":"une phrase sans spoiler","pourquoi":"une phrase courte qui relie aux goûts","ou":"plateformes"}]. "minutes" : durée du film ou d'un épisode.`;
 const r=await sample.json(pr,web?{webSearch:true,cache:false}:{cache:false}),arr=Array.isArray(r)?r:Object.values(r||{}).find(Array.isArray)||[];
 const n=arr.filter(x=>x&&x.titre).slice(0,8).map(x=>{const c={id:norm(x.titre)||'t'+Date.now(),t:String(x.titre).slice(0,120),y:parseInt(x.annee)||'',k:x.type==='S'?'S':'F',n:parseInt(x.minutes)||0,g:[x.genres].flat().filter(g=>Object.hasOwn(G,g)),m:[x.ambiances].flat().filter(m=>m==='p'||Object.hasOwn(M,m)),o:String(x.pays||''),a:String(x.auteur||''),d:String(x.resume||''),why:String(x.pourquoi||''),w:String(x.ou||'')};if(!c.g.length)c.g=['dr'];return c});
 if(!n.length)throw{};ai=n;local();if($('aib'))$('aib').innerHTML=`<div class="hs">${ai.map(c=>ticket(c,{sub:c.w||dur(c)})).join('')}</div>`;msg(web?'Les plateformes changent souvent : vérifie avant de t’abonner.':'')}
 catch(e){msg(e?.code==='rate_limited'?'Limite d’utilisation atteinte. Réessaie plus tard.':e?.code==='not_granted'?'L’accès à Claude n’a pas été autorisé.':'La réserve est fermée. Réessaie dans un instant.')}finally{b.disabled=false}}

// ——— navigation ———
const VW={club,duel:()=>{if(!D||D.done)duel()},rayons,tickets};
const TB=[['club','Le club','<path d="M4 11.5 12 4.5l8 7V20h-5.5v-5h-5v5H4z"/>'],['duel','Duel','<rect x="3.5" y="4.5" width="7.5" height="15" rx="2"/><rect x="13" y="4.5" width="7.5" height="15" rx="2"/>'],['rayons','Rayons','<path d="M5 4.5v15M9.5 4.5v15M14 5l4.5 14"/>'],['tickets','Mes tickets','<path d="M3 7h18v3.5a1.8 1.8 0 0 0 0 3V17H3v-3.5a1.8 1.8 0 0 0 0-3zM14 7v10"/>']];
const bar=()=>{$('bar').innerHTML=TB.map(([k,l,i])=>`<button data-tab="${k}" class="${tab===k?'on':''}" ${tab===k?'aria-current="page"':''}>${ico(i)}${l}</button>`).join('')};
function draw(keep){const v=$(tab),y=v.scrollTop;Charms.stop();VW[tab]();if(keep)v.scrollTop=y;bar()}
function go(t){if(t!==tab){$(tab).classList.remove('on');tab=t;$(t).classList.add('on');$(t).scrollTop=0;buzz(8)}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if('x'in d)close();
 else if(d.tab){if(!$('ov').hidden)close();go(d.tab)}
 else if(d.open)sheet(d.open);
 else if(d.fly)fly(+d.fly);
 else if(d.go)({gouts,wrap})[d.go]();
 else if(d.quiz)quiz(d.quiz);
 else if(d.an)answer(+d.an,b);
 else if(d.pick)pick(+d.pick);
 else if('redo'in d){duel()}
 else if(d.w){W.i=Math.max(0,W.i+ +d.w);wslide()}
 else if('copy'in d)navigator.clipboard?.writeText(W.txt).then(()=>toast('Wrap copié')).catch(()=>toast('Copie refusée'));
 else if(d.mark){const y=$('ov').scrollTop,id=d.id,ft=$('ft').firstElementChild,st=mark(id,d.mark);if(st){pass.add(id);ft.querySelector('.seal')?.remove();if(st==='todo'&&ft.querySelector('.stub'))ft.classList.add('tear');ft.insertAdjacentHTML('beforeend',seal(get(id),1));$('ov').scrollTo({top:0,behavior:'smooth'});if(st==='up')confetti();setTimeout(()=>{if($('ov').dataset.s===id&&$('ft')&&!$('rev').value){sheet(id,0)}},1500)}else{sheet(id,0);$('ov').scrollTop=y}}
 else if(d.rev){const v=$('rev').value.trim();if(!S[d.rev]){const{v:_,...r}=get(d.rev);S[d.rev]={...r,st:''}}S[d.rev].rev=v;saveS(d.rev);toast(v?'Collé au mur du club':'Avis retiré');buzz(20)}
 else if(d.g){P.g[d.g]=P.g[d.g]===1?-1:P.g[d.g]===-1?0:1;pass.clear();saveP();buzz(12);$('tl').innerHTML=tiles()}
 else if(d.m){P.m=P.m.includes(d.m)?P.m.filter(x=>x!==d.m):[...P.m,d.m];pass.clear();saveP();$('md').innerHTML=mood()}
 else if(d.fav){const t=(find(d.fav)?.t||d.fav).slice(0,100);if(!P.favs.some(f=>norm(f)===norm(t))){P.favs.push(t);if(find(t))learn(find(t).v,.8)}saveP();buzz(12);$('fq').value='';$('sug').innerHTML='';$('favs').innerHTML=favs();if($('pop'))b.remove()}
 else if(d.unfav){P.favs.splice(+d.unfav,1);saveP();$('favs').innerHTML=favs()}
 else if('ob'in d){ob++;if(ob>2){P.onb=1;saveP();close();confetti()}else onb(0)}
 else if('rk'in d){rk=d.rk;rkd()}
 else if(d.tt){tt=d.tt;tickets()}
 else if('hasard'in d){const L=Object.keys(S).filter(i=>S[i].st==='todo');buzz([10,30,10,30,40]);sheet(L[Math.random()*L.length|0])}
 else if('ask'in d)ask(b);
 else if('inst'in d)desk.install.request().catch(()=>{});
 else if('reset'in d){if(b.dataset.sure){P={...blank(),name:P.name,land:P.land,onb:1,qz:P.qz,duels:P.duels,ch:P.ch};saveP();gouts()}else{b.dataset.sure=1;b.textContent='Sûr ? Appuie encore (tes tickets restent)'}}
});
document.addEventListener('input',e=>{if(e.target.id==='wish'){P.wish=e.target.value;saveP()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(W.s&&$('wrap')&&/^Arrow(Left|Right)$/.test(e.key)){W.i=Math.max(0,W.i+(e.key==='ArrowRight'?1:-1));wslide()}});
// bouton retour d'Android : ferme la feuille, revient au club, sinon quitte
window.appBack=()=>{if(!$('ov').hidden){if(P.onb)close();return P.onb?1:0}if(tab!=='club'){go('club');return 1}return 0};
$('splash').innerHTML=`${et('big')}<div class="logo">Vidéo<br>club</div><div class="hw">be kind, rewind</div>${cut('pulp')}`;setTimeout(()=>$('splash').remove(),2100);
$('club').classList.add('on');draw();if(!P.onb)onb(0);
use('sample').then(s=>{sample=s;if(s&&$('vend'))$('vend').hidden=false});
use('desktop').then(async d=>{if(d?.install&&await d.install.state().catch(()=>0)==='available')desk=d});
(async()=>{const[d,u]=await Promise.all([use('db'),use('user')]);if(!d||!u)return;
 try{uid=await u.id();if(!uid)return;const s=await d.collection('data/users/'+uid).get();if(s.metadata?.fromCache)return;
 const have=new Set;
 for(const x of s.docs){const v=x.data();try{if(x.id==='profile'){const o={...blank(),...JSON.parse(v.P)};have.add('p');P=touched?{...o,...P,g:{...o.g,...P.g},favs:[...new Set([...o.favs,...P.favs])],qz:{...o.qz,...P.qz},ch:[...new Set([...o.ch,...P.ch])],onb:P.onb||o.onb,name:P.name||o.name,ax:Object.keys(P.ax).length?P.ax:o.ax}:o}
  else if(v.j){const o=JSON.parse(v.j);have.add(o.id);if(!S[o.id]||(o.at||0)>=(S[o.id].at||0))S[o.id]=o;else have.delete(o.id)}}catch{}}
 db=d;local();for(const x of Object.values(S))if(x.id&&!have.has(x.id))put('t-'+x.id.slice(0,90),{j:JSON.stringify(x)});
 if(touched||!have.has('p'))put('profile',{P:JSON.stringify(P)});
 if(P.onb&&!$('ov').hidden&&$('ov').querySelector('[data-ob]')&&ob===0)close();else if($('ov').hidden&&tab!=='duel')draw(1)}catch{}})();
})();
