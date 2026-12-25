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
/* Đọc hồ sơ; file hỏng thì lấy bản ngay trước, rồi tới bản sao lưu mới nhất */
const docHoSo=()=>{fs.mkdirSync(LUU,{recursive:true});if(!fs.existsSync(F)&&!fs.existsSync(F+'.truoc'))return null;const c=[F,F+'.truoc',...fs.readdirSync(LUU).filter(x=>/\.json$/.test(x)).sort().reverse().map(x=>path.join(LUU,x))];for(const f of c){const t=docJSON(f);if(t){if(f!==F&&fs.existsSync(F))fs.copyFileSync(F,path.join(DL,`ho-so-hong-${Date.now()}.json`));return t}}throw Error('Không đọc được hồ sơ')};
let lanTruoc=0;
const ghiHoSo=t=>{JSON.parse(t);const s=path.join(LUU,ngay()+'.json');if(fs.existsSync(F)){if(!fs.existsSync(s)){fs.copyFileSync(F,s);const cu=fs.readdirSync(LUU).filter(x=>/^\d{4}-\d\d-\d\d\.json$/.test(x)).sort();cu.slice(0,Math.max(0,cu.length-90)).forEach(x=>fs.rmSync(path.join(LUU,x),{force:true}))}if(Date.now()-lanTruoc>6e4){fs.copyFileSync(F,F+'.truoc');lanTruoc=Date.now()}}ghiChac(F,t)};
const dong=(k,f)=>ipcMain.on(k,(e,...a)=>{try{e.returnValue=f(...a)}catch(x){console.error(k,x.message);e.returnValue=k==='doc'?{loi:x.message}:false}});
dong('doc',()=>({t:docHoSo()}));dong('ghi',t=>{ghiHoSo(t);return true});
dong('phien-ban',()=>JSON.parse(fs.readFileSync(path.join(GOC,'cap-nhat.json'),'utf8'))[0]);
dong('chep',t=>{clipboard.writeText(String(t));return true});
ipcMain.on('nhat-ky-moi',(e,t)=>{try{ghiChac(path.join(DL,'nhat-ky-moi-nhat.json'),t)}catch(x){}});
ipcMain.on('toan-man',(e,b)=>{if(!cua||THU)return;cua.setFullScreen(!!b);if(b){cua.focus();cua.setAlwaysOnTop(false)}});
ipcMain.on('mo-thu-muc',()=>shell.openPath(DL));
/* Bản mới có thể kèm Electron mới nên mở lại bằng đúng bản ghi trong dien.txt */
ipcMain.on('mo-lai',()=>{const o={args:[GOC]};try{const b=fs.readFileSync(path.join(GOC,'dien.txt'),'utf8').trim().split(/\s+/)[0],x=path.join(NHA,'electron',b,'OnThi10.exe');if(fs.existsSync(x))o.execPath=x}catch(e){}app.relaunch(o);app.exit(0)});
ipcMain.handle('xuat',(e,ten,t)=>{if(!/^[\w.-]+\.json$/.test(ten))return false;const f=path.join(app.getPath('downloads'),ten);fs.writeFileSync(f,t);shell.showItemInFolder(f);return true});
ipcMain.handle('anh',(e,ten,b)=>{if(!/^[\w.-]+$/.test(ten)||ten.includes('..'))return false;const d=path.join(DL,'bai-viet-tay');fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,ten),Buffer.from(b));return true});
/* Cập nhật: cùng một file lệnh với biểu tượng ngoài màn hình nền */
ipcMain.handle('cap-nhat',(e,viec)=>new Promise(r=>{if(!['kiem','chay','lui'].includes(viec))return r({ok:false,loi:'Lệnh lạ.'});if(process.platform!=='win32')return r({ok:false,loi:'Chỉ cập nhật được trên Windows.'});
 const p=spawn('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(GOC,'cong-cu','cap-nhat.ps1'),'-Viec',viec,'-May'],{windowsHide:true,env:{...process.env,ONTHI_NHA:NHA}});let o='',l='';p.stdout.on('data',d=>o+=d.toString('utf8'));p.stderr.on('data',d=>l+=d.toString('utf8'));p.on('error',x=>r({ok:false,loi:x.message}));p.on('close',()=>{const m=o.match(/KETQUA:(.*)/);try{r(JSON.parse(m[1]))}catch(x){r({ok:false,loi:(l||o||'Không có phản hồi').trim().slice(-300)})}})}));
ipcMain.on('bao-cao',(e,t)=>{if(!THU)return;const k=JSON.parse(t);console.log('KIEMTRA:'+t);const f=process.env.ONTHI_BAOCAO;if(f)fs.writeFileSync(f,t);app.exit(k.ok?0:1)});
const mo=()=>{cua=new BrowserWindow({width:1366,height:820,minWidth:1024,minHeight:640,show:false,backgroundColor:'#ffffff',icon:path.join(GOC,'vo','bieu-tuong.png'),title:'Ôn thi vào 10',webPreferences:{preload:path.join(__dirname,'cau-noi.js'),contextIsolation:true,nodeIntegration:false,sandbox:true,backgroundThrottling:false,spellcheck:false}});
 cua.webContents.setWindowOpenHandler(()=>({action:'deny'}));cua.webContents.on('will-navigate',e=>e.preventDefault());cua.on('leave-full-screen',()=>cua.webContents.send('thoat-toan-man'));
 if(!THU)cua.once('ready-to-show',()=>{cua.maximize();cua.show()});cua.webContents.on('render-process-gone',(e,d)=>{if(THU){console.log('KIEMTRA:'+JSON.stringify({ok:false,loi:['trang bị tắt: '+d.reason]}));app.exit(1)}else cua.reload()});
 if(THU){const hong=t=>{const k=JSON.stringify({ok:false,loi:[t]});console.log('KIEMTRA:'+k);if(process.env.ONTHI_BAOCAO)fs.writeFileSync(process.env.ONTHI_BAOCAO,k);app.exit(1)};cua.webContents.on('console-message',(...a)=>{const m=String(a[0]?.message??a[2]??'');if(m&&!/GL Driver/.test(m))console.log('trang:',m);if(/^Uncaught .*Error/.test(m))hong(m.slice(0,200))});setTimeout(()=>hong('quá 3 phút chưa xong'),18e4)}
 cua.loadFile(path.join(GOC,'app','index.html'),THU?{query:{kiemtra:'1'}}:{})};
if(!THU&&!app.requestSingleInstanceLock())app.quit();else{app.on('second-instance',()=>{if(cua){if(cua.isMinimized())cua.restore();cua.focus()}});app.whenReady().then(mo);app.on('window-all-closed',()=>app.quit())}
