// Charms 3D accrochés à une chaîne. Charms.show(boîte, ['heart', …], {big}) déplace l'unique scène dans la boîte.
const Charms=(()=>{let R,S,C,G,raf,box,spin=0,vel=0,items=[],t0=0,ro,dead=false,mats={};
const col={au:0xe0a63c,ag:0xe9e6ee,rd:0x8f0d16,pk:0xff6fae,ye:0xffc814,bl:0x123f96,li:0xb9e000,k:0x141010,cr:0xfff6e0};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const M=(c,o)=>mats[c+(o||'')]??=new THREE.MeshPhysicalMaterial(c==='au'||c==='ag'?{color:col[c],metalness:1,roughness:.2,clearcoat:.4}:o==='chrome'?{color:0xf4f0ff,metalness:1,roughness:.12}:{color:col[c],metalness:.05,roughness:.16,clearcoat:1,clearcoatRoughness:.05,sheen:0});
const sh=f=>{const s=new THREE.Shape();f(s);return s};
const puff=(s,c,d=.28,b=.2)=>{const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b*1.15,bevelSegments:9,curveSegments:26,steps:1});g.center();return new THREE.Mesh(g,M(c))};
const ball=(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,30,22),M(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m};
const rr=(w,h,r)=>sh(s=>{const x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y)});
const star=(n,R,r)=>sh(s=>{for(let i=0;i<=n*2;i++){const a=Math.PI/2+i*Math.PI/n,d=i%2?r:R;s[i?'lineTo':'moveTo'](d*Math.cos(a),d*Math.sin(a))}});
const g=(...m)=>{const o=new THREE.Group;o.add(...m);return o};
const make={
star:()=>puff(star(5,1,.46),'au',.2,.16),
heart:()=>puff(sh(s=>{s.moveTo(0,-.95);s.bezierCurveTo(-1.5,.05,-1,1.05,-.45,.95);s.bezierCurveTo(-.15,.9,0,.65,0,.5);s.bezierCurveTo(0,.65,.15,.9,.45,.95);s.bezierCurveTo(1,1.05,1.5,.05,0,-.95)}),'rd'),
lips:()=>{const a=puff(sh(s=>{s.moveTo(-1.12,.02);s.bezierCurveTo(-1.1,.3,-.4,.85,0,.45);s.bezierCurveTo(.4,.85,1.1,.3,1.12,.02);s.bezierCurveTo(.9,-.02,.5,.12,0,.1);s.bezierCurveTo(-.5,.12,-.9,-.02,-1.12,.02)}),'rd',.3,.16),b=puff(sh(s=>{s.moveTo(-1.05,0);s.bezierCurveTo(-.5,.08,.5,.08,1.05,0);s.bezierCurveTo(.95,-.8,-.95,-.8,-1.05,0)}),'rd',.36,.18);a.position.y=.3;b.position.y=-.32;return g(a,b)},
bolt:()=>puff(sh(s=>{s.moveTo(.3,1.1);s.lineTo(-.7,-.1);s.lineTo(-.1,-.1);s.lineTo(-.35,-1.1);s.lineTo(.7,.2);s.lineTo(.1,.2);s.closePath()}),'au',.2,.12),
moon:()=>{const m=puff(sh(s=>{s.absarc(0,0,1,.75,5.5,false);s.quadraticCurveTo(-.55,0,Math.cos(.75),Math.sin(.75))}),'ag',.2,.13),t=puff(star(5,.3,.14),'au',.1,.07);t.position.set(.62,.15,.1);return g(m,t)},
flower:()=>g(...[0,1,2,3,4,5].map(i=>{const m=ball(.42,'cr',.62*Math.sin(i*1.0472),.62*Math.cos(i*1.0472),0,1,1.25,.42);m.rotation.z=-i*1.0472;return m}),ball(.36,'au',0,0,.1,1,1,.7)),
ghost:()=>g(puff(sh(s=>{s.moveTo(-.75,-.95);s.lineTo(-.75,.2);s.absarc(0,.2,.75,Math.PI,0,true);s.lineTo(.75,-.95);s.lineTo(.4,-.7);s.lineTo(0,-.95);s.lineTo(-.4,-.7);s.closePath()}),'ag',.3,.16),ball(.13,'k',-.28,.2,.4,1,1.5,.5),ball(.13,'k',.28,.2,.4,1,1.5,.5)),
eye:()=>{const cy=(r,h,c,z)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,56),M(c));m.rotation.x=Math.PI/2;m.position.z=z;return m},to=(r,t,c,z)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,16,70),M(c));m.position.z=z;return m};return g(cy(.98,.7,'k',0),to(.92,.09,'ag',.36),to(.72,.05,'k',.36),to(.6,.035,'au',.36),ball(.62,'bl',0,0,.22,1,1,.42),ball(.26,'k',0,0,.42,1,1,.3))},
vhs:()=>{const b=puff(rr(2.1,1.22,.06),'k',.3,.05),l=puff(rr(1.62,.34,.04),'cr',.02,.015),w=puff(rr(1.1,.42,.05),'bl',.02,.015);l.position.set(0,.36,.21);w.position.set(0,-.14,.21);const h=[-.32,.32].flatMap(x=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.13,.045,12,30),M('ag'));m.position.set(x,-.14,.25);return[m,ball(.06,'k',x,-.14,.24)]}),s=puff(rr(1.62,.07,.02),'rd',.02,.01);s.position.set(0,.27,.225);return g(b,l,w,s,...h)},
popcorn:()=>{const p=new THREE.Group;for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.78,.56,1.25,6,1,true,i*Math.PI/4,Math.PI/4),M(i%2?'cr':'rd'));m.position.y=-.4;p.add(m)}p.add(ball(.55,'k',0,-1,0,1,.06,1));[[0,.5,0,.4],[.45,.34,.1,.32],[-.45,.34,.1,.32],[.12,.36,.5,.3],[-.2,.36,-.45,.32],[.3,.62,-.25,.27],[-.25,.68,.18,.27]].forEach(([x,y,z,r])=>p.add(ball(r,'cr',x,y,z),ball(r*.6,'cr',x+r*.6,y+.08,z+.08)));return p},
planet:()=>{const t=new THREE.Mesh(new THREE.TorusGeometry(1.15,.09,18,70),M('au'));t.scale.z=.6;t.rotation.set(1.25,.35,0);return g(ball(.76,'bl'),t)},
crown:()=>{const c=puff(sh(s=>{s.moveTo(-.9,-.6);s.lineTo(-1,.5);s.lineTo(-.45,.05);s.lineTo(0,.85);s.lineTo(.45,.05);s.lineTo(1,.5);s.lineTo(.9,-.6);s.closePath()}),'au',.2,.12);return g(c,ball(.15,'ag',0,1,0),ball(.13,'ag',-1.08,.62,0),ball(.13,'ag',1.08,.62,0),ball(.17,'rd',0,-.2,.24))}};
function init(){
 R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
 S=new THREE.Scene;C=new THREE.PerspectiveCamera(32,1,.1,60);
 const e=new THREE.Scene;e.add(new THREE.Mesh(new THREE.SphereGeometry(20,16,16),new THREE.MeshBasicMaterial({color:0x9a8f98,side:THREE.BackSide})));
 for(const[x,y,z,w,h,c]of[[0,12,4,14,7,0xffffff],[-12,3,6,4,12,0xffffff],[12,2,4,4,12,0xffd0e8],[0,-12,3,16,8,0x4a3038],[3,5,14,3,3,0xffffff]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(c===0x4a3038?1:4.5),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}
 S.environment=new THREE.PMREMGenerator(R).fromScene(e,.03).texture;
 const d=new THREE.DirectionalLight(0xffffff,1.3);d.position.set(3,6,6);S.add(d);
 let x0=null;const cv=R.domElement;
 cv.addEventListener('pointerdown',ev=>{x0=ev.clientX;cv.setPointerCapture(ev.pointerId)});
 cv.addEventListener('pointermove',ev=>{if(x0!==null){vel=(ev.clientX-x0)*.012;spin+=vel;x0=ev.clientX}});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>x0=null);
 ro=new ResizeObserver(size);
}
function hang(name,x,len,s){const p=new THREE.Group;p.position.set(x,0,0);const n=Math.max(2,Math.round(len/.27));
 for(let i=0;i<n;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(.13,.038,10,22),M('ch','chrome'));l.scale.y=1.45;l.position.y=-i*.27;l.rotation.y=i%2*Math.PI/2;p.add(l)}
 const h=new THREE.Mesh(new THREE.TorusGeometry(.2,.055,12,28),M('ch','chrome'));h.position.y=-n*.27-.04;p.add(h);
 const o=(make[name]||make.star)();o.scale.setScalar(s);const b=new THREE.Box3().setFromObject(o);o.position.y=-n*.27-.16-b.max.y;const w=new THREE.Group;w.add(o);p.add(w);p.userData={w,ph:x*1.7+len};return p}
