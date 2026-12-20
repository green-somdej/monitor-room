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

  // ใบไม้ปลิวและข้อความสถานะหมุนเวียน
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && $('leaves')) {
    const em = ['🍃', '🌿', '🍂', '🌱'];
    $('leaves').innerHTML = Array.from({ length: 12 }, (_, i) =>
      `<span class="leaf" style="left:${5 + i * 8}%;font-size:${14 + (i * 5 % 12)}px;animation-duration:${8 + (i * 3 % 7)}s;animation-delay:-${(i * 1.7).toFixed(1)}s"><b>${em[i % em.length]}</b></span>`).join('');
  }
  const msgs = document.querySelectorAll('#status span');
  let k = 0;
  const timer = setInterval(() => { msgs[k].classList.remove('on'); k = (k + 1) % msgs.length; msgs[k].classList.add('on'); }, 1600);

  // พารามิเตอร์: ของหน้า (เช่น ?page=placement) + ค่าบังคับของหน้านี้ (contractor.html)
  const qs = new URLSearchParams(location.search);
  const force = window.GS_FORCE || {};
  Object.keys(force).forEach(key => qs.set(key, force[key]));
  const s = qs.toString();
  const url = WEBAPP_URL + (s ? '?' + s : '');

  const app = $('app'), alt = $('alt');
  alt.href = url;
  show('loading');
  app.onload = () => {
    clearInterval(timer);
    $('loading').classList.add('out');
    setTimeout(() => { $('loading').style.display = 'none'; }, 750);
    alt.style.display = 'block';
  };
  app.src = url;
  show('app');
})();
