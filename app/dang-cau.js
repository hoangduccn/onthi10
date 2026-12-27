/* ===== Các dạng câu hỏi =====
   Muốn thêm dạng mới: thêm một mục ở đây (ve: vẽ ô trả lời, doc: gom câu trả lời khi rời câu, du: đã đủ để tính là trả lời chưa) và một nhánh chấm trong cham() ở may.js. */
const DANG={
tn:{ve(o,x,chon){const dai=Math.max(...x.op.map(y=>phang(y).length));o.innerHTML=`<div class="ch ${dai<=34&&!x.p?'hai':''} ${dai>60||x.p?'nhieu':''}" role="radiogroup" aria-label="Đáp án">${x.op.map((y,j)=>`<button type="button" role="radio" data-o="${j}" aria-checked="${x.v===y}">${mk(y)}</button>`).join('')}</div>`;
  o.querySelectorAll('[data-o]').forEach(y=>y.onclick=()=>{chon(x.op[+y.dataset.o],+y.dataset.o);DANG.tn.moi(o,x)})},
 moi(o,x){o.querySelectorAll('[data-o]').forEach(y=>y.setAttribute('aria-checked',x.v===x.op[+y.dataset.o]))},doc:()=>true},
so:{ve(o,x,chon){o.innerHTML=`<div class="on">${x.a.map((_,j)=>`<label>${x.lb?mk(x.lb[j]):'Đáp số'} <input type="text" id="o${j}" autocomplete="off" value="${esc(Array.isArray(x.v)?x.v[j]:'')}"></label>`).join('')}${x.u?`<span>${x.u}</span>`:''}</div>`;o.querySelectorAll('input').forEach(y=>y.onchange=()=>DANG.so.doc(o,x,chon));if(x.v===null)o.querySelector('input').focus({preventScroll:true})},
 moi(o,x){if(!Array.isArray(x.v))o.querySelectorAll('input').forEach(y=>y.value='')},
 doc(o,x,chon){const v=[...o.querySelectorAll('.on input')].map(y=>y.value.trim());if(!v.length)return true;if(v.every(y=>!y)){if(!KHONGLAM.test(x.v??'(chịu)'))chon(null);return true}chon(v);return v.every(y=>docSo(y,x.u))}},
xep:{ve(o,x,chon,vua){const v=Array.isArray(x.v)?x.v:x.xao,m=d=>`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="${d?'M3 6l5 5 5-5':'M3 10l5-5 5 5'}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  o.innerHTML=`<ol class="xep">${v.map((b,i)=>`<li class="${b===vua?'vua':''}"><span>${mk(x.b[b])}</span><span class="nv"><button type="button" data-x="${i}" data-d="-1" aria-label="Đưa bước ${i+1} lên" ${i?'':'disabled'}>${m(0)}</button><button type="button" data-x="${i}" data-d="1" aria-label="Đưa bước ${i+1} xuống" ${i<v.length-1?'':'disabled'}>${m(1)}</button></span></li>`).join('')}</ol>`;
  o.querySelectorAll('[data-x]').forEach(y=>y.onclick=()=>{const i=+y.dataset.x,j=i+ +y.dataset.d,w=v.slice();[w[i],w[j]]=[w[j],w[i]];chon(w);DANG.xep.ve(o,x,chon,w[j]);const z=o.querySelector(`[data-x="${j}"][data-d="${y.dataset.d}"]:not(:disabled)`)||o.querySelector(`[data-x="${j}"]:not(:disabled)`);z?.focus()})},
 moi(){},doc:()=>true},
/* Gõ từ hoặc cụm từ */
go:{ve(o,x,chon){o.innerHTML=`<div class="on dai"><label>Trả lời <input type="text" id="o0" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(x.v&&!KHONGLAM.test(x.v)?x.v:'')}"></label>${x.goi?`<span class="mo">${mk(x.goi)}</span>`:''}</div>`;const y=o.querySelector('input');y.onchange=()=>DANG.go.doc(o,x,chon);if(x.v===null)y.focus({preventScroll:true})},
 moi(o,x){if(x.v===null||KHONGLAM.test(x.v))o.querySelector('input').value=''},
 doc(o,x,chon){const y=o.querySelector('#o0');if(!y)return true;const v=y.value.trim();if(!v){if(!KHONGLAM.test(x.v??'(chịu)'))chon(null);return true}chon(v);return true}},
/* Bấm từng từ để ghép thành câu, bấm lại để trả về */
tu:{ve(o,x,chon){const v=Array.isArray(x.v)?x.v:[],nut=(i,k)=>`<button type="button" class="tu" data-${k}="${i}">${esc(x.tu[i])}</button>`,dat=w=>{chon(w.length?w:null);DANG.tu.ve(o,x,chon)};
  o.innerHTML=`<div class="ghep" aria-label="Câu đang ghép">${v.map(i=>nut(i,'bo')).join('')||'<span class="mo">Bấm các từ bên dưới theo thứ tự</span>'}${v.length===x.tu.length?`<b>${esc(x.dau||'')}</b>`:''}</div><div class="tus">${x.tu.map((_,i)=>v.includes(i)?'':nut(i,'lay')).join('')}</div>`;
  o.querySelectorAll('[data-lay]').forEach(y=>y.onclick=()=>dat([...v,+y.dataset.lay]));o.querySelectorAll('[data-bo]').forEach(y=>y.onclick=()=>dat(v.filter(i=>i!==+y.dataset.bo)))},
 moi(o,x){if(!Array.isArray(x.v))DANG.tu.ve(o,x,(v,vt)=>chon(x,v,vt))},doc:()=>true},
/* Nối mỗi ý bên trái với một ý bên phải */
gh:{ve(o,x,chon){const v=Array.isArray(x.v)?x.v:x.b.map(()=>null);o.innerHTML=`<div class="noicap">${x.b.map((b,i)=>`<label><span>${mk(b[0])}</span><select data-g="${i}"><option value="">Chọn</option>${x.phai.map((p,j)=>`<option value="${j}" ${v[i]===j?'selected':''}>${esc(phang(p))}</option>`).join('')}</select></label>`).join('')}</div>`;
  o.querySelectorAll('select').forEach(y=>y.onchange=()=>{const w=[...o.querySelectorAll('select')].map(z=>z.value===''?null:+z.value);chon(w.every(z=>z===null)?null:w)})},
 moi(o,x){if(!Array.isArray(x.v))o.querySelectorAll('select').forEach(y=>y.value='')},doc:()=>true},
/* Bốn ý, mỗi ý đúng hay sai */
ds:{ve(o,x,chon){const v=Array.isArray(x.v)?x.v:x.b.map(()=>null);o.innerHTML=`<div class="dsai">${x.b.map((b,i)=>`<div role="radiogroup" aria-label="Ý ${'abcdef'[i]}"><span>${abc(i)}${mk(b[0])}</span>${[[true,'Đúng'],[false,'Sai']].map(([k,t])=>`<button type="button" class="chip" role="radio" aria-checked="${v[i]===k}" data-i="${i}" data-k="${k?1:0}">${t}</button>`).join('')}</div>`).join('')}</div>`;
  o.querySelectorAll('[data-i]').forEach(y=>y.onclick=()=>{const w=(Array.isArray(x.v)?x.v:x.b.map(()=>null)).slice();w[+y.dataset.i]=y.dataset.k==='1';chon(w);DANG.ds.moi(o,x)})},
 moi(o,x){const v=Array.isArray(x.v)?x.v:[];o.querySelectorAll('[data-i]').forEach(y=>y.setAttribute('aria-checked',v[+y.dataset.i]===(y.dataset.k==='1')))},doc:()=>true}};
