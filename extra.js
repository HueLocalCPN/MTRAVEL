'use strict';
// Dữ liệu tour, giá, ảnh lấy từ mtravel.vn (quét ngày 30/12/2026)
const W='https://mtravel.vn/wp-content/uploads/2026/', KAKAO='https://pf.kakao.com/_QxbfQn', TEL='0905686226', IG='https://www.instagram.com/m.travel_vn/';
const TOURS=[
['m1','culture',1575000,63,'Hoàng cung Huế','Hue Imperial Palace','후에 왕궁','16.4714201,107.5775178','Tour-Hoang-Cung-2',['07/Complex-of-monuments-in-the-city-of-Hue-Vietnam-–-Kompleks-spomenika-u-gradu-Hue-Vijetnam-e1783612773903.jpg','07/IMG_5474.jpg','07/IMG_5163.jpg']],
['m2','culture',1575000,63,'Du thuyền đêm','Night cruise','야간 유람선','Ca Huế du thuyền sông Hương','Ngu-Thuyen-Dem',['07/0582m12000oflkgknF865_C_960_660_Q50.jpg_-e1783612795895.webp','07/2-1.jpg','07/3-2.jpg']],
['m3','culture',1575000,63,'Phá Tam Giang','Tam Giang Lagoon','땀지안 석호','16.6002330,107.4948332','Pha-Tam-Giang',['07/6dcd140b80b210ac445a0eddfc40784a-e1783612820694.jpg','07/di_du_thuyen_song_huong_dy.jpg','07/b55579cc80193a41b216767ab8b18a13.jpg']],
['m4','wellness',1575000,63,'Chèo SUP (paddleboard)','Paddleboarding','패들보드','Sông Hương Huế','Sup',['08/den-hue-tam-cheo-sup-tren-song-huong-ivivu-1.jpg','07/Cheo-sup-2.jpg','07/Cheo-sup-3.jpg']],
['m5','wellness',1575000,63,'Thiền chuông xoay','Singing bowl meditation','싱잉볼 명상','Huế','Thien-Chuong',['07/596950725_1350110643795886_3299960170824090487_n.jpg','07/597563106_1350110653795885_3070421606031912980_n.jpg','07/647304918_2972749619727826_7178138382882363099_n.jpg']],
['m6','culture',1575000,63,'Trekking Bạch Mã','Bach Ma trekking','박마 트레킹','16.2165643,107.8937184','Trekking-bach-ma-2',['07/1.jpg','07/nui-bach-ma-2.jpg','07/nui-bach-ma-3.jpg']],
['m7','food',1000000,50,'Ẩm thực Huế','Food of Hue','후에의 음식','Chợ Đông Ba Huế','Tour-am-thuc',['07/0bbf82ad3048d5c3c9addcef66758ab5.jpg','07/Banh-mi.jpg','07/banh-cuon.jpg']],
['m8','culture',1000000,50,'Hoàng cung về đêm','Imperial Palace by night','야간황궁','Đại Nội Huế','Hoang-Cung-Huyen-Ao',['07/IMG_5597-e1783616375149.jpg','07/IMG_5596.jpg','07/IMG_5600.jpg']]];
for(let i=products.length;i--;)if(products[i].type==='tour')products.splice(i,1);
TOURS.forEach(([id,cat,price,usd,vi,en,ko,map,plan,imgs])=>products.push({id,type:'tour',city:'hue',cat,price,usd,unit:'person',duration:'Huế',title:tri(vi,en,ko),desc:tri('Xem ảnh và lịch trình chi tiết.','See photos and the full itinerary.','사진과 상세 일정 보기'),map,image:W+imgs[0],gallery:imgs.map(x=>W+x),plan:W+'07/'+plan+'.png'}));

