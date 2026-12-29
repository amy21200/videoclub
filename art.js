// Affiches, jaquettes de secours, badge de match, icônes
const K='#141010',CR='#FFFDF5',RD='#9E131B',PK='#FA86B8',YE='#FDE971',BL='#16489A',LI='#C8DF37';
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt())>>>0;return h};
// adresse de l'affiche : copie locale, ou lien direct chez TMDB / TVmaze quand window.PLINK est vrai
const purl=id=>{const p=POS[id];return!p?'':window.PNUM?`p/${Object.keys(POS).indexOf(id)}.jpg`:window.PLINK?(Array.isArray(p)?p[0]:'https://image.tmdb.org/t/p/w342/'+p):`posters/${id}.jpg`};
// couleurs de rayon, étoiles découpées et photos détourées
const GT={ac:'rd',av:'bl',an:'ye',co:'pk',cr:'li',dr:'pk',fa:'li',hi:'ye',ho:'rd',ro:'pk',sf:'bl',th:'li'};
const tone=c=>GT[c?.g?.[0]]||'pk';
const pts=(n,R,r)=>[...Array(n*2)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/n,d=i%2?r:R*(i%4?.86:1);return(100+d*Math.cos(a)).toFixed(1)+','+(100+d*Math.sin(a)).toFixed(1)}).join(' ');
const et=(c='',n=9,k=46)=>`<svg class="et ${c}" viewBox="0 0 200 200" aria-hidden="true"><polygon points="${pts(n,99,k)}"/></svg>`;
const cut=(n,c='')=>`<img class="cut ${c}" src="decoupes/${n}.webp" alt="" draggable="false">`;
// l'affiche passe devant une jaquette typographique, visible s'il n'y a pas d'image
const TONE=[['#b5161f','#7d0e15'],['#1d58b8','#123a7c'],['#FA86B8','#ec6aa3'],['#FDE971','#f4d745'],['#C8DF37','#b0c81f']];
function jacket(c){const[a,b]=TONE[hash(c.id)%5],n=c.t.length,z=n<9?17:n<16?13.5:n<28?11:n<42?9:7.5,u=purl(c.id);
 return`<div class="jk" style="--a:${a};--b:${b}${hash(c.id)%5>1?';color:var(--k)':''}"><span class="ft"><b style="font-size:${z}cqw">${esc(c.t)}</b><i>${esc([c.a,c.y].filter(Boolean).join(', '))}</i></span>${u?`<img loading="lazy" decoding="async" draggable="false" src="${u}" alt="" onerror="this.remove()">`:''}</div>`}
const ring=(p,c='')=>`<span class="ring ${c}" aria-label="${p} % de match"><svg viewBox="0 0 200 200" aria-hidden="true"><polygon points="${[...Array(28)].map((_,i)=>{const a=i*Math.PI/14,d=i%2?79:97;return(100+d*Math.cos(a)).toFixed(1)+','+(100+d*Math.sin(a)).toFixed(1)}).join(' ')}"/></svg><b>${p}%<small>match</small></b></span>`;
const ico=d=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={x:ico('<path d="M6 6l12 12M18 6 6 18"/>'),ok:ico('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),tk:ico('<path d="M3 7h18v3.5a1.8 1.8 0 0 0 0 3V17H3v-3.5a1.8 1.8 0 0 0 0-3zM14 7v10"/>'),fl:ico('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),pl:ico('<path d="M8 5.5v13l11-6.5z"/>')};
