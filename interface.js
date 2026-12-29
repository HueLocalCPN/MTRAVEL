const paths={pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',date:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',bag:'M4 8h16v12H4zM9 8V4h6v4M8 9v10m8-10v10',world:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',menu:'M3 6h18M3 12h18M3 18h18',talk:'M21 11a9 8 0 1 0-16 5L4 21l6-2a9 8 0 0 0 11-8ZM8 11h.2m3.8 0h.2m3.8 0h.2'}
const svg=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const $=id=>document.getElementById(id),q=s=>document.querySelector(s),languages=['vi','en','zh','ko'];
let lang=languages.indexOf(navigator.language.slice(0,2)),pos=0,filter='all',category='all',active=null,saved=[],preferences=false,chatTour=null;
try{preferences=localStorage.getItem('remember')==='yes';if(preferences){lang=Number(localStorage.getItem('locale'));saved=JSON.parse(localStorage.getItem('mtSaved')||'[]')}}catch{}
if(!languages[lang])lang=1;
const t=s=>s.split('|')[lang]??s.split('|')[0],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),money=n=>n.toLocaleString('vi-VN')+' ₫',norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize("NFC").replaceAll('đ','d');
const icons=n=>'<img src="assets/social/'+n+'.svg" alt="">',mascot='<img class="dragon" src="assets/mascot.webp" alt="M Travel">',kakao='https://pf.kakao.com/_QxbfQn',instagram='https://www.instagram.com/m.travel_vn/',phone='tel:+84905686226',ext=(url,label,c='')=>'<a class="'+c+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const labels={all:'Tất cả|All|全部|전체',culture:'Di sản|Heritage|文化遗产|문화유산',nature:'Thiên nhiên|Nature|自然|자연',food:'Ẩm thực|Food|美食|미식',wellness:'Thư giãn|Wellness|康养|힐링',craft:'Làng nghề|Crafts|手作|공예',cafe:'Cà phê|Coffee|咖啡|카페',stay:'Lưu trú|Stays|住宿|숙박',car:'Xe riêng|Transfers|包车|차량'};
const tour='Tour Huế|Huế tours|顺化游|후에 투어',exp='Trải nghiệm bản địa|Local experiences|当地体验|현지 체험',plan='Gợi ý lịch trình|Trip planner|行程推荐|일정 추천',trip='Chuyến đi|My trip|我的行程|내 여행',chat='Hỏi trợ lý|Ask our guide|咨询助手|도우미 상담',contact='Gặp nhân viên|Talk to staff|联系人工客服|직원 상담',call='Gọi tư vấn|Call sales|电话咨询|전화 상담',cost='Giá tham khảo|Guide price|参考价格|참고 요금',schedule='Lịch trình|Itinerary|详细行程|세부 일정',guest='Số khách|Guests|人数|인원',day='Ngày dự kiến|Travel date|出行日期|여행 날짜',city='Điểm đến|Destination|目的地|여행지',closed='Đã kết thúc|Past event|活动已结束|종료된 행사',detail='Xem chi tiết|View details|查看详情|자세히 보기',ask='Xác nhận giá, ngày khởi hành và chỗ trống với nhân viên trước khi đặt.|Confirm rates, dates and availability with staff before booking.|预订前请向客服确认费用、日期和余位。|예약 전 요금과 출발일, 예약 가능 여부를 직원에게 확인해 주세요.',cookies='Cài đặt cookie|Cookie preferences|Cookie 设置|쿠키 설정',empty='Không có kết quả phù hợp.|No matching results.|没有匹配的结果。|조건에 맞는 결과가 없어요.',reset='Xóa bộ lọc|Clear filters|清除筛选|필터 초기화',includes='Bao gồm|Included|费用包含|포함 사항',excludes='Không bao gồm|Excluded|费用不含|불포함 사항',dismiss='Đóng|Close|关闭|닫기';
const locals=[
['MaiA Spa · 60 phút|MaiA Spa · 60 min|MaiA 水疗 · 60分钟|마이아 스파 · 60분','wellness',500000,'MaiA Imperial Spa Huế','Thư giãn tại MaiA. Hỏi trước về liệu trình.|Unwind at MaiA. Confirm the treatment first.|在 MaiA 放松，请提前确认护理项目。|마이아에서 쉬어 가세요. 관리 종류는 미리 확인해 주세요.'],
['Bữa cơm Huế|Local Huế dining|顺化风味餐|후에 현지식','food',300000,'Chợ Đông Ba Huế','Thực đơn cần xác nhận.|Confirm the menu.|菜单待确认。|메뉴를 확인해 주세요.'],
['Workshop thủ công|Craft workshop|手作工坊|공예 체험','craft',200000,'Làng hương Thủy Xuân Huế','Trải nghiệm cùng nghệ nhân.|Create with a local artisan.|与当地匠人一起制作。|장인과 함께 만들어요.'],
['Cà phê muối|Salt coffee|盐咖啡|소금 커피','cafe',70000,'Cà phê muối Huế','Một khoảng nghỉ giữa các điểm tham quan.|A break between sights.|游览间隙休息片刻。|관광 중 잠시 쉬어 가세요.'],
['Nhà vườn Huế|Garden stay|顺化花园民宿|정원 숙소','stay',690000,'Homestay nhà vườn Huế','Một đêm, cần xác nhận phòng.|One night, subject to confirmation.|一晚，需确认房态。|1박, 객실 확인이 필요해요.'],
[palace,'culture',250000,'Đại Nội Huế','Giá trải nghiệm, không phải vé vào cửa chính thức.|Experience estimate, not the official entrance fee.|体验参考价，并非官方门票价格。|공식 입장료가 아닌 체험 참고가예요.'],
['Xe riêng Đà Nẵng – Huế|Đà Nẵng – Huế transfer|岘港至顺化包车|다낭–후에 전용차','car',1200000,'Sân bay Đà Nẵng','Xác nhận địa chỉ đón và trả.|Confirm pickup and drop-off.|请确认接送地点。|승하차 장소를 확인해 주세요.'],
['Làm đèn lồng Hội An|Hội An lantern workshop|会安灯笼工坊|호이안 등불 체험','craft',250000,'Phố cổ Hội An','Hoạt động đề xuất, cần hỏi trước.|Proposed activity, enquire first.|推荐项目，请先咨询。|제안 일정으로 사전 문의가 필요해요.']];
const items=journeys.map(([title,cat,slug,map,steps,inc,exc,warn],i)=>({id:'m'+(i+1),title,cat,slug,map,steps,inc,exc,warn,city:'Huế',pic:'t'+i+'.webp',price:i<6?1575000:1000000,past:i===7,time:['08:00 – 16:30','18:30 – 20:45','14:30 – 19:00','16:00 – 18:30*','08:00 – 16:30*','07:30 – 17:30','08:00 – 15:00*','25–28/04/2026'][i]})).concat(locals.map(([title,cat,price,map,desc],i)=>({title,cat,price,map,desc,id:'l'+(i+1),city:i===7?'Hội An':i===6?'Đà Nẵng':'Huế',pic:i===5?'citadel.jpg':i===7?'hoian.jpg':'local'+(i===6?5:i)+'.webp',time:['60 min','60–90 min','90 min','30–60 min','1 đêm|1 night|1晚|1박','2 h','2–3 h','90 min'][i]})));
const byId=id=>items.find(x=>x.id===id),choices=list=>list.map(([a,b])=>'<option value="'+a+'">'+t(b)+'</option>').join(''),cities=[['Huế','Huế'],['Đà Nẵng','Đà Nẵng'],['Hội An','Hội An']],btn=(action,label,c='outline')=>'<button type="button" class="'+c+'" data-act="'+action+'">'+label+'</button>',logo='<a class="brand" href="#home"><img class="logo-img" src="assets/logo.png" alt="M Travel"><div><strong>Vietnam Local</strong></div></a>';
const staff=()=>ext(kakao,icons('kakaotalk')+'KakaoTalk','kBtn')+ext(phone,'0905 686 226','outline small');
const slides=[['hue.webp','Huế','Một thoáng Huế|A glimpse of Huế|遇见顺化|후에의 하루','Từ những mái ngói Hoàng cung đến ly cà phê muối trong ngõ nhỏ, khám phá Huế cùng người bản địa.|Explore Huế with locals, from imperial rooftops to salt coffee in quiet lanes.|从皇宫的琉璃瓦到小巷里的盐咖啡，跟随当地人探索顺化。|황궁의 기와지붕부터 골목의 소금 커피까지, 현지인과 후에를 만나 보세요.'],['t2.webp','Tam Giang','Chiều Tam Giang|Lagoon at dusk|三江暮色|땀지안의 노을','Theo thuyền ra phá, khám phá rừng ngập mặn và ngắm hoàng hôn.|Explore the mangroves and watch the sunset over the lagoon.|探索红树林，欣赏潟湖落日。|맹그로브 숲과 석호의 노을을 만나요.'],['river.jpg','Huế','Đêm sông Hương|Night on the river|香江之夜|흐엉강의 밤','Du thuyền, nhã nhạc cung đình và hoa đăng.|Cruise the river with court music and floating lanterns.|乘船欣赏宫廷雅乐与河灯。|유람선에서 궁중 음악과 등불을 즐겨요.']];
function scene(i){pos=(i+3)%3;let [img,place,title,sub]=slides[pos];q('.hero').style.setProperty('--scene','url(assets/'+img+')');q('.stage').innerHTML='<div class="location">'+svg('pin')+place.toUpperCase()+' · '+t('VIỆT NAM|VIETNAM|越南|베트남')+'</div><h1>'+t(title)+'</h1><p>'+t(sub)+'</p>'+(pos?btn(pos===1?'m3':'m2',t(detail),'hero-link'):'<a href="#tours" class="hero-link">'+t('Khám phá tour|Explore tours|探索行程|투어 둘러보기')+'</a>')+'<div class="switch">'+btn('prev',svg('prev'),'')+'<div id="dots">'+slides.map((s,j)=>'<button aria-label="'+t(s[2])+'" aria-pressed="'+(pos===j)+'" data-act="slide'+j+'"></button>').join('')+'</div>'+btn('next',svg('next'),'')+'</div>';q('[data-act=prev]').ariaLabel=t('Trước|Previous|上一张|이전');q('[data-act=next]').ariaLabel=t('Tiếp|Next|下一张|다음')}
const social=(name,rows)=>'<div><b>'+name+'</b><div class="net">'+rows.map(([icon,title,url])=>ext(url,icons(icon)+'<span>'+title+'</span>')).join('')+'</div>';
function render(){
document.documentElement.lang=lang===2?'zh-Hans':languages[lang];document.title='M Travel · '+t(tour);
$('site').innerHTML=`<header class="header"><div class="container head">${logo}<nav><a href="#tours">${t(tour)}</a><a href="#experiences">${t(exp)}</a><a href="#planner">${t(plan)}</a></nav><div class="head-actions">${svg('world')}<select id="language" aria-label="${t('Ngôn ngữ|Language|语言|언어')}">${choices([['vi','VI'],['en','EN'],['zh','中文'],['ko','한국어']])}</select><button id="walletBtn" class="outline small" data-act="wallet">${svg('bag')}<span data-t>${t(trip)}</span><span id="walletCount">${saved.length}</span></button><button id="menu" data-act="menu" aria-label="Menu" aria-expanded="false">${svg('menu')}</button></div></div></header>
<main id="home"><section class="hero"><div class="container stage"></div></section>
<div class="container search-wrap"><form id="searchForm" class="search-box">
<div>${svg('pin')}<label for="city">${t(city)}</label><select id="city">${choices([['all','Tất cả điểm đến|All destinations|所有目的地|모든 여행지'],...cities])}</select></div>
<div>${svg('search')}<label for="query">${t('Trải nghiệm|Experience|体验|체험')}</label><input id="query" placeholder="${t('Di sản, ẩm thực, SUP…|Heritage, food, SUP…|文化、美食、桨板…|황궁, 미식, SUP…')}"></div>
<div>${svg('date')}<label for="date">${t(day)}</label><input id="date" type="date" min="${today()}"></div>
<button class="primary">${svg('search')}${t('Tìm kiếm|Search|搜索|검색')}</button></form></div>
<section class="container section" id="tours"><div class="sectionhead"><div><h2>${t(tour)}</h2><p>${t(ask)}</p></div>${btn('reset',t(reset),'ghost')}</div><div class="chips" id="filters"></div><div class="cardgrid" id="routes"></div></section>
<section class="tours-section" id="experiences"><div class="container section"><h2>${t(exp)}</h2><div class="chips" id="types"></div><div class="cardgrid" id="local"></div></div></section>
<section class="container section planner-layout" id="planner"><div><h2>${t(plan)}</h2><p>${t('Chọn thời gian và sở thích để xem lịch trình phù hợp.|Choose your time and interests for a suggested itinerary.|选择时间和兴趣，获取行程推荐。|시간과 관심사에 맞는 일정을 찾아보세요.')}</p>${btn('chat',mascot+t(chat),'guide')}</div>
<div class="planner-card"><form id="plan" class="form-grid">${[['pCity',city,cities],['period','Thời gian|Time|时间|시간',[['any',labels.all],['full','Cả ngày|Full day|全天|하루'],['short','Nửa ngày|Half day|半天|반일'],['night','Buổi tối|Evening|晚上|저녁']]],['topic','Sở thích|Interest|兴趣|관심사',Object.entries(labels)],['budget','Ngân sách mỗi khách|Budget per guest|人均预算|1인 예산',[['0',labels.all],...[400000,800000,1000000,1500000,1575000].map(n=>[n,money(n)])]]].map(([id,l,opts])=>'<label>'+t(l)+'<select id="'+id+'">'+choices(opts)+'</select></label>').join('')}<label>${t(guest)}<input id="qty" type="number" min="1" max="99" required value="2"></label><button class="primary">${t('Xem gợi ý|Show matches|查看推荐|추천 보기')}</button></form><div id="results" aria-live="polite"></div></div></section></main>
<footer><div class="container"><div class="networks">${social('M Travel',[['kakaotalk','KakaoTalk',kakao],['instagram','Instagram',instagram],['facebook','Facebook','https://www.facebook.com/share/1Cni54WPAX/'],['naver','Naver Blog','https://blog.naver.com/huemtravel'],['naver','Naver Café','https://cafe.naver.com/maiamtravel']])}${social('MaiA Imperial Spa',[['instagram','Instagram','https://www.instagram.com/maia.imperialspa/'],['facebook','Facebook','https://www.facebook.com/share/1KpsxgeMyf/'],['tiktok','TikTok','https://www.tiktok.com/@maia.imperial.spa']])}</div>
<div class="legal">${btn('privacy',t('Quyền riêng tư|Privacy|隐私政策|개인정보 처리방침'),'ghost')}${btn('terms',t('Điều khoản|Terms|条款|이용약관'),'ghost')}${btn('cookies',t(cookies),'ghost')}${btn('credits',t('Nguồn ảnh|Photo credits|图片来源|사진 출처'),'ghost')}${ext('https://mtravel.vn/','MTRAVEL.VN')}<span>© M Travel</span></div></div></footer>
<aside class="rail" aria-label="${t(contact)}">${ext(kakao,icons('kakaotalk')+'<span>KakaoTalk</span>')}${ext(phone,'<svg class="ico" viewBox="0 0 24 24"><path d="M3 4l5-1 3 6-3 2q1 3 5 5l2-3 6 3-1 5Q4 20 3 4Z"/></svg><span>'+t(call)+'</span>')}${ext(instagram,' '+icons('instagram')+'<span>Instagram</span>')}</aside>
<button id="botBtn" data-act="chat" aria-label="${t(chat)}">${mascot}</button><aside id="assistant" hidden></aside>
<dialog id="modal" aria-labelledby="modalTitle"><div class="modal-head"><strong id="modalTitle"></strong><button class="close" data-act="close" aria-label="${t(dismiss)}">×</button></div><div id="body" class="modal-body"></div></dialog>`;
$('language').value=languages[lang];$('language').onchange=e=>{const ids=['city','query','date','pCity','period','topic','budget','qty'],values=ids.map(k=>$(k).value),planned=!!$('results').innerHTML;lang=languages.indexOf(e.target.value);persist();render();ids.forEach((k,i)=>$(k).value=values[i]);cards();if(planned)recommend()};
$('searchForm').onsubmit=e=>{e.preventDefault();category=filter='all';cards();$(q('#routes .card')||!q('#local .card')?'tours':'experiences').scrollIntoView()};
$('plan').onsubmit=e=>{e.preventDefault();recommend()};scene(pos);cards();
}
function persist(){try{if(preferences){localStorage.setItem('remember','yes');localStorage.setItem('locale',lang);localStorage.setItem('mtSaved',JSON.stringify(saved))}else ['remember','locale','mtSaved'].forEach(k=>localStorage.removeItem(k))}catch{}}
function today(){return new Date(Date.now()+25200000).toISOString().slice(0,10)}
const tariff=p=>p.past?t(closed):t(cost)+' · '+money(p.price);
const keywords=p=>norm([p.title,p.map,p.city,labels[p.cat],p.desc,...(p.steps||[]).map(x=>x[1])].join(' '));
function cards(){
for(const isTour of [true,false]){
const list=items.filter(p=>!!p.steps===isTour),f=isTour?filter:category;
$(isTour?'filters':'types').innerHTML=['all',...new Set(list.map(p=>p.cat))].map(k=>btn((isTour?'type:':'cat:')+k,t(labels[k]),'chip '+(k===f?'active':''))).join('');
$(isTour?'routes':'local').innerHTML=list.filter(p=>(f==='all'||p.cat===f)&&($('city').value==='all'||p.city===$('city').value)&&keywords(p).includes(norm($('query').value.trim()))).map(p=>`<article class="card"><button data-act="${p.id}" class="tile"><span class="thumb"><img src="assets/${p.pic}" loading="lazy" alt=""><span class="thumb-label">${p.city}</span></span><span class="cardbody"><span class="meta">${t(labels[p.cat])} · ${t(p.time)}</span><strong>${t(p.title)}</strong><span class="rate">${tariff(p)}</span><span class="read">${t(detail)}</span></span></button></article>`).join('')||'<div class="empty">'+t(empty)+btn('reset',t(reset),'ghost')+'</div>';
}}
function recommend(){
const n=+$('qty').value,b=+$('budget').value,v=$('period').value,k=$('topic').value;
let matches=items.filter(p=>!p.past&&p.city===$('pCity').value&&(k==='all'||k===p.cat)&&(!b||p.price<=b*(p.id==='l7'?n:1))&&(v==='any'||(v==='night'?p.id==='m2':v==='full'?['m1','m5','m6','m7'].includes(p.id):['m2','m3','m4'].includes(p.id)||!p.steps&&p.id!=='l5')));
$('results').innerHTML=(matches.length?matches.slice(0,3).map(p=>btn(p.id,'<b>'+t(p.title)+'</b><br>'+t(p.time)+' · '+tariff(p),'match')).join(''):'<p>'+t(empty)+'</p>')+'<p>'+n+' '+t('khách|guests|人|명')+' · '+(n<2||n>14?t(verify):t('Xe gợi ý|Suggested vehicle|建议车辆|추천 차량')+' '+(n<=4?7:16)+' '+t('chỗ|seats|座|인승'))+'</p>'+btn('chat',t(chat),'outline small')
}
function show(title,body){$('assistant').hidden=true;$('modalTitle').textContent=title;$('body').innerHTML=body;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
const timeline=p=>p.steps.map(([time,text])=>'<li><time>'+time+'</time><span>'+t(text)+'</span></li>').join('');
function photos(p){
 const i=Number(p.id.slice(1))-1;
 return '<div class="photolist">'+[p.pic,'b'+i+'.webp','c'+i+'.webp'].map((f,j)=>btn('photo:'+f,'<img alt="'+t(p.title)+' '+(j+1)+'" src="assets/'+f+'">','')).join('')+'</div>'
}
function product(p){
active=p;chatTour=p;
const rows=p.steps?'<h3>'+t(schedule)+'</h3><ol class="timeline">'+timeline(p)+'</ol><h3>'+t(includes)+'</h3>'+p.inc.map(t).join(' · ')+'<h3>'+t(excludes)+'</h3>'+t(p.exc)+'<p class="note">'+t(p.warn)+'</p>'+ext('https://mtravel.vn/product/'+p.slug+'/',t('Bản gốc tiếng Hàn|Korean original|韩文原版|원문 보기'),'textlink'):'<p>'+t(p.desc)+'</p>';
show(t(p.title),`<img class="banner" src="assets/${p.pic}" alt="${t(p.title)}">${p.steps?photos(p):""}<p class="meta">${p.city} · ${t(p.time)}</p><strong>${tariff(p)}</strong>
${rows}<div class="actions">${ext('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.map),'Google Maps','outline small')}${btn('save',t(saved.includes(p.id)?'Bỏ lưu|Unsave|取消收藏|저장 취소':'Lưu chuyến đi|Save trip|收藏|저장'),'outline small')}${btn('chat',t(chat),'outline small')}</div>
<p>${p.past?t(closed):t(ask)}</p><div class="actions">${staff()}</div>${!p.past&&CONFIG.API_URL?btn('book',t('Yêu cầu đặt chỗ|Request booking|申请预订|예약 요청'),'primary full'):''}`);
}
const phoneLabel='Điện thoại|Phone|电话号码|전화번호',code='Mã đơn|Booking code|订单号|예약 번호',reserve='Gửi yêu cầu|Send request|提交申请|요청 보내기';
const field=(name,l,attrs='')=>'<label>'+t(l)+'<input name="'+name+'" '+attrs+'></label>';
function booking(lookup){
let p=active;
show(lookup?t(trip):t(p.title),'<form id="send">'+(lookup?field('code',code,'required'):field('date',day,'type="date" min="'+today()+'" value="'+($('date').value||today())+'" required')+field('qty',p.id==='l7'?'Số xe|Vehicles|车辆数|차량 수':p.id==='l5'?'Số phòng|Rooms|房间数|객실 수':guest,'type="number" min="1" max="12" required value="'+Math.min(12,+$('qty').value||1)+'"')+field('name','Họ tên|Full name|姓名|성함','required maxlength="80"'))+field('phone',phoneLabel,'type="tel" required minlength="8"')+(lookup?'':field('email','Email|Email|邮箱|이메일','type="email"')+field('pickup','Nơi đón|Pickup|接客地点|픽업 장소')+field('note','Ghi chú|Notes|备注|요청 사항')+'<label><input type="checkbox" style="width:auto" required>'+t('Tôi đồng ý để M Travel liên hệ về đơn này.|M Travel may contact me about this request.|同意 M Travel 就本订单联系我。|예약 관련 연락에 동의해요.')+'</label><p id="total"></p>')+'<button class="primary full">'+t(lookup?'Tra cứu|Look up|查询|조회':reserve)+'</button><p role="status" id="response"></p></form>');
let f=$('send'),rid=crypto.randomUUID();if(!lookup){f.oninput=()=>$('total').textContent=t(cost)+' · '+money(p.price*f.elements.qty.value);f.oninput()}
f.onsubmit=async e=>{e.preventDefault();let button=f.querySelector('button'),msg=$('response');button.disabled=true;msg.textContent=t('Đang gửi yêu cầu…|Sending request…|正在提交…|요청 전송 중…');try{let r=await fetch(CONFIG.API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...Object.fromEntries(new FormData(f)),action:lookup?'lookup':'create',pid:lookup?undefined:p.id,rid,lang:languages[lang]}),signal:AbortSignal.timeout(25000)});let raw=await r.text(),data;try{data=JSON.parse(raw)}catch{throw Error('Google Apps Script không trả về JSON (HTTP '+r.status+'). Kiểm tra URL /exec và bản triển khai Web App.')}if(!r.ok)throw Error('Google Apps Script HTTP '+r.status+'.');if(!data.ok)throw Error(data.error||'Google Apps Script từ chối yêu cầu nhưng không trả lý do.');if(!data.order)throw Error('Google Apps Script trả về thành công nhưng thiếu dữ liệu đơn.');let o=data.order;if(!lookup){try{let st=JSON.parse(localStorage.getItem('vietnam-local-demo-v3')||'{"bookings":[]}');st.bookings.push({code:o.code,pid:o.pid,date:o.date,total:o.total});localStorage.setItem('vietnam-local-demo-v3',JSON.stringify(st))}catch{}}
msg.textContent=[o.code,o.date,money(o.total),t(({'Hoàn thành':'Hoàn thành|Completed|已完成|완료','Đã xác nhận':'Đã xác nhận|Confirmed|已确认|확정','Chờ xác nhận':'Chờ xác nhận|Pending|待确认|확인 중','Đã hủy':'Đã hủy|Cancelled|已取消|취소','Đã huỷ':'Đã huỷ|Cancelled|已取消|취소'})[o.status]||verify)].join(' · ');button.disabled=!lookup}catch(err){button.disabled=false;msg.textContent=err?.name==='TimeoutError'?'Hết thời gian chờ phản hồi từ Google Apps Script. Hãy kiểm tra deployment và thử lại.':(err?.message||'Không thể kết nối máy chủ đặt chỗ.')}}}
function wallet(){
let past=[];try{past=JSON.parse(localStorage.getItem('vietnam-local-demo-v3')||'{}').bookings||[]}catch{}
show(t(trip),saved.map(byId).filter(Boolean).map(p=>btn(p.id,t(p.title),'match')).join('')+(saved.length?'':'<p>'+t('Chưa lưu chuyến đi nào.|No saved trips yet.|还没有收藏行程。|저장된 여행이 없어요.')+'</p>')+past.map(o=>'<p>'+esc(o.code)+' · '+esc(o.date)+'</p>').join('')+(CONFIG.API_URL?btn('lookup',t(code),'outline'):'<p>'+t('Bản xem thử không gửi hoặc tra cứu đơn thật. Hãy liên hệ nhân viên.|Preview only. Contact staff for bookings and status.|预览版无法提交或查询真实订单，请联系客服。|미리보기에서는 예약과 조회가 불가능해요. 직원에게 문의해 주세요.')+'</p>')+staff())}
const clean=s=>norm(s).normalize('NFC').replace(/[^a-z0-9가-힣一-龥 ]/g,' ').trim();
const training={
price:'giá|chi phí|bao nhiêu tiền|bao nhieu|price|how much|cost|quote|价格|多少钱|费用|요금|가격|얼마',
include:'bao gồm|có gì|included|includes|包含|포함',
exclude:'không bao gồm|phụ thu|excluded|not included|extras|不含|自费|불포함|추가 비용',
staff:'tư vấn|đặt chỗ|nhân viên|liên hệ|gọi điện|đặt tour|book|staff|agent|contact|availability|phone|人工|预订|客服|电话|직원|예약|상담|전화',
hours:'làm việc|mở cửa|opening hours|office hours|营业时间|영업시간',
route:'lịch trình|mấy giờ|kết thúc|thời gian|khởi hành|itinerary|schedule|duration|departure|start time|行程|时间|几点|일정|출발|소요 시간',
tour:'danh sách|gợi ý|tours|tour|suggest|recommend|推荐|旅游|추천|투어'
};
// Character bigram nearest-neighbour intent recognition. Answers only use the local catalogue.
function features(s){let f=new Set;for(let w of s.split(' '))for(let i=0;i<w.length-1;i++)f.add(w.slice(i,i+2));return f}
const samples=Object.entries(training).flatMap(([k,words])=>words.split('|').map(clean).map(w=>({k,w,f:features(w)})));
function predict(s){
 if(/khong bao gom|not included|불포함|不含/.test(s))return 'exclude';
 if(/영업시간|营业时间|opening hours|gio lam viec/.test(s))return 'hours';
 let v=features(s),best=.61,kind=null;
 for(const {k,w,f} of samples){
 const exact=/[가-힣一-龥]/.test(w)?s.includes(w):(' '+s+' ').includes(' '+w+' ');
 const score=exact?(k==='tour'?.95:1+w.length/80):[...f].filter(z=>v.has(z)).length/Math.sqrt(f.size*v.size);
 if(score>best){best=score;kind=k}
 }
 return kind
}
const alias=[/hoang cung|dai noi|imperial|palace|皇宫|皇城|황궁/,/du thuyen|cruise|游船|夜游|유람선/,/tam giang|lagoon|潟湖|三江|석호/,/\bsup\b|paddle|桨板|패들/,/thien|chuong|meditation|singing|冥想|颂钵|명상/,/bach ma|trek|白马|트레킹|박마/,/am thuc|food|flavours|美食|음식/,/huyen ao|ve dem|by night|皇城之夜|야간황궁/];
function bubble(s,me=false){let d=document.createElement('div');d.className=me?'mine':'reply';d.textContent=s;$('log').append(d);d.scrollIntoView({block:'nearest'})}
function answer(x){bubble(x,true);let s=clean(x),k=x===t(tour)?'tour':[cost,schedule,includes].map(t).includes(x)?['price','route','include'][[cost,schedule,includes].map(t).indexOf(x)]:predict(s),i=alias[7].test(s)?7:alias.findIndex(a=>a.test(s));if(i>=0)chatTour=items[i];let p=chatTour;
if(k==='staff')return bubble(t('Nhấn KakaoTalk hoặc số điện thoại bên dưới để gặp nhân viên. Tin nhắn không tự chuyển đi.|Use KakaoTalk or call below. Messages are not forwarded automatically.|点击下方 KakaoTalk 或电话联系人工客服，聊天记录不会自动转发。|아래 카카오톡이나 전화로 문의해 주세요. 대화는 자동 전송되지 않아요.'));
if(k==='hours')return bubble('09:00 – 22:00 · UTC+7');
if((!p&&k)||k==='tour'){bubble(items.slice(0,8).map(a=>t(a.title)+' · '+(k==='price'?tariff(a):a.past?t(closed):a.time)).join('\n'));return}
if(p&&(i>=0||k)){bubble(t(p.title)+'\n'+(k==='price'?tariff(p)+'\n'+t(ask):k==='include'&&p.inc?p.inc.map(t).join(' · '):k==='exclude'&&p.exc?t(p.exc):p.steps?p.steps.map(([a,b])=>a+' '+t(b)).join('\n'):t(p.desc))+(p.warn?'\n'+t(p.warn):''));$('log').insertAdjacentHTML('beforeend',btn(p.id,t(detail),'outline small'));$('log').scrollTop=$('log').scrollHeight;return}
bubble(t('Mình chưa xác định được câu hỏi. Bạn chọn tour hoặc nhắn nhân viên nhé.|Please select a tour or ask a team member for help.|请选择行程或联系人工客服。|투어를 선택하거나 직원에게 문의해 주세요.'))}
function chatOpen(){
if($('modal').open)$('modal').close();
let box=$('assistant');box.hidden=!box.hidden;if(box.hidden)return;
box.innerHTML=`<header>${mascot}<b>M Travel · ${t('Trợ lý tự động|Virtual guide|智能助手|자동 상담')}</b>${btn('hide','×','close')}</header><div id="log" role="log"></div><div class="quick">${[tour,cost,schedule,includes].map(a=>btn('quick',t(a),'')).join('')}</div><form id="ask"><input maxlength="240" required placeholder="${t('Hỏi về một tour…|Ask about a tour…|咨询行程…|투어 질문…')}"><button class="primary small">${t('Gửi|Send|发送|전송')}</button></form><b>${t(contact)}</b><div class="actions">${staff()}</div>`;
bubble(t('Chào bạn! Mình tra cứu lịch trình, giá và dịch vụ trong danh mục M Travel. Mình không xác nhận chỗ trống.|Hi! I can look up M Travel itineraries, prices and inclusions. I cannot confirm availability.|您好！我能查询 M Travel 行程、价格及包含项目，不能确认余位。|안녕하세요! 엠트래블 일정, 가격과 포함 사항을 안내해요. 예약 가능 여부는 직원에게 문의해 주세요.')+(chatTour?'\n'+t(chatTour.title):''));
$('ask').onsubmit=e=>{e.preventDefault();let input=$('ask').elements[0];answer(input.value);input.value=''};q('#ask input').focus()
}
function persistDialog(){show(t(cookies),'<p>'+t('Trang dùng bộ nhớ trình duyệt để lưu mã đơn khi đặt. Không dùng cookie quảng cáo. Bạn có thể cho phép ghi nhớ ngôn ngữ và tour đã lưu trên thiết bị này.|Booking references are stored locally when booked. No advertising cookies. You may remember language and favourites on this device.|下单后在浏览器保存订单编号。不使用广告 Cookie。可选择在此设备记住语言和收藏。|예약 시 브라우저에 예약 번호가 저장돼요. 광고 쿠키는 사용하지 않아요. 언어와 저장한 여행을 기억할 수 있어요.')+'</p><div class="actions">'+btn('yes',t('Ghi nhớ|Remember|记住偏好|기억하기'),preferences?'primary':'outline')+btn('no',t('Chỉ cần thiết|Essential only|仅必要项|필수만'),preferences?'outline':'primary')+'</div>')}
function act(a,b){
if(byId(a))return product(byId(a));
if(a.startsWith('photo:')){q('#body .banner').src='assets/'+a.slice(6);return}if(a.startsWith('slide'))return scene(+a.slice(5));
if(a.startsWith('type:')){filter=a.slice(5);cards();return}
if(a.startsWith('cat:')){category=a.slice(4);cards();return}
switch(a){
case 'prev':scene(pos-1);break;case 'next':scene(pos+1);break;
case 'menu':$('menu').setAttribute('aria-expanded',q('nav').classList.toggle('shown'));break;
case 'reset':$('searchForm').reset();filter=category='all';cards();break;
case 'chat':if(!$('modal').open)chatTour=null;chatOpen();break;case 'hide':$('assistant').hidden=true;break;case 'quick':if(b.textContent===t(tour)){chatTour=null;answer(t(tour))}else answer(b.textContent);break;
case 'close':$('modal').close();break;
case 'save':saved=saved.includes(active.id)?saved.filter(x=>x!==active.id):[...saved,active.id];persist();$('walletCount').textContent=saved.length;product(active);break;
case 'wallet':wallet();break;case 'lookup':booking(true);break;case 'book':booking(false);break;
case 'cookies':persistDialog();break;
case 'yes':case 'no':preferences=a==='yes';persist();$('modal').close();break;
case 'privacy':case 'terms':show(b.textContent,'<p>'+t(a==='privacy'?'Trò chuyện được xử lý trên thiết bị. Khi gửi đơn, thông tin liên hệ và yêu cầu đặt chỗ được gửi đến M Travel. Liên kết ngoài áp dụng chính sách riêng.|Chat runs locally. Submitting a booking sends your contact and trip details to M Travel. External sites apply their own policies.|聊天在本机处理。提交预订会向 M Travel 发送联系资料和行程信息。外部网站有各自的政策。|채팅은 기기에서 처리돼요. 예약 요청 시 연락처와 일정이 엠트래블로 전송돼요. 외부 사이트는 별도 정책을 적용해요.':ask)+'</p>'+ext('https://mtravel.vn/'+(a==='terms'?'이용약관':'개인정보')+'/',t('Văn bản gốc (tiếng Hàn)|Original policy (Korean)|韩文原文|원문 보기'),'textlink'));break;
case 'credits':show(t('Nguồn ảnh|Photo credits|图片来源|사진 출처'),'<p>'+t('Ảnh tour từ M Travel. Ảnh bìa Huế và một số ảnh dịch vụ minh họa bằng AI. Ảnh được cắt theo khung.|Tour photos from M Travel. Huế cover and select service images are AI illustrations. Images cropped to fit.|行程图片来自 M Travel。顺化封面与部分服务图由 AI 生成。图片已裁切。|투어 사진은 엠트래블 제공이에요. 후에 표지와 일부 서비스 이미지는 AI로 제작했으며 일부 사진은 잘랐어요.')+'</p>'+credits);break}}
document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b?.dataset.act!=='menu'){q('nav').classList.remove('shown');$('menu').setAttribute('aria-expanded','false')}if(b)act(b.dataset.act,b)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('assistant').hidden=true;q('nav').classList.remove('shown')}});

