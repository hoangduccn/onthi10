/* ===== Các dạng câu hỏi =====
   Muốn thêm dạng mới: thêm một mục ở đây (ve: vẽ ô trả lời, doc: gom câu trả lời khi rời câu, du: đã đủ để tính là trả lời chưa) và một nhánh chấm trong cham() ở may.js. */
const DANG={
tn:{ve(o,x,chon){const dai=Math.max(...x.op.map(y=>phang(y).length));o.innerHTML=`<div class="ch ${dai<=34&&!x.p?'hai':''} ${dai>60||x.p?'nhieu':''}" role="radiogroup" aria-label="Đáp án">${x.op.map((y,j)=>`<button type="button" role="radio" data-o="${j}" aria-checked="${x.v===y}">${mk(y)}</button>`).join('')}</div>`;
  o.querySelectorAll('[data-o]').forEach(y=>y.onclick=()=>{chon(x.op[+y.dataset.o],+y.dataset.o);DANG.tn.moi(o,x)})},
 moi(o,x){o.querySelectorAll('[data-o]').forEach(y=>y.setAttribute('aria-checked',x.v===x.op[+y.dataset.o]))},doc:()=>true},
so:{ve(o,x,chon){o.innerHTML=`<div class="on">${x.a.map((_,j)=>`<label>${x.lb?mk(x.lb[j]):'Đáp số'} <input type="text" id="o${j}" autocomplete="off" value="${esc(Array.isArray(x.v)?x.v[j]:'')}"></label>`).join('')}${x.u?`<span>${x.u}</span>`:''}</div>`;o.querySelectorAll('input').forEach(y=>y.onchange=()=>DANG.so.doc(o,x,chon));if(x.v===null)o.querySelector('input').focus({preventScroll:true})},
 moi(o,x){if(!Array.isArray(x.v))o.querySelectorAll('input').forEach(y=>y.value='')},
 doc(o,x,chon){const v=[...o.querySelectorAll('.on input')].map(y=>y.value.trim());if(!v.length)return true;if(v.every(y=>!y)){if(x.v!=='(chịu)'&&x.v!==null)chon(null);return true}chon(v);return v.every(y=>docSo(y,x.u))}},
xep:{ve(o,x,chon,vua){const v=Array.isArray(x.v)?x.v:x.xao,m=d=>`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="${d?'M3 6l5 5 5-5':'M3 10l5-5 5 5'}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  o.innerHTML=`<ol class="xep">${v.map((b,i)=>`<li class="${b===vua?'vua':''}"><span>${mk(x.b[b])}</span><span class="nv"><button type="button" data-x="${i}" data-d="-1" aria-label="Đưa bước ${i+1} lên" ${i?'':'disabled'}>${m(0)}</button><button type="button" data-x="${i}" data-d="1" aria-label="Đưa bước ${i+1} xuống" ${i<v.length-1?'':'disabled'}>${m(1)}</button></span></li>`).join('')}</ol>`;
  o.querySelectorAll('[data-x]').forEach(y=>y.onclick=()=>{const i=+y.dataset.x,j=i+ +y.dataset.d,w=v.slice();[w[i],w[j]]=[w[j],w[i]];chon(w);DANG.xep.ve(o,x,chon,w[j]);const z=o.querySelector(`[data-x="${j}"][data-d="${y.dataset.d}"]:not(:disabled)`)||o.querySelector(`[data-x="${j}"]:not(:disabled)`);z?.focus()})},
 moi(){},doc:()=>true}};
