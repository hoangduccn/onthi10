/* Nhân vật khối 3x3: dựng bằng Three.js (MIT). Tự vẽ, không theo mẫu của hãng nào. */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,MeshStandardMaterial,MeshBasicMaterial,LineBasicMaterial,LineSegments,Line,BufferGeometry,EdgesGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,PlaneGeometry,CanvasTexture,HemisphereLight,DirectionalLight,Vector3,Quaternion,SRGBColorSpace,CapsuleGeometry} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const MAU={R:'#e0202c',L:'#ff8a1c',U:'#ffe23d',D:'#ffffff',F:'#12a150',B:'#1f5fe0',o:'#17151f'};
const TRUC={R:['x',1,-1],L:['x',-1,1],U:['y',1,-1],D:['y',-1,1],F:['z',1,-1],B:['z',-1,1]};
const V={x:new Vector3(1,0,0),y:new Vector3(0,1,0),z:new Vector3(0,0,1)};
export const dao=s=>s.trim().split(/\s+/).filter(Boolean).reverse().map(m=>m.endsWith('2')?m:m.endsWith("'")?m[0]:m+"'").join(' ');
/* Ván giải của tuần: 6 bước đúng kiểu CFOP, dựng ngược từ khối đã xong */
const CROSS=["F R' D2 L","R D' F2 B","L F' D R2","B' D L' F2"],F2A=["U R U' R' U' L' U L","U' L' U L U R U' R'"],F2B=["U R' U' R U' L U L'","U' L U L' U R' U' R"],OLL=["R U R' U R U2 R'","F R U R' U' F'","R U2 R' U' R U' R'"],PLL=["R U R' U' R' F R2 U' R' U' R U R' F'","R2 U R U R' U' R' U' R' U R'","R U' R U R U R U' R' U' R2"],AUF=["U","U'","U2"];
export const van=t=>[CROSS[t%4],F2A[t%2],F2B[(t>>1)%2],OLL[t%3],PLL[(t+1)%3],AUF[t%3]];
export function tao(){
 const ren=new WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.outputColorSpace=SRGBColorSpace;ren.setPixelRatio(Math.min(2,devicePixelRatio||1));
 const sc=new Scene(),cam=new PerspectiveCamera(28,1,.1,60);cam.position.set(0,1.1,14.2);cam.lookAt(0,-.1,0);
 sc.add(new HemisphereLight('#ffffff','#b9a8ff',2.1));const dl=new DirectionalLight('#ffffff',2.2);dl.position.set(4,7,8);sc.add(dl);
 const than=new Group(),khoi=new Group(),mat=new Group();sc.add(than);than.add(khoi,mat);
 const den=new MeshStandardMaterial({color:MAU.o,roughness:.55}),mt={};for(const k of'RLUDFB')mt[k]=new MeshStandardMaterial({color:MAU[k],roughness:.38});
 const g0=new RoundedBoxGeometry(.98,.98,.98,4,.13),tam=new RoundedBoxGeometry(.86,.86,.12,4,.1),vien=[];
 for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){if(!x&&!y&&!z)continue;const c=new Group();c.add(new Mesh(g0,den));const dan=(k,px,py,pz,rx,ry)=>{const m=new Mesh(tam,mt[k]);m.position.set(px,py,pz);m.rotation.set(rx,ry,0);c.add(m)};const h=.455;
  if(x===1)dan('R',h,0,0,0,Math.PI/2);if(x===-1)dan('L',-h,0,0,0,Math.PI/2);if(y===1)dan('U',0,h,0,Math.PI/2,0);if(y===-1)dan('D',0,-h,0,Math.PI/2,0);if(z===1)dan('F',0,0,h,0,0);if(z===-1)dan('B',0,0,-h,0,0);
  c.position.set(x,y,z);c.userData.goc=[x,y,z];khoi.add(c);vien.push(c)}
 /* mặt mũi, tay chân */
 const tr=new MeshStandardMaterial({color:'#ffffff',roughness:.25}),dn=new MeshBasicMaterial({color:'#17151f'}),sang=new MeshBasicMaterial({color:'#ffffff'}),mi=new MeshStandardMaterial({color:'#17151f',roughness:.6});
 const mats=[-1,1].map(s=>{const g=new Group();g.position.set(s*.62,.34,1.6);const a=new Mesh(new SphereGeometry(.46,32,24),tr);a.scale.set(1,1.12,.42);const p=new Mesh(new SphereGeometry(.21,24,18),dn);p.position.z=.16;p.scale.z=.35;const l=new Mesh(new SphereGeometry(.07,12,10),sang);l.position.set(.07,.09,.235);l.scale.z=.3;const n=new Mesh(new CapsuleGeometry(.055,.62,4,10),mi);n.rotation.z=Math.PI/2;n.position.set(0,.0,.2);n.visible=false;const may=new Mesh(new CapsuleGeometry(.065,.5,4,10),mi);may.rotation.z=Math.PI/2;may.position.set(0,.74,.12);g.add(a,p,l,n,may);mat.add(g);return{g,a,p,l,n,may}});
 const cv=document.createElement('canvas');cv.width=256;cv.height=160;const tx=new CanvasTexture(cv);tx.colorSpace=SRGBColorSpace;const mieng=new Mesh(new PlaneGeometry(1.5,.94),new MeshBasicMaterial({map:tx,transparent:true}));mieng.position.set(0,-.62,1.66);mat.add(mieng);
 const veM=k=>{const c=cv.getContext('2d');c.clearRect(0,0,256,160);c.lineCap='round';c.lineWidth=15;c.strokeStyle='#17151f';c.fillStyle='#8f1020';c.beginPath();
  const nen=()=>{c.save();c.lineWidth=27;c.strokeStyle='#ffffff';c.stroke();c.restore();c.stroke()};
  if(k==='vui'){c.moveTo(62,42);c.lineTo(194,42);c.bezierCurveTo(194,156,62,156,62,42);c.closePath();nen();c.fill();c.fillStyle='#ff8fa0';c.beginPath();c.ellipse(128,112,34,18,0,0,7);c.fill()}
  else if(k==='ngu'){c.ellipse(128,72,17,20,0,0,7);nen();c.fill()}else if(k==='doi'){c.moveTo(88,72);c.lineTo(168,72);nen()}else if(k==='nghi'){c.moveTo(90,80);c.quadraticCurveTo(124,58,166,72);nen()}
  else if(k==='ngac'){c.ellipse(128,82,24,32,0,0,7);nen();c.fill()}else if(k==='cuoi'){c.moveTo(56,44);c.quadraticCurveTo(128,72,200,44);c.bezierCurveTo(196,150,60,150,56,44);c.closePath();nen();c.fill();c.fillStyle='#ff8fa0';c.beginPath();c.ellipse(128,112,38,16,0,0,7);c.fill()}else if(k==='nhay'){c.moveTo(80,66);c.quadraticCurveTo(140,112,186,50);nen()}else if(k==='thuong'){c.moveTo(92,62);c.quadraticCurveTo(128,92,164,62);nen()}else{c.moveTo(74,52);c.quadraticCurveTo(128,118,182,52);nen()}tx.needsUpdate=true};
 const gang=new MeshStandardMaterial({color:'#ffffff',roughness:.5}),tay=[-1,1].map(s=>{const m=new Mesh(new SphereGeometry(.34,24,18),gang);m.position.set(s*2.45,-.4,.5);than.add(m);return m}),chan=[-1,1].map(s=>{const m=new Mesh(new SphereGeometry(.42,24,18),new MeshStandardMaterial({color:'#e0202c',roughness:.5}));m.scale.set(1,.55,1.3);m.position.set(s*.75,-1.95,.4);sc.add(m);return m});
 let kieu='chao',hang=[],dang=null,xoay={x:.3,y:-.52},dich={...xoay},t0=performance.now(),nhap=0,dt=null,chay=0,nghe=null,tocdo=230;
 const nua=(m,goc)=>{const[a,l]=TRUC[m[0]];const q=new Quaternion().setFromAxisAngle(V[a],goc);for(const c of vien)if(Math.round(c.position[a])===l){c.position.applyQuaternion(q);c.quaternion.premultiply(q)}};
 const gon=()=>{for(const c of vien){c.position.set(Math.round(c.position.x),Math.round(c.position.y),Math.round(c.position.z));c.quaternion.normalize()}};
 const go=m=>TRUC[m[0]][2]*Math.PI/2*(m[1]==="'"?-1:m[1]==='2'?2:1);
 const ngay=s=>{for(const m of s.trim().split(/\s+/).filter(Boolean)){nua(m,go(m));gon()}};
 const datLai=()=>{hang=[];dang=null;for(const c of vien){c.position.set(...c.userData.goc);c.quaternion.identity()}};
 const api={canvas:ren.domElement,ngay,datLai,
  xoay(s,ms){if(ms)tocdo=ms;hang.push(...s.trim().split(/\s+/).filter(Boolean));return new Promise(r=>{hang.push(r)})},
  ban:()=>!!dang||hang.length>0,
  dat(k){kieu=k;veM(k);const ngu=k==='ngu',vui=k==='vui';for(const[i,m]of mats.entries()){m.a.visible=m.p.visible=m.l.visible=!ngu;m.n.visible=ngu;m.may.visible=!ngu;const s=i?1:-1;m.may.rotation.z=Math.PI/2+s*({ngac:-.1,cuoi:-.15,vui:-.12,thuong:-.42,nghi:i?-.3:.1,doi:.18}[k]||-.05);m.may.position.y=({ngac:1.0,cuoi:.84,vui:.86,nghi:i?.92:.7,doi:.6}[k]||.76);m.p.position.x=k==='doi'?.17:k==='nghi'?.13:0;m.p.position.y=k==='nghi'?.16:k==='thuong'?-.03:0;m.l.position.x=m.p.position.x+.07;m.l.position.y=m.p.position.y+.09}
   const y={ngac:[1.2,1.2],cuoi:[-.9,-.9],nhay:[-.6,1.0],tap:[-.6,.75],vui:[1.5,1.5],chao:[-.6,1.25],ngu:[-1.1,-1.1],doi:[-.5,-.5],nghi:[-.7,.1],thuong:[-.6,.6]}[k]||[-.5,-.5];tay.forEach((m,i)=>m.userData.y=y[i]);tay[1].userData.x=k==='nghi'?1.9:2.45;tay[0].userData.x=-2.45},
  /* mắt nổi lên khi mặt trước được nhìn thấy */
  ve(t=performance.now(),tinh=false){const s=(t-t0)/1000,b=tinh?0:Math.sin(s*2)*.07;than.position.y=b;xoay.x+=(dich.x-xoay.x)*.14;xoay.y+=(dich.y-xoay.y)*.14;than.rotation.set(xoay.x,xoay.y+(tinh?0:Math.sin(s*.8)*.05),kieu==='ngu'?.1:0);
   tay.forEach((m,i)=>{const w=!tinh&&(kieu==='vui'||(kieu==='chao'&&i))?Math.sin(s*7+i)*.16:0;m.position.set(m.userData.x,m.userData.y+w+b*.6,.6)});
   const chop=!tinh&&kieu!=='ngu'&&(s%3.7)<.12?.1:1;mats.forEach(m=>m.g.scale.y=chop);
   if(kieu==='cuoi'||kieu==='nhay')mats.forEach((m,i)=>{if(kieu==='cuoi'||i===1){m.a.visible=m.p.visible=m.l.visible=false;m.n.visible=true;m.may.visible=false;m.n.scale.set(1.9,1.15,1.6);m.n.rotation.z=Math.PI/2+(kieu==='cuoi'?(i?-.22:.22):-.15)}});if(dt&&!tinh){const q=(t-dt.t)/dt.ms;if(q>=1){dt=null;than.position.x=0;cam.position.y=1.1}else if(dt.k==='nhun'){const y=Math.abs(Math.sin(q*Math.PI*2))*(1-q)*.9;than.position.y+=y;chan.forEach(m=>m.position.y=-1.95+y*.7)}else if(dt.k==='lac')than.rotation.z=Math.sin(q*Math.PI*6)*(1-q)*.16;else than.rotation.y+=(1-(1-q)**3)*Math.PI*2}else chan.forEach(m=>m.position.y=-1.95);ren.render(sc,cam)},
  /* động tác ngắn: nhun, lac, xoay */
  nay(k){if(k)dt={k,t:performance.now(),ms:k==='xoay'?1100:750}},
  nhip(t){if(!dang&&hang.length){const m=hang.shift();if(typeof m==='function'){m();return}dang={m,t,goc:go(m),da:0}}if(dang){const p=Math.min(1,(t-dang.t)/(tocdo*(dang.m[1]==='2'?1.4:1))),e=p<.5?2*p*p:1-2*(1-p)*(1-p),g=dang.goc*e;const[a,l]=TRUC[dang.m[0]];dang.ds??=vien.filter(c=>Math.round(c.position[a])===l);const q=new Quaternion().setFromAxisAngle(V[a],g-dang.da);dang.ds.forEach(c=>{c.position.applyQuaternion(q);c.quaternion.premultiply(q)});dang.da=g;if(p===1){gon();dang=null;nghe?.()}}},
  gan(el,w,h){api.go();ren.setSize(w,h,false);ren.domElement.style.cssText=`width:${w}px;height:${h}px;display:block;touch-action:none`;cam.aspect=w/h;cam.zoom=Math.min(1,w/h/1.2);cam.updateProjectionMatrix();el.replaceChildren(ren.domElement);api.ve();const id=++chay;let tr=0,cham=0;const v=t=>{if(id!==chay||!ren.domElement.isConnected)return;requestAnimationFrame(v);if(document.hidden||t-tr<(cham>8?60:22))return;if(tr&&t-tr>90&&t-tr<1500){if(++cham===9)ren.setPixelRatio(1)}tr=t;api.nhip(t);api.ve(t)};requestAnimationFrame(v)},
  go(){chay++;ren.domElement.remove()},
  huong(x,y){dich.x=Math.max(-1.2,Math.min(1.2,x));dich.y=y},get h(){return{...dich}},
  anh(k,px=260,o={}){const cu=kieu;ren.setSize(px,px,false);cam.aspect=1;cam.zoom=o.z||1.28;cam.updateProjectionMatrix();api.dat(k);const l={...xoay};xoay={x:o.x??.24,y:o.y??-.3};const d={...dich};dich={...xoay};api.ve(0,true);const u=ren.domElement.toDataURL('image/png');xoay=l;dich=d;api.dat(cu);return u},
  xong(f){nghe=f},
  trang(){return vien.map(c=>[c.userData.goc.join(),[c.position.x,c.position.y,c.position.z].map(Math.round).join(),['x','y','z'].map(a=>{const v=V[a].clone().applyQuaternion(c.quaternion);return[v.x,v.y,v.z].map(Math.round).join()}).join('|')])}};
 api.dat('chao');return api}
