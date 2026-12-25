/* Đo độ lặp: giả lập học đều nhiều tuần, đếm câu cố định bị giao lại từ đầu (không kể câu từng sai được cố ý cho làm lại).
   Chạy: node kiem/lap.js [số tuần] */
const N=require('./nap');const TUAN=+process.argv[2]||4,NGS=864e5,goc=Date.now;let gio=new Date(2026,11,28,19).getTime();Date.now=()=>gio;
N.dat(N.vaS(N.moi()));const S=N.lay().S;S.cfg.show1=45;S.bat=gio-30*NGS;
const thay=new Map(),lap={},tong={},theoTuan=[];const mon=t=>N.TP[t][0];
for(let ng=0;ng<TUAN*7;ng++){const tu=Math.floor(ng/7);theoTuan[tu]??={toan:[0,0],anh:[0,0],van:[0,0]};
 /* từ tuần 7 coi như lớp đã học sang học kỳ II */
 if(ng===42)for(const k in S.cfg.on)S.cfg.on[k]=true;
 for(let luot=0;luot<2;luot++){gio=new Date(2026,11,28+ng,18+luot).getTime();if(luot&&ng%7!==6)continue;const m=N.nhiemVu()[0];if(!m)continue;const b=N.taoBuoi(m.kind,m.sub);
  for(const p of b.e.phan){if(p.k==='nghi'||p.k==='tay')continue;for(let v=0;v<5;v++){const L=p.k==='do'?N.luotDo(p,b):v?null:p.L||{ds:N.soanDe(p.sub,N.soCau(p.n))};if(!L)break;if(p.k==='de')p.sl=L.ds.length;
   for(const x of L.ds){const s=mon(x.t),khoa=/^(kind)$/.test(x.kind)?x.id:x.kind==='so'?x.id+'|'+x.q:x.id,co=x.mode==='câu từng sai';tong[s]=(tong[s]||0)+1;theoTuan[tu][s][1]++;if(thay.has(khoa)&&!co){lap[s]=(lap[s]||0)+1;theoTuan[tu][s][0]++}thay.set(khoa,ng);
    const d=Math.random()<Math.min(.9,.64+ng*.003);x.v=x.kind==='tn'?(d?x.dung:x.op.find(o=>o!==x.dung)):x.kind==='xep'?(d?x.b.map((_,i)=>i):x.xao):(d?x.a.map(a=>String(Math.round(a*1e6)/1e6).replace('.',',')):x.a.map(()=>'99999'));x.doi=[x.v];x.ms=32e3;x.msc=22e3;x.at=gio}
   const k=N.nopLuot(b,L);if(p.k==='do'){const a=b.ans.slice(-k.tong);if(p.r<3)p.ts.forEach((T,i)=>T.r.push({ok:a[i].ok,lv:L.ds[i].lv}));else p.dr=a.map(y=>y.ok);p.r++}}if(p.k==='do')N.ketDo(b,p)}
  if(b.kind==='thu')b.diem=10;N.ketBuoi(b,'thử')}}
Date.now=goc;const pt=(a,b)=>b?Math.round(a/b*100)+'%':'–';
console.log(`Học ${TUAN} tuần, ${S.ses.length} buổi. Câu giao lại nguyên văn: `+['toan','anh','van'].map(s=>`${s} ${lap[s]||0}/${tong[s]} (${pt(lap[s]||0,tong[s])})`).join(', '));
if(TUAN>4)console.log('Theo từng 4 tuần:',Array.from({length:Math.ceil(TUAN/4)},(_,i)=>['toan','anh','van'].map(s=>{const g=theoTuan.slice(i*4,i*4+4);return s+' '+pt(g.reduce((a,x)=>a+x[s][0],0),g.reduce((a,x)=>a+x[s][1],0))}).join(' ')).join(' | '));
module.exports={lap,tong};