const credits="<a href=\"https://commons.wikimedia.org/wiki/File:The_grand_entrance_complex_to_the_Imperial_Citadel_(31801617815).jpg\" target=\"_blank\" rel=\"noopener\">shankar s.</a><br><a href=\"https://commons.wikimedia.org/wiki/File:Truong_Tien_bridge,_sunset.jpg\" target=\"_blank\" rel=\"noopener\">Kevin Godfrey</a><br><a href=\"https://commons.wikimedia.org/wiki/File:Bún_bò_Huế_(6927379094).jpg\" target=\"_blank\" rel=\"noopener\">David McKelvey</a><br><a href=\"https://creativecommons.org/licenses/by/2.0/\" target=\"_blank\" rel=\"noopener\">CC BY 2.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Incense-stick-sale-near-Tomb-of-Emperor-Tự-Đức-01.jpg\" target=\"_blank\" rel=\"noopener\">CEphoto, Uwe Aranas (CC BY-SA 3.0)</a><br><a href=\"https://creativecommons.org/licenses/by-sa/3.0/\" target=\"_blank\" rel=\"noopener\">CC BY-SA 3.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:Lanterns_in_Hoi_An,_Vietnam_(25708206924).jpg\" target=\"_blank\" rel=\"noopener\">katiebordner (CC BY 2.0)</a>";
render();