const baseThumb=thumb;
thumb=p=>p.gallery?baseThumb(p).replace('assets/https','https'):baseThumb(p);
const baseCard=card;
card=p=>p.gallery?baseCard(p).replace('M Travel · Xe + HDV','M Travel · $'+p.usd):baseCard(p);
const baseOpen=openProduct;
openProduct=id=>{baseOpen(id);const p=find(id);if(!p?.gallery)return;
  $('modalBody').insertAdjacentHTML('afterbegin','<div class="gallery">'+p.gallery.map(s=>'<a href="'+s+'" target="_blank" rel="noopener"><img src="'+s+'" alt="'+escapeHTML(txt(p.title))+'" loading="lazy"></a>').join('')+'</div><p><strong>'+money(p.price)+'</strong> · $'+p.usd+' · Huế</p><h3>'+L('Lịch trình chi tiết (tiếng Hàn)','Itinerary (in Korean)')+'</h3><img class="plan" src="'+p.plan+'" alt="'+escapeHTML(txt(p.title))+' – itinerary"><div class="inline-links"><a class="primary small" href="'+KAKAO+'" target="_blank" rel="noopener">KakaoTalk</a><a class="outline small" href="tel:'+TEL+'">'+TEL+'</a></div>')};

// Thanh liên hệ dọc bên phải
const icon=n=>'<img src="assets/social/'+n+'.svg" alt="">';
document.body.insertAdjacentHTML('beforeend','<aside class="rail" aria-label="Liên hệ tư vấn tour"><a href="'+KAKAO+'" target="_blank" rel="noopener">'+icon('kakaotalk')+'KakaoTalk</a><a href="tel:'+TEL+'"><b>☎</b>Gọi ngay</a><a href="'+IG+'" target="_blank" rel="noopener">'+icon('instagram')+'Instagram</a><a href="#home"><b>↑</b>Lên đầu</a></aside>');

// Mạng xã hội và chính sách ở chân trang
const social=(label,list)=>'<div><strong>'+label+'</strong><p>'+list.map(([n,t,u])=>'<a href="'+u+'" target="_blank" rel="noopener" title="'+t+'">'+(n?icon(n):'<b>'+t[0]+'</b>')+'<span>'+t+'</span></a>').join('')+'</p></div>';
document.querySelector('footer').insertAdjacentHTML('beforeend','<div class="container socials">'
+social('M Travel',[['','M Travel','https://mtravel.vn/'],['instagram','Instagram',IG],['naver','Naver Blog','https://blog.naver.com/huemtravel'],['naver','Naver Cafe','https://cafe.naver.com/maiamtravel'],['kakaotalk','KakaoTalk',KAKAO],['facebook','Facebook','https://www.facebook.com/share/1Cni54WPAX/']])
+social('Maia Spa',[['tiktok','TikTok','https://www.tiktok.com/@maia.imperial.spa'],['','Website','https://maiaimperialspa.com']])
+'</div><div class="container legal"><a href="https://mtravel.vn/개인정보/" target="_blank" rel="noopener">Chính sách bảo mật</a><a href="https://mtravel.vn/이용약관/" target="_blank" rel="noopener">Điều khoản sử dụng</a><button class="ghost" id="cookieOpen">Cookie</button></div>');
document.body.insertAdjacentHTML('beforeend','<div class="cookie" id="cookie" hidden><p>Trang này chỉ lưu dữ liệu cần thiết trên trình duyệt của bạn (đơn đã đặt). Không dùng cookie quảng cáo.</p><button class="primary small" id="cookieOk">Đã hiểu</button></div>');
$('cookieOpen').onclick=()=>$('cookie').hidden=false;
$('cookieOk').onclick=()=>{$('cookie').hidden=true;try{localStorage.setItem('mt-cookie','1')}catch{}};
try{$('cookie').hidden=!!localStorage.getItem('mt-cookie')}catch{}

