/* Nạp kho bài và phần lõi trong Node để kiểm tra, không cần màn hình */
const fs=require('fs'),path=require('path');const goc=path.resolve(__dirname,'..');
const html=fs.readFileSync(goc+'/app/index.html','utf8');const ds=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>path.join(goc,'app',m[1])).filter(f=>/[\\/]bai[\\/]|hinh\.js$|may\.js$|loi-hay-gap\.js$/.test(f));
globalThis.localStorage={getItem:()=>null,setItem(){}};
module.exports=new Function(ds.map(f=>fs.readFileSync(f,'utf8')).join('\n')+`;return{G,KHOI_CO:1,HINH,CHUNGMINH,ANH,ANH_DOC,VAN,VAN_DOC,TOAN_TN,THOAI,DETHI_TOAN,VT,tinhDiem,sinh,cham,cachGiai,chuanXep,TP,vaS,moi,taoBuoi,soanDe,deThiAnh,luotDo,nopLuot,soanGo,ketBuoi,ketDo,thuong,nhiemVu,phang,DANGTHI,docSo,hopLe,duSuc,noLuc,xongTuan,XEP,xacNhan,uocLuong,baoTuan,demB,tomTat,canhBao,soatChot,chonDoc,loaiDoc,chonCau,cauMoi,NG,noLuc,giaoB,canLam,canKiem,soanKiem,voNghia,toiDa,moDot,suaNgay,traoThuong,bacLuc,dauKy,PHU,lay:()=>({S,KHO,DOC}),dat:x=>{S=x;dungKho()}}`)();