function size(){if(!box||!R)return;const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.userData.w=w;fit();R.render(S,C)}
function fit(){const b=G.userData.b,v=Math.tan(C.fov*Math.PI/360),pad=G.userData.big?1.12:1.06,hh=(b.max.y-b.min.y)/2*pad,ww=(b.max.x-b.min.x)/2*pad;C.position.set(0,(b.max.y+b.min.y)/2,Math.max(hh/v,ww/v/C.aspect)+1);C.lookAt(0,C.position.y,0);C.updateProjectionMatrix()}
function loop(t){raf=requestAnimationFrame(loop);if(document.hidden)return;const a=(t-t0)/1000,k=Math.max(0,1-a/1.1);spin+=vel;vel*=.95;G.position.y=k*k*5;
 for(const p of items){p.rotation.z=Math.sin(a*1.5+p.userData.ph)*.055+Math.sin(a*7)*k*.3+vel*.5;p.userData.w.rotation.y=Math.sin(a*.8+p.userData.ph)*.6+spin}
 R.render(S,C)}
return{names:Object.keys(make),
show(el,names,o={}){if(dead||!window.THREE)return false;try{if(!R)init();this.stop();if(G)S.remove(G);G=new THREE.Group;S.add(G);box=el;el.append(R.domElement);
 const n=names.length;items=names.map((m,i)=>n===1?hang(m,0,o.big?1.1:.7,1.25):hang(m,(i-(n-1)/2)*(n>4?1.95:2.35),[.55,1.5,.9,1.9,.7][i%5],.84));G.add(...items);
 if(n>1){const w=(n-1)*(n>4?1.95:2.35)+1.6,m=Math.round(w/.27);for(let i=0;i<=m;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(.13,.04,10,20),M('ch','chrome'));l.scale.y=1.45;l.rotation.set(i%2*Math.PI/2,0,Math.PI/2);l.position.set(-w/2+i*.27,.16,0);G.add(l)}}
 const b=new THREE.Box3().setFromObject(G);if(n===1){b.min.x=-1.7;b.max.x=1.7;b.max.y-=.25}G.userData={b,big:o.big};spin=0;ro.disconnect();ro.observe(el);size();t0=performance.now();if(calm)R.render(S,C);else raf=requestAnimationFrame(loop);return true}catch(e){dead=true;console.warn(e);return false}},
stop(){cancelAnimationFrame(raf)}}})();