// Linh vật "Bé Nón" và chat trả lời tự động
const MASCOT='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="50" r="24" fill="#ffe0bd"/><path d="M4 38 40 6l36 32q-36 10-72 0z" fill="#e9c77b" stroke="#8a6425" stroke-width="2"/><path d="M19 27q21 6 42 0" fill="none" stroke="#8a6425"/><circle cx="31" cy="50" r="3.5" fill="#2b2422"/><circle cx="49" cy="50" r="3.5" fill="#2b2422"/><path d="M32 60q8 8 16 0" fill="none" stroke="#972512" stroke-width="3" stroke-linecap="round"/><path d="M24 69q16 14 32 0l-6 10H30z" fill="#972512"/></svg>';
const list=()=>products.filter(p=>p.type==='tour').map(p=>'• '+txt(p.title)+': '+money(p.price)).join('\n');
const RULES=[
[/gia|price|bao nhieu|가격|얼마/,()=>L('Giá tham khảo:\n','Reference prices:\n')+list()],
[/tour|lich trin|itinerary|투어|일정/,()=>L('Chúng mình có các tour sau. Bấm "Xem & đặt" ở mục Tour để xem lịch trình:\n','Our tours (tap "View & book" for itineraries):\n')+list()],
[/gio|mo cua|open|hour|영업/,()=>L('M Travel làm việc 09:00 – 22:00.','M Travel is open 09:00 – 22:00.')],
[/dia chi|o dau|address|where|주소/,()=>'베트남 후에시 쭝티엔부엉 거리 103'],
[/dat|book|예약/,()=>L('Bạn chọn tour, bấm "Xem & đặt", hoặc nhắn KakaoTalk / gọi '+TEL+' để nhân viên hỗ trợ.','Pick a tour and tap "View & book", or message KakaoTalk / call '+TEL+'.')],
[/spa|maia|마사지/,()=>'Maia Imperial Spa: https://maiaimperialspa.com']];
document.body.insertAdjacentHTML('beforeend','<button class="mascot" id="botBtn" aria-label="Hỏi Bé Nón">'+MASCOT+'</button><section class="bot" id="bot" hidden aria-label="Chat hỗ trợ"><header>'+MASCOT+'<div><strong>Bé Nón</strong><small>Trợ lý tự động của M Travel</small></div><button class="close" id="botClose" aria-label="Đóng">×</button></header><div id="botLog" aria-live="polite"></div><div class="quick"><button data-q="tour">Tour</button><button data-q="giá price">Giá / Price</button><button data-q="giờ mở cửa">Giờ làm việc</button></div><p class="staff"><a href="'+KAKAO+'" target="_blank" rel="noopener">Gặp nhân viên qua KakaoTalk</a> <a href="tel:'+TEL+'">Gọi '+TEL+'</a></p><form id="botForm"><input id="botIn" placeholder="Nhập câu hỏi..." maxlength="200" autocomplete="off" aria-label="Câu hỏi"><button class="primary small">Gửi</button></form></section>');
function say(text,who){const d=document.createElement('div');d.className=who;d.textContent=text;$('botLog').append(d);$('botLog').scrollTop=$('botLog').scrollHeight}
function ask(q){say(q,'me');const n=norm(q),r=RULES.find(([re])=>re.test(n)||re.test(q));say(r?r[1]():L('Câu này mình chưa trả lời được. Bạn nhắn nhân viên qua KakaoTalk hoặc gọi '+TEL+' nhé.','I cannot answer that yet. Please message our staff on KakaoTalk or call '+TEL+'.'),'them')}
$('botBtn').onclick=()=>{$('bot').hidden=!$('bot').hidden;if(!$('botLog').childElementCount)say(L('Xin chào, mình là Bé Nón. Bạn muốn hỏi về tour, giá hay giờ làm việc?','Hi, I am Non. Ask me about tours, prices or opening hours.'),'them')};
$('botClose').onclick=()=>$('bot').hidden=true;
document.querySelectorAll('.quick button').forEach(b=>b.onclick=()=>ask(b.dataset.q));
$('botForm').onsubmit=e=>{e.preventDefault();const q=$('botIn').value.trim();if(q){$('botIn').value='';ask(q)}};
renderAll();
