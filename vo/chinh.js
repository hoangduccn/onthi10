/* Vỏ phần mềm: mở cửa sổ, giữ dữ liệu trên máy, gọi cập nhật. Dữ liệu nằm ngoài thư mục mã nguồn nên cập nhật không đụng tới. */
const{app,BrowserWindow,ipcMain,shell,Menu,clipboard}=require('electron');const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const GOC=path.resolve(__dirname,'..'),THU=process.argv.includes('--kiem-tra');
/* Cài đúng chỗ thì có dạng OnThi10/phanmem và OnThi10/dulieu */
const NHA=process.env.ONTHI_NHA||(path.basename(GOC)==='phanmem'?path.dirname(GOC):path.join(app.getPath('home'),'OnThi10'));
const DL=THU?fs.mkdtempSync(path.join(app.getPath('temp'),'onthi-kiem-')):path.join(NHA,'dulieu'),F=path.join(DL,'ho-so.json'),LUU=path.join(DL,'sao-luu');
app.setPath('userData',THU?path.join(DL,'tam'):path.join(NHA,'tam'));app.setAppUserModelId('vn.onthi10');Menu.setApplicationMenu(null);app.commandLine.appendSwitch('enable-unsafe-swiftshader');
let cua=null;const ngay=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const docJSON=f=>{try{const t=fs.readFileSync(f,'utf8');const o=JSON.parse(t);return o&&Array.isArray(o.ses)?t:null}catch(e){return null}};
const ghiChac=(f,t)=>{const tam=f+'.tam',h=fs.openSync(tam,'w');try{fs.writeSync(h,t);fs.fsyncSync(h)}finally{fs.closeSync(h)}fs.renameSync(tam,f)};
/* File hồ sơ hỏng thì không tự lấy bản khác và cũng không ghi gì lên, chờ người dùng chọn bản sao lưu */
const hongHoSo=()=>{fs.mkdirSync(LUU,{recursive:true});return fs.existsSync(F)?!docJSON(F):fs.existsSync(F+'.truoc')};
const tenLuu=f=>f==='ho-so.json.truoc'?F+'.truoc':/^[\w.-]+\.json$/.test(f)?path.join(LUU,f):null;
const dsSaoLuu=()=>[...(fs.existsSync(F+'.truoc')?[F+'.truoc']:[]),...fs.readdirSync(LUU).filter(x=>/\.json$/.test(x)).map(x=>path.join(LUU,x))].map(f=>{const t=docJSON(f);if(!t)return null;const o=JSON.parse(t),c=o.ses.at(-1);return{f:path.basename(f),luc:fs.statSync(f).mtimeMs,buoi:o.ses.length,cuoi:c?c.start:0}}).filter(Boolean).sort((a,b)=>b.cuoi-a.cuoi||b.buoi-a.buoi||b.luc-a.luc);
const docHoSo=()=>{if(hongHoSo())throw Error('Hồ sơ hỏng');return fs.existsSync(F)?docJSON(F):null};
const chonLuu=f=>{const p=tenLuu(f),t=p&&docJSON(p);if(!t)return false;if(fs.existsSync(F))fs.renameSync(F,path.join(DL,`ho-so-hong-${Date.now()}.json`));ghiChac(F,t);return true};
const ANH=path.join(DL,'bai-viet-tay'),tenAnh=f=>/^[\w.-]+$/.test(f)&&!f.includes('..')?path.join(ANH,f):null;
let lanTruoc=0;
const ghiHoSo=t=>{JSON.parse(t);if(hongHoSo())throw Error('Hồ sơ hỏng, chưa chọn bản sao lưu');const s=path.join(LUU,ngay()+'.json');if(fs.existsSync(F)){if(!fs.existsSync(s)){fs.copyFileSync(F,s);const cu=fs.readdirSync(LUU).filter(x=>/^\d{4}-\d\d-\d\d\.json$/.test(x)).sort();cu.slice(0,Math.max(0,cu.length-90)).forEach(x=>fs.rmSync(path.join(LUU,x),{force:true}))}if(Date.now()-lanTruoc>6e4){fs.copyFileSync(F,F+'.truoc');lanTruoc=Date.now()}}ghiChac(F,t)};
const dong=(k,f)=>ipcMain.on(k,(e,...a)=>{try{e.returnValue=f(...a)}catch(x){console.error(k,x.message);e.returnValue=k==='doc'?{loi:x.message}:false}});
dong('doc',()=>({t:docHoSo()}));dong('ghi',t=>{ghiHoSo(t);return true});
dong('hong',()=>hongHoSo());dong('ds-sao-luu',()=>dsSaoLuu());dong('doc-sao-luu',f=>{const p=tenLuu(f);return p?docJSON(p):null});dong('chon-luu',chonLuu);
dong('sao-luu-ngay',()=>{if(!docJSON(F))return false;fs.copyFileSync(F,path.join(LUU,`truoc-khoi-phuc-${ngay()}-${Date.now()%1e8}.json`));return true});
dong('co-anh',()=>{if(!fs.existsSync(ANH))return{n:0,mb:0};const a=fs.readdirSync(ANH);return{n:a.length,mb:a.reduce((x,f)=>x+fs.statSync(path.join(ANH,f)).size,0)/1048576}});
dong('xoa-anh',ds=>{let n=0;for(const f of ds){const p=tenAnh(f);if(p&&fs.existsSync(p)){fs.rmSync(p);n++}}return n});
dong('phien-ban',()=>JSON.parse(fs.readFileSync(path.join(GOC,'cap-nhat.json'),'utf8'))[0]);
dong('chep',t=>{clipboard.writeText(String(t));return true});
ipcMain.on('nhat-ky-moi',(e,t)=>{try{ghiChac(path.join(DL,'nhat-ky-moi-nhat.json'),t)}catch(x){}});
ipcMain.on('toan-man',(e,b)=>{if(!cua||THU)return;cua.setFullScreen(!!b);if(b){cua.focus();cua.setAlwaysOnTop(false)}});
ipcMain.on('mo-thu-muc',()=>shell.openPath(DL));
/* Bản mới có thể kèm Electron mới nên mở lại bằng đúng bản ghi trong dien.txt */
ipcMain.on('mo-lai',()=>{const o={args:[GOC]};try{const b=fs.readFileSync(path.join(GOC,'dien.txt'),'utf8').trim().split(/\s+/)[0],x=path.join(NHA,'electron',b,'OnThi10.exe');if(fs.existsSync(x))o.execPath=x}catch(e){}app.relaunch(o);app.exit(0)});
ipcMain.handle('xuat',(e,ten,t)=>{if(!/^[\w.-]+\.(json|txt)$/.test(ten))return false;const f=path.join(app.getPath('downloads'),ten);fs.writeFileSync(f,t);shell.showItemInFolder(f);return true});
ipcMain.handle('anh',(e,ten,b)=>{const p=tenAnh(ten);if(!p)return false;fs.mkdirSync(ANH,{recursive:true});fs.writeFileSync(p,Buffer.from(b));return true});
ipcMain.handle('doc-anh',(e,ten)=>{const p=tenAnh(ten);return p&&fs.existsSync(p)?fs.readFileSync(p):null});
ipcMain.on('mo-anh',(e,ten)=>{const p=tenAnh(ten);p&&fs.existsSync(p)?shell.showItemInFolder(p):shell.openPath(DL)});
/* Gỡ: chạy cùng file lệnh mà Windows Settings gọi */
const GO=path.join(GOC,'cong-cu','go-bo.ps1');
ipcMain.on('go',()=>{if(process.platform!=='win32')return;spawn('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-WindowStyle','Hidden','-File',GO],{detached:true,stdio:'ignore',cwd:app.getPath('temp'),windowsHide:true}).unref()});
/* Ghi tên vào danh sách ứng dụng của Windows để gỡ được trong Settings. Máy đã cài bản cũ thì lần mở đầu tiên sẽ tự ghi */
const dangKy=()=>{if(process.platform!=='win32'||THU||path.basename(GOC)!=='phanmem')return;let ban='';try{ban=JSON.parse(fs.readFileSync(path.join(GOC,'cap-nhat.json'),'utf8'))[0].ban}catch(e){}const K='HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\OnThi10';for(const[n,t,v]of[['DisplayName','REG_SZ','Ôn thi vào 10'],['DisplayVersion','REG_SZ',ban],['Publisher','REG_SZ','Gia đình'],['DisplayIcon','REG_SZ',path.join(GOC,'vo','bieu-tuong.ico')],['InstallLocation','REG_SZ',NHA],['UninstallString','REG_SZ',`powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "${GO}"`],['NoModify','REG_DWORD','1'],['NoRepair','REG_DWORD','1']])spawn('reg.exe',['add',K,'/v',n,'/t',t,'/d',v,'/f'],{windowsHide:true,stdio:'ignore'}).on('error',()=>{})};
/* Cập nhật: cùng một file lệnh với biểu tượng ngoài màn hình nền */
ipcMain.handle('cap-nhat',(e,viec)=>new Promise(r=>{if(!['kiem','chay','lui'].includes(viec))return r({ok:false,loi:'Lệnh lạ.'});if(process.platform!=='win32')return r({ok:false,loi:'Chỉ cập nhật được trên Windows.'});
 const p=spawn('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(GOC,'cong-cu','cap-nhat.ps1'),'-Viec',viec,'-May'],{windowsHide:true,env:{...process.env,ONTHI_NHA:NHA}});let o='',l='';p.stdout.on('data',d=>o+=d.toString('utf8'));p.stderr.on('data',d=>l+=d.toString('utf8'));p.on('error',x=>r({ok:false,loi:x.message}));p.on('close',()=>{const m=o.match(/KETQUA:(.*)/);try{r(JSON.parse(m[1]))}catch(x){r({ok:false,loi:(l||o||'Không có phản hồi').trim().slice(-300)})}})}));
ipcMain.on('bao-cao',(e,t)=>{if(!THU)return;const k=JSON.parse(t);console.log('KIEMTRA:'+t);const f=process.env.ONTHI_BAOCAO;if(f)fs.writeFileSync(f,t);app.exit(k.ok?0:1)});
const mo=()=>{cua=new BrowserWindow({width:1366,height:820,minWidth:1024,minHeight:640,show:false,backgroundColor:'#ffffff',icon:path.join(GOC,'vo','bieu-tuong.png'),title:'Ôn thi vào 10',webPreferences:{preload:path.join(__dirname,'cau-noi.js'),contextIsolation:true,nodeIntegration:false,sandbox:true,backgroundThrottling:false,spellcheck:false}});
 cua.webContents.setWindowOpenHandler(()=>({action:'deny'}));cua.webContents.on('will-navigate',e=>e.preventDefault());cua.on('leave-full-screen',()=>cua.webContents.send('thoat-toan-man'));
 if(!THU)cua.once('ready-to-show',()=>{cua.maximize();cua.show()});cua.webContents.on('render-process-gone',(e,d)=>{if(THU){console.log('KIEMTRA:'+JSON.stringify({ok:false,loi:['trang bị tắt: '+d.reason]}));app.exit(1)}else cua.reload()});
 if(THU){const hong=t=>{const k=JSON.stringify({ok:false,loi:[t]});console.log('KIEMTRA:'+k);if(process.env.ONTHI_BAOCAO)fs.writeFileSync(process.env.ONTHI_BAOCAO,k);app.exit(1)};cua.webContents.on('console-message',(...a)=>{const m=String(a[0]?.message??a[2]??'');if(m&&!/GL Driver/.test(m))console.log('trang:',m);if(/^Uncaught .*Error/.test(m))hong(m.slice(0,200))});setTimeout(()=>hong('quá 4 phút chưa xong'),24e4)}
 cua.loadFile(path.join(GOC,'app','index.html'),THU?{query:{kiemtra:'1'}}:{})};
if(!THU&&!app.requestSingleInstanceLock())app.quit();else{app.on('second-instance',()=>{if(cua){if(cua.isMinimized())cua.restore();cua.focus()}});app.whenReady().then(()=>{mo();dangKy()});app.on('window-all-closed',()=>app.quit())}
