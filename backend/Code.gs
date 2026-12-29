const OWNER_EMAIL=''; // email nhận thông báo đơn mới
const PRICES={m1:1575000,m2:1575000,m3:1575000,m4:1575000,m5:1575000,m6:1575000,m7:1000000,m8:1000000,l1:500000,l2:300000,l3:200000,l4:70000,l5:690000,l6:250000,l7:1200000,l8:250000,t1:850000,t2:490000,t3:790000,t4:1190000,t5:690000};
const HEAD=['Mã','Tạo lúc','Trạng thái','Dịch vụ','Ngày đi','Số lượng','Tổng tiền','Họ tên','Điện thoại','Email','Nơi đón','Ghi chú','rid'];

function doPost(e){
  const lock=LockService.getScriptLock();
  try{
    lock.waitLock(20000);
    const d=JSON.parse(e.postData.contents);
    return reply({ok:true,order:d.action==='admin'?admin(d):d.action==='lookup'?lookup(d):create(d)});
  }catch(err){return reply({ok:false,error:err.message})}
  finally{lock.releaseLock()}
}
function reply(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function sheet(){
  const book=SpreadsheetApp.getActiveSpreadsheet();
  let s=book.getSheetByName('Don');
  if(!s){s=book.insertSheet('Don');s.appendRow(HEAD)}
  return s;
}
const digits=v=>String(v||'').replace(/\D/g,'').replace(/^84/,'0');
const realDate=s=>{const t=new Date(s+'T00:00:00Z');return !isNaN(t)&&t.toISOString().slice(0,10)===s};
// dấu ' giữ nguyên dạng chữ và chặn công thức độc hại
const text=(v,max)=>"'"+String(v||'').trim().slice(0,max);
const clean=v=>String(v).replace(/^'/,'');
function view(r){
  const day=r[4] instanceof Date?Utilities.formatDate(r[4],'Asia/Ho_Chi_Minh','yyyy-MM-dd'):clean(r[4]);
  return {code:r[0],status:r[2],pid:r[3],date:day,qty:r[5],total:r[6]};
}
function create(d){
  const qty=Number(d.qty),today=Utilities.formatDate(new Date(),'Asia/Ho_Chi_Minh','yyyy-MM-dd');
  if(d.website||!PRICES[d.pid]||!Number.isInteger(qty)||qty<1||qty>12||!/^\d{4}-\d\d-\d\d$/.test(d.date)||d.date<today||!realDate(d.date)||!d.rid||!String(d.name||'').trim()||digits(d.phone).length<8)
    throw new Error('Thông tin chưa hợp lệ. Vui lòng kiểm tra lại.');
  const s=sheet(),old=s.getDataRange().getValues().find(r=>clean(r[12])===d.rid);
  if(old)return view(old);
  const cache=CacheService.getScriptCache(),key='p'+digits(d.phone),count=Number(cache.get(key)||0);
  if(count>=5)throw new Error('Bạn đã gửi nhiều yêu cầu. Vui lòng thử lại sau 1 giờ.');
  cache.put(key,String(count+1),3600);
  const code='MT-'+Utilities.getUuid().slice(0,8).toUpperCase();
  const row=[code,new Date(),'Chờ xác nhận',d.pid,text(d.date,10),qty,PRICES[d.pid]*qty,text(d.name,80),text(d.phone,20),text(d.email,100),text(d.pickup,200),text(d.note,500),text(d.rid,60)];
  s.appendRow(row);
  if(OWNER_EMAIL){try{MailApp.sendEmail(OWNER_EMAIL,'Đơn mới '+code,'Mở Google Sheets để xem và xác nhận đơn.')}catch(err){console.error(err)}}
  // chỉ gửi dữ liệu do hệ thống tạo, không chép chữ khách nhập (tránh bị lợi dụng gửi thư rác)
  const mail=String(d.email||'').trim();
  if(/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/.test(mail)&&!cache.get('m'+mail)){
    cache.put('m'+mail,'1',600);
    const vi=d.lang==='vi';
    try{MailApp.sendEmail(mail,(vi?'M Travel đã nhận yêu cầu ':'M Travel received your request ')+code,
      (vi?'Mã đơn: ':'Booking code: ')+code+'\n'+(vi?'Ngày đi: ':'Date: ')+d.date+'\n'+(vi?'Số lượng: ':'Quantity: ')+qty+'\n'+(vi?'Tạm tính: ':'Estimated total: ')+PRICES[d.pid]*qty+' VND\n\n'+(vi?'Đơn đang chờ xác nhận. Bạn chưa phải thanh toán.':'Your booking is pending confirmation. No payment is due yet.'))}catch(err){console.error(err)}
  }
  return view(row);
}
function lookup(d){
  const code=String(d.code||'').trim().toUpperCase();
  const r=sheet().getDataRange().getValues().find(r=>r[0]===code&&digits(r[8])===digits(d.phone));
  if(!r)throw new Error('Không tìm thấy đơn khớp mã và số điện thoại.');
  return view(r);
}

// Trang quản trị: khoá đặt trong Cài đặt dự án > Thuộc tính tập lệnh > ADMIN_KEY
const STATUSES=['Chờ xác nhận','Đã xác nhận','Hoàn thành','Đã huỷ'];
function admin(d){
  const key=PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  if(!key||key.length<12)throw new Error('Chưa đặt ADMIN_KEY (tối thiểu 12 ký tự).');
  if(d.key!==key){Utilities.sleep(2000);throw new Error('Sai mật khẩu quản trị.')}
  const s=sheet(),rows=s.getDataRange().getValues();
  if(d.code){
    const i=rows.findIndex((r,n)=>n>0&&r[0]===d.code);
    if(i<0||!STATUSES.includes(d.status))throw new Error('Không cập nhật được đơn.');
    s.getRange(i+1,3).setValue(d.status);rows[i][2]=d.status;
  }
  return rows.slice(1).reverse().map(r=>Object.assign(view(r),{name:clean(r[7]),phone:clean(r[8]),email:clean(r[9]),pickup:clean(r[10]),note:clean(r[11])}));
}