/* Hình khối trong bài toán: trụ, nón, cầu trong hộp trụ, bi trong cốc. Kéo để xoay. */
let R3=null;
export function hinhKhoi(el,h){try{
 R3??=new WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R3.setPixelRatio(Math.min(2,devicePixelRatio||1));const W=380,H=330;R3.setSize(W,H,false);const c=R3.domElement;c.style.cssText=`width:${W}px;height:${H}px;touch-action:none;cursor:grab`;c.setAttribute('role','img');c.setAttribute('aria-label','Hình khối, kéo để xoay');el.replaceChildren(c);
 const sc=new Scene(),g=new Group(),cam=new PerspectiveCamera(30,W/H,.1,50);cam.position.set(0,0,8.4);sc.add(g,new HemisphereLight('#ffffff','#b8c4e6',2.4));const dl=new DirectionalLight('#ffffff',1.6);dl.position.set(3,5,6);sc.add(dl);
 const kinh=(m,o=.32)=>new MeshStandardMaterial({color:m,transparent:true,opacity:o,roughness:.5,depthWrite:false}),dac=m=>new MeshStandardMaterial({color:m,roughness:.35}),muc=new LineBasicMaterial({color:'#17151f'});
 const doan=(a,b,m,d=.035)=>{const v=new Vector3(...b).sub(new Vector3(...a)),x=new Mesh(new CylinderGeometry(d,d,v.length(),10),new MeshBasicMaterial({color:m}));x.position.copy(new Vector3(...a).addScaledVector(v,.5));x.quaternion.setFromUnitVectors(new Vector3(0,1,0),v.clone().normalize());g.add(x)};
 const vong=(r,y)=>{const p=[];for(let i=0;i<=72;i++)p.push(new Vector3(r*Math.cos(i*Math.PI/36),y,r*Math.sin(i*Math.PI/36)));g.add(new Line(new BufferGeometry().setFromPoints(p),muc))};
 if(h.loai==='tru'||h.loai==='non'){const k=3.1/Math.max(h.h,h.r*2),r=h.r*k,y=h.h*k/2;if(h.loai==='tru'){g.add(new Mesh(new CylinderGeometry(r,r,2*y,64),kinh('#1f5fe0')));vong(r,y);vong(r,-y);doan([0,-y,0],[0,y,0],'#1f5fe0');doan([0,y,0],[r,y,0],'#c8172b')}else{g.add(new Mesh(new ConeGeometry(r,2*y,64),kinh('#1f5fe0')));vong(r,-y);doan([0,-y,0],[0,y,0],'#1f5fe0');doan([0,-y,0],[r,-y,0],'#c8172b');doan([r,-y,0],[0,y,0],'#c2500a')}}
 else if(h.loai==='caotru'){const r=1.45;g.add(new Mesh(new SphereGeometry(r,48,32),dac('#ff8a1c')),new Mesh(new CylinderGeometry(r,r,2*r,64),kinh('#1f5fe0',.22)));vong(r,r);vong(r,-r)}
 else{const k=1.5/h.R,r=h.r*k,y=1.5;g.add(new Mesh(new CylinderGeometry(1.5,1.5,2*y,64,1,true),kinh('#8bb3ff',.25)),new Mesh(new CylinderGeometry(1.48,1.48,1.9,64),kinh('#1f5fe0',.3)));g.children.at(-1).position.y=-y+.95;vong(1.5,y);vong(1.5,-y);vong(1.48,-y+1.9);const n=h.n;for(let i=0;i<n;i++){const b=new Mesh(new SphereGeometry(r,32,24),dac('#c8172b')),a=i*Math.PI*2/Math.max(1,n-1),d=i?Math.min(1.45-r,2.02*r):0;b.position.set(d*Math.cos(a),-y+r,d*Math.sin(a));g.add(b)}}
 g.rotation.set(.38,-.5,0);const ve=()=>R3.render(sc,cam);ve();let m=null;c.onpointerdown=e=>{m=[e.clientX,e.clientY,g.rotation.x,g.rotation.y];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!m)return;g.rotation.x=Math.max(-1.3,Math.min(1.3,m[2]+(e.clientY-m[1])*.01));g.rotation.y=m[3]+(e.clientX-m[0])*.012;ve()};c.onpointerup=c.onpointercancel=()=>m=null;return true}catch(e){return false}}
