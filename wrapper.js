// ===== ผู้ดูแลแก้บรรทัดนี้บรรทัดเดียว: URL เว็บแอปที่ลงท้าย /exec (ใช้ร่วมกันทั้ง index.html และ contractor.html) =====
const WEBAPP_URL = 'https://script.google.com/macros/s/AKfycby4v0Qq10wd1Yicw_vka1EqNiliKwHGXzDCWcnV23xmCAzxzwG44C2vbYjBvZlBPzE1UA/exec';
// ====================================================================================================
// หน้า GitHub Pages เปิดเว็บแอปเต็มจอ และส่งต่อพารามิเตอร์ เช่น ?page=placement&tab=bin
// ลิงก์ภายในระบบชี้กลับมาที่หน้า GitHub นี้ (ตั้ง "ลิงก์หน้าเว็บ (GitHub Pages)" ในชีต ตั้งค่าระบบ) ผู้ใช้จึงอยู่บน GitHub ตลอด
// หน้าใดกำหนด window.GS_FORCE = {page:'contractor'} จะเปิดหน้านั้นเสมอ (contractor.html)
(function () {
  const $ = id => document.getElementById(id);
  const show = id => { $(id).style.display = id === 'app' ? 'block' : 'flex'; };
  if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(WEBAPP_URL)) { show('setup'); return; }

  // พารามิเตอร์: ของหน้า (เช่น ?page=placement) + ค่าบังคับของหน้านี้ (contractor.html)
  const qs = new URLSearchParams(location.search);
  const force = window.GS_FORCE || {};
  Object.keys(force).forEach(key => qs.set(key, force[key]));
  // gh = โฟลเดอร์ของหน้า GitHub นี้ → ระบบใช้ทำลิงก์ไปหน้าอื่น (เช่น หน้าตรวจถังขยะ) ให้เปิดผ่าน GitHub เสมอ
  qs.set('gh', location.origin + location.pathname.replace(/[^/]*$/, ''));
  const s = qs.toString();
  const url = WEBAPP_URL + (s ? '?' + s : '');

  const app = $('app'), alt = $('alt');
  alt.href = url;
  show('loading');
  const stopPoster = loadingPoster($('wpl'));
  app.onload = () => {
    $('loading').classList.add('out');
    setTimeout(() => { $('loading').style.display = 'none'; stopPoster(); }, 400);
    alt.style.display = 'block';
  };
  app.src = url;
  show('app');

  // โปสเตอร์คัดแยกขยะระหว่างรอเปิดระบบ: ป้ายถังจาก std/bin-*.jpg (เอกสารมาตรฐานจุดคัดแยก) สลับทีละประเภท
  // ข้อความย่อจากคู่มือคัดแยกขยะในระบบ · หลังเข้าระบบ หน้าหลักและหน้าเข้าสู่ระบบแสดงโปสเตอร์ฉบับเต็มที่ผู้ดูแลแก้ไขได้
  function loadingPoster(el) {
    if (!el) return () => {};
    const P = [
      ['general', 'ขยะทั่วไป', '#1d4ed8', 'ถุงดำ · ถังสีน้ำเงิน', 'ซองขนม · ทิชชู่ไม่เปื้อนเลือด · กล่องโฟม/ถุงเปื้อนอาหาร'],
      ['wet', 'ขยะเปียก', '#16a34a', 'ถุงเขียว · ถังสีเขียว', 'เศษอาหาร · เปลือกผลไม้/เศษผัก · กากกาแฟ'],
      ['recycle', 'ขยะรีไซเคิล', '#ca8a04', 'ถุงเหลือง · ถังสีเหลือง', 'ขวด PET (เทน้ำออก) · กระป๋อง · กล่องกระดาษ'],
      ['paper', 'กระดาษควบคุม', '#64748b', 'ถุงขาว · ส่งย่อยทำลาย', 'เอกสารที่มีข้อมูลผู้ป่วย · เอกสารลับ'],
      ['infect', 'ขยะติดเชื้อ', '#dc2626', 'ถุงแดง · ถังสีแดง', 'สำลี/ก๊อซเปื้อนเลือด · ถุงมือที่ใช้กับผู้ป่วย · ของมีคมทิ้งภาชนะเฉพาะ'],
      ['chem', 'ขยะสารเคมี', '#ea580c', 'ถุงส้ม · ถังสีส้ม', 'ภาชนะบรรจุสารเคมี · น้ำยาเสื่อมสภาพ'],
      ['metal', 'ขยะโลหะหนัก', '#ea580c', 'ถุงส้ม · ถังสีส้ม', 'หลอดไฟ · ถ่านไฟฉาย/แบตเตอรี่ · ปรอท'],
      ['pharma', 'ขยะยา', '#ea580c', 'ถุงส้ม · ถังสีส้ม', 'ยาหมดอายุ · ยาเหลือใช้'],
      ['cyto', 'ขยะยาเคมีบำบัด', '#7c3aed', 'ถุงม่วง · ถังสีม่วง', 'ยาเคมีบำบัดเหลือใช้ · อุปกรณ์ที่ปนเปื้อน']
    ];
    const IC = { general: '🗑️', wet: '🍃', recycle: '♻️', paper: '📄', infect: '☣️', chem: '⚗️', metal: '🔋', pharma: '💊', cyto: '⚠️' };
    let i = Math.floor(Math.random() * P.length);
    el.innerHTML = '<div class="wpl-k">♻️ ทิ้งให้ถูกถัง</div>' + P.map(p =>
      '<figure class="wpl-s" style="--c:' + p[2] + '"><div class="wpl-i">' + IC[p[0]] + '<img src="std/bin-' + p[0] + '.jpg" alt="ป้ายถัง' + p[1] + '" onerror="this.remove()"></div>' +
      '<figcaption><b><i></i>' + p[1] + '</b><small>' + p[3] + '</small><span>' + p[4] + '</span></figcaption></figure>').join('');
    const s = el.querySelectorAll('.wpl-s');
    const on = () => s.forEach((x, k) => x.classList.toggle('on', k === i));
    on();
    el.style.display = 'block';
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
    const t = setInterval(() => { i = (i + 1) % P.length; on(); }, 2800);
    return () => clearInterval(t);
  }
})();
