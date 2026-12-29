// M TRAVEL — Google Apps Script backend
// Deploy ONLY this file's contents as the Web App source.
// The spreadsheet is opened explicitly so this works for both bound and standalone projects.

const SPREADSHEET_ID = '1806s_NhM_m_Vm4TV8M0b3Lq7Ed5nY6NwnJQR7g8MVew';
const OWNER_EMAIL = ''; // Optional: email that receives new-booking alerts.
const PRICES = {
  m1:1575000,m2:1575000,m3:1575000,m4:1575000,m5:1575000,m6:1575000,
  m7:1000000,m8:1000000,l1:500000,l2:300000,l3:200000,l4:70000,
  l5:690000,l6:250000,l7:1200000,l8:250000,t1:850000,t2:490000,
  t3:790000,t4:1190000,t5:690000
};
const HEAD = ['Mã','Tạo lúc','Trạng thái','Dịch vụ','Ngày đi','Số lượng','Tổng tiền','Họ tên','Điện thoại','Email','Nơi đón','Ghi chú','rid'];
const STATUSES = ['Chờ xác nhận','Đã xác nhận','Hoàn thành','Đã huỷ'];

function reply(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

// Safe, read-only health check. Open /exec in a browser after deploying.
function doGet() {
  try {
    const book = SpreadsheetApp.openById(SPREADSHEET_ID);
    return reply({
      ok: true,
      service: 'MTRAVEL',
      spreadsheetConnected: true,
      ordersSheetExists: !!book.getSheetByName('Don')
    });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return reply({
      ok: false,
      service: 'MTRAVEL',
      error: 'Không truy cập được Google Sheets. Kiểm tra Spreadsheet ID và quyền của tài khoản triển khai.'
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    if (!e || !e.postData || typeof e.postData.contents !== 'string') {
      throw new Error('Yêu cầu không có dữ liệu POST hợp lệ.');
    }
    lock.waitLock(20000);
    locked = true;
    const data = JSON.parse(e.postData.contents);
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Dữ liệu gửi lên không hợp lệ.');
    }
    const order = data.action === 'admin'
      ? admin(data)
      : data.action === 'lookup'
        ? lookup(data)
        : create(data);
    return reply({ ok: true, order: order });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return reply({ ok: false, error: err && err.message ? err.message : 'Lỗi máy chủ không xác định.' });
  } finally {
    if (locked) lock.releaseLock();
  }
}

function getOrdersSheet() {
  const book = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = book.getSheetByName('Don');
  if (!sheet) sheet = book.insertSheet('Don');
  if (sheet.getLastRow() === 0) sheet.appendRow(HEAD);
  return sheet;
}

function digits(value) {
  return String(value || '').replace(/\D/g, '').replace(/^84/, '0');
}

function realDate(value) {
  const date = new Date(value + 'T00:00:00Z');
  return !isNaN(date) && date.toISOString().slice(0, 10) === value;
}

// Prefix text with an apostrophe to prevent user-entered values becoming formulas.
function safeText(value, maxLength) {
  return "'" + String(value || '').trim().slice(0, maxLength);
}

function cleanText(value) {
  return String(value == null ? '' : value).replace(/^'/, '');
}

function view(row) {
  const day = row[4] instanceof Date
    ? Utilities.formatDate(row[4], 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd')
    : cleanText(row[4]);
  return {
    code: row[0], status: row[2], pid: row[3], date: day,
    qty: row[5], total: row[6]
  };
}

function create(data) {
  const qty = Number(data.qty);
  const today = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
  if (data.website || !Object.prototype.hasOwnProperty.call(PRICES, data.pid) ||
      !Number.isInteger(qty) || qty < 1 || qty > 12 ||
      !/^\d{4}-\d\d-\d\d$/.test(String(data.date || '')) ||
      data.date < today || !realDate(data.date) ||
      !String(data.rid || '').trim() || String(data.rid).length > 100 ||
      !String(data.name || '').trim() || digits(data.phone).length < 8) {
    throw new Error('Thông tin chưa hợp lệ. Vui lòng kiểm tra lại.');
  }

  const sheet = getOrdersSheet();
  const rows = sheet.getDataRange().getValues();
  const existing = rows.find(function(row, index) {
    return index > 0 && cleanText(row[12]) === String(data.rid);
  });
  if (existing) return view(existing);

  const phoneKey = 'p' + digits(data.phone);
  const cache = CacheService.getScriptCache();
  const count = Number(cache.get(phoneKey) || 0);
  if (count >= 5) throw new Error('Bạn đã gửi nhiều yêu cầu. Vui lòng thử lại sau 1 giờ.');

  const code = 'MT-' + Utilities.getUuid().slice(0, 8).toUpperCase();
  const row = [
    code, new Date(), 'Chờ xác nhận', data.pid, safeText(data.date, 10), qty,
    PRICES[data.pid] * qty, safeText(data.name, 80), safeText(data.phone, 20),
    safeText(data.email, 100), safeText(data.pickup, 200), safeText(data.note, 500),
    safeText(data.rid, 100)
  ];
  sheet.appendRow(row);
  cache.put(phoneKey, String(count + 1), 3600);

  if (OWNER_EMAIL) {
    try {
      MailApp.sendEmail(OWNER_EMAIL, 'Đơn mới ' + code, 'Mở Google Sheets để xem và xác nhận đơn.');
    } catch (mailError) {
      console.error(mailError);
    }
  }

  const email = String(data.email || '').trim();
  if (/^[^@\s,;]+@[^@\s,;]+\.[^@\s,;]+$/.test(email) && !cache.get('m' + email)) {
    cache.put('m' + email, '1', 600);
    const isVietnamese = data.lang === 'vi';
    try {
      MailApp.sendEmail(
        email,
        (isVietnamese ? 'M Travel đã nhận yêu cầu ' : 'M Travel received your request ') + code,
        (isVietnamese ? 'Mã đơn: ' : 'Booking code: ') + code + '\n' +
        (isVietnamese ? 'Ngày đi: ' : 'Date: ') + data.date + '\n' +
        (isVietnamese ? 'Số lượng: ' : 'Quantity: ') + qty + '\n' +
        (isVietnamese ? 'Tạm tính: ' : 'Estimated total: ') + (PRICES[data.pid] * qty) + ' VND\n\n' +
        (isVietnamese ? 'Đơn đang chờ xác nhận. Bạn chưa phải thanh toán.' : 'Your booking is pending confirmation. No payment is due yet.')
      );
    } catch (mailError) {
      console.error(mailError);
    }
  }
  return view(row);
}

function lookup(data) {
  const code = String(data.code || '').trim().toUpperCase();
  const rows = getOrdersSheet().getDataRange().getValues();
  const row = rows.find(function(item, index) {
    return index > 0 && item[0] === code && digits(item[8]) === digits(data.phone);
  });
  if (!row) throw new Error('Không tìm thấy đơn khớp mã và số điện thoại.');
  return view(row);
}

// Admin password is stored in Apps Script > Project Settings > Script Properties as ADMIN_KEY.
function admin(data) {
  const key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  if (!key || key.length < 12) throw new Error('Chưa đặt ADMIN_KEY (tối thiểu 12 ký tự).');
  if (data.key !== key) {
    Utilities.sleep(2000);
    throw new Error('Sai mật khẩu quản trị.');
  }

  const sheet = getOrdersSheet();
  const rows = sheet.getDataRange().getValues();
  if (data.code) {
    const index = rows.findIndex(function(row, rowIndex) {
      return rowIndex > 0 && row[0] === data.code;
    });
    if (index < 0 || STATUSES.indexOf(data.status) === -1) {
      throw new Error('Không cập nhật được đơn.');
    }
    sheet.getRange(index + 1, 3).setValue(data.status);
    rows[index][2] = data.status;
  }
  return rows.slice(1).reverse().map(function(row) {
    return Object.assign(view(row), {
      name: cleanText(row[7]), phone: cleanText(row[8]),
      email: cleanText(row[9]), pickup: cleanText(row[10]), note: cleanText(row[11])
    });
  });
}
