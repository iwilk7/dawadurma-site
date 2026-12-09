/* ====== جمعية الدعوة بضرماء — السكربت المشترك ====== */

/* ---------- أيقونات ---------- */
const IC = {
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  users:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 20c0-2 1.5-3.5 4-3.5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',
  check:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 11l2 2 4-4"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  file:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
  badge:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  doc:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  heart:'<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
  bag:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  building:'<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
  mosque:'<path d="M12 3c-2 2-4 3.5-4 6h8c0-2.5-2-4-4-6zM6 9h12v12H6zM10 21v-5h4v5M4 21h16"/>',
  kaaba:'<rect x="5" y="6" width="14" height="14" rx="1"/><path d="M5 10h14M9 6V4h6v2"/>',
  sun:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  gift:'<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zM12 8s2-5 4.5-3.5S15 8 12 8z"/>'
};
const icon = (n, cls='') => `<svg class="i ${cls}" viewBox="0 0 24 24">${IC[n]||''}</svg>`;
const APPLE = '<svg viewBox="0 0 50 20"><path d="M9.3 2.6c-.6.7-1.5 1.2-2.4 1.1-.1-.9.3-1.9.9-2.5C8.4.5 9.4 0 10.2 0c.1 1-.3 1.9-.9 2.6zm.9 1.3c-1.3-.1-2.5.8-3.1.8-.7 0-1.6-.7-2.7-.7C3 4 1.7 4.8 1 6.1c-1.5 2.5-.4 6.3 1 8.4.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2.1.8-1.2 1.1-2.3 1.2-2.4 0 0-2.2-.9-2.2-3.4 0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.5-1.6-3.1-1.6zM17.6 1.2v15.2h2.4v-5.2h3.3c3 0 5.1-2.1 5.1-5s-2.1-5-5-5h-5.8zm2.4 2h2.7c2.1 0 3.2 1.1 3.2 3s-1.2 3-3.2 3H20v-6zm12.8 13.4c1.5 0 2.9-.8 3.5-2h.1v1.9h2.2V8.9c0-2.2-1.8-3.6-4.5-3.6-2.5 0-4.4 1.4-4.4 3.4h2.2c.2-.9 1-1.6 2.2-1.6 1.4 0 2.2.7 2.2 1.9v.8l-3 .2c-2.8.2-4.3 1.3-4.3 3.3 0 2 1.6 3.3 3.8 3.3zm.6-1.8c-1.3 0-2.1-.6-2.1-1.6s.8-1.6 2.3-1.6l2.7-.2v.9c0 1.4-1.3 2.5-2.9 2.5zm8.1 5.8c2.3 0 3.4-.9 4.4-3.6L50 5.5h-2.4l-2.8 9h-.1l-2.8-9h-2.5l4 11.1-.2.7c-.4 1.1-1 1.6-2 1.6h-.7v1.8c.2.1.7.1.9.1z"/></svg>';
const WA = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6c-3-1.3-5-4.4-5.2-4.6-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>';
const X_ICON = '<svg viewBox="0 0 24 24"><path d="M18.9 2H22l-7.2 8.2L23 22h-6.6l-5.2-6.8L5.3 22H2.2l7.7-8.8L1.8 2h6.8l4.7 6.2L18.9 2zm-1.2 18h1.7L7.4 3.9H5.6L17.7 20z"/></svg>';
const YT = '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>';
const PROJ_ICON = { general:'heart', waqf:'building', masjid:'mosque', umrah:'kaaba', duat:'user', iftar:'moon', siraj:'sun', 'umrah-ehsan':'kaaba' };

/* ---------- أدوات ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const qs = k => new URLSearchParams(location.search).get(k);
const fmt = n => Number(n).toLocaleString('en');
const esc = s => String(s??'').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const paras = t => (t||'').split('\n').filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('');
const isImg = u => /\.(png|jpe?g|webp)(\?|$)/i.test(u);
const imgTag = (src, alt='') => src ? `<img src="${U(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : '';
const project = id => PROJECTS.find(p => p.id === id);
const newsItem = id => NEWS.find(n => n.id == id);

/* ---------- القائمة ---------- */
const NAV = [
  { href:'index.html', label:'الرئيسية' },
  { href:'about.html', label:'عن الجمعية', sub:[
    ['about.html#intro','التعريف بالجمعية'],['about.html#speech','كلمة رئيس الجمعية'],['about.html#board','مجلس الإدارة'],
    ['about.html#ceo','المدير التنفيذي'],['about.html#vision','الرؤية والرسالة والأهداف'],['about.html#structure','الهيكلة الإدارية'],
    ['about.html#license','السجل التجاري والترخيص'],['about.html#plans','الخطط التشغيلية'] ]},
  { href:'projects.html', label:'المشاريع' },
  { href:'media.html', label:'المركز الإعلامي', sub:[
    ['media.html#news','الأخبار'],['media.html#posts','المشاركات'],['media.html#gallery','مكتبة الصور'],
    ['media.html#partners','شركاء النجاح'],['media.html#reports','التقارير الختامية'] ]},
  { href:'governance.html', label:'الحوكمة', sub:[
    ...GOVERNANCE.map(g => ['governance.html#'+g.id, g.title]), ['general-assembly.html','الجمعية العمومية وأعضاؤها'] ]},
  { href:'#', label:'شارك معنا', match:['volunteer.html','membership.html','jobs.html','general-assembly.html'], sub:[
    ['volunteer.html','التطوع'],['membership.html','تسجيل العضوية'],['jobs.html','التوظيف'] ]},
  { href:'contact.html', label:'تواصل معنا' }
];

function renderChrome(){
  const page = location.pathname.split('/').pop() || 'index.html';
  const navHtml = NAV.map(n => {
    const active = n.href === page || (n.match||[]).includes(page) || (n.sub||[]).some(s => s[0].split('#')[0] === page);
    return `<li class="${n.sub?'has-sub':''}"><a href="${n.href}" class="${active?'active':''}">${n.label}</a>${
      n.sub ? `<ul class="sub">${n.sub.map(s=>`<li><a href="${s[0]}">${s[1]}</a></li>`).join('')}</ul>` : ''}</li>`;
  }).join('');

  const header = `
  <div class="topbar"><div class="wrap">
    <div class="contact"><a href="tel:+${SITE.phone}" dir="ltr">${SITE.phoneFmt}</a><span class="mail"><a href="mailto:${SITE.email}">${SITE.email}</a></span></div>
    <div class="social"><a href="${SITE.twitter}" target="_blank" rel="noopener" aria-label="X">${X_ICON}</a><a href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${YT}</a></div>
  </div></div>
  <header class="site-header"><div class="wrap">
    <a href="index.html" class="brand">
      <img src="${SITE.logo}" alt="${SITE.name}">
    </a>
    <nav class="main-nav" id="mainNav"><ul>${navHtml}</ul></nav>
    <div class="header-actions">
      <a href="donate.html" class="btn btn-primary btn-donate">تبرّع الآن</a>
      <button class="menu-btn" aria-label="القائمة" onclick="document.getElementById('mainNav').classList.toggle('open')"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </div></header>`;

  const footer = `
  <footer class="site-footer"><div class="wrap">
    <div class="cols">
      <div>
        <img src="${SITE.logoWhite}" alt="${SITE.name}" style="height:64px;width:auto;margin-bottom:.4rem">
        <p style="font-size:.92rem;margin-top:.6rem">${ABOUT.vision}.</p>
        <div class="lic"><span>ترخيص المركز الوطني لتنمية القطاع غير الربحي: ${SITE.license}</span><span>السجل التجاري: ${SITE.cr}</span></div>
        <div class="social" style="margin-top:1rem"><a href="${SITE.twitter}" target="_blank" rel="noopener" aria-label="X">${X_ICON}</a><a href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${YT}</a></div>
      </div>
      <div><h4>عن الجمعية</h4><ul>
        <li><a href="about.html">التعريف بالجمعية</a></li><li><a href="about.html#board">مجلس الإدارة</a></li>
        <li><a href="governance.html">الحوكمة والشفافية</a></li><li><a href="general-assembly.html">الجمعية العمومية</a></li>
        <li><a href="media.html#reports">التقارير الختامية</a></li></ul></div>
      <div><h4>روابط مهمة</h4><ul>
        <li><a href="projects.html">المشاريع</a></li><li><a href="donate.html">تبرّع الآن</a></li>
        <li><a href="media.html">المركز الإعلامي</a></li><li><a href="volunteer.html">التطوع</a></li>
        <li><a href="membership.html">تسجيل العضوية</a></li><li><a href="jobs.html">التوظيف</a></li></ul></div>
      <div><h4>تواصل معنا</h4><ul>
        <li><a href="tel:+${SITE.phone}" dir="ltr">${SITE.phoneFmt}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li><a href="${SITE.map}" target="_blank" rel="noopener">${SITE.address}</a></li><li><a href="contact.html">نموذج التواصل والمقترحات</a></li></ul></div>
    </div>
    <div class="bottom"><span>© ${new Date().getFullYear()} ${SITE.name}. جميع الحقوق محفوظة.</span><span>مرخّصة من المركز الوطني لتنمية القطاع غير الربحي</span></div>
  </div></footer>
  <a class="wa-float" href="https://api.whatsapp.com/send?phone=${SITE.phone}" target="_blank" rel="noopener" aria-label="واتساب">${WA}</a>
  ${page !== 'donate.html' && page !== 'thanks.html' ? `<button class="btn btn-primary quick-donate" onclick="openQuick()">${icon('heart','')} تبرّع سريع</button>
  <div class="mobile-bar"><button class="btn btn-primary" onclick="openQuick()">تبرّع سريع</button><a href="projects.html" class="btn btn-ghost">المشاريع</a></div>` : ''}
  <div class="modal" id="quickModal" onclick="if(event.target===this)closeQuick()"><div class="box">
    <button class="x" onclick="closeQuick()">✕</button>
    <h3>تبرّع سريع</h3><p class="muted" style="font-size:.9rem">اختر المشروع والمبلغ وأكمل خلال ثوانٍ.</p>
    <div class="proj-pick">${PROJECTS.filter(p=>p.status==='open').map((p,i)=>`<label><input type="radio" name="qp" value="${p.id}" ${i===0?'checked':''}> ${p.title}</label>`).join('')}</div>
    <div class="amounts" data-amounts><button data-v="50">50</button><button data-v="100" class="sel">100</button><button data-v="500">500</button><button data-v="1000">1000</button></div>
    <label class="custom"><input type="number" min="1" placeholder="مبلغ آخر" data-custom><span>ر.س</span></label>
    <button class="btn btn-primary btn-block" onclick="goQuick()">متابعة التبرع</button>
  </div></div>
  <div class="lightbox" id="lightbox" onclick="if(event.target===this)this.classList.remove('open')"><button onclick="this.parentElement.classList.remove('open')">✕</button><img alt=""></div>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
  $$('#mainNav a').forEach(a => a.addEventListener('click', () => $('#mainNav').classList.remove('open')));
}

/* ---------- مبالغ التبرع ---------- */
function bindAmounts(root=document){
  $$('[data-amounts]', root).forEach(box => {
    const scope = box.closest('.donate-card,.box,form,section') || document;
    box.addEventListener('click', e => {
      const b = e.target.closest('button[data-v]'); if(!b) return;
      e.preventDefault();
      $$('button', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel');
      const c = $('[data-custom]', scope); if(c) c.value='';
      scope.dataset.amount = b.dataset.v;
      scope.dispatchEvent(new CustomEvent('amount', {detail:+b.dataset.v}));
    });
    const c = $('[data-custom]', scope);
    c && c.addEventListener('input', () => {
      if(!c.value) return; $$('button', box).forEach(x => x.classList.remove('sel'));
      scope.dataset.amount = c.value; scope.dispatchEvent(new CustomEvent('amount', {detail:+c.value}));
    });
    scope.dataset.amount = scope.dataset.amount || ($('button.sel', box)?.dataset.v || 100);
  });
}
function amountOf(el){ return +(el.closest('.donate-card,.box,form,section')?.dataset.amount || 100); }
function openQuick(){ $('#quickModal').classList.add('open'); }
function closeQuick(){ $('#quickModal').classList.remove('open'); }
function goQuick(){ const p = $('input[name=qp]:checked').value; const a = amountOf($('#quickModal [data-amounts]')); location.href = `donate.html?p=${p}&a=${a}`; }
function goDonate(btn, p){ location.href = `donate.html?p=${p}&a=${amountOf(btn)}`; }

/* ---------- Lightbox ---------- */
function openLight(src){ const l = $('#lightbox'); $('img', l).src = src; l.classList.add('open'); }
document.addEventListener('click', e => {
  const a = e.target.closest('[data-light]'); if(!a) return;
  e.preventDefault(); openLight(a.getAttribute('href') || a.dataset.light);
});

/* ---------- عدّاد ---------- */
function countUp(){
  const io = new IntersectionObserver(es => es.forEach(en => {
    if(!en.isIntersecting) return;
    const el = en.target, n = +el.dataset.n, plus = el.dataset.plus === '1'; let t0 = null;
    const step = ts => { t0 ??= ts; const k = Math.min((ts-t0)/1400,1);
      el.textContent = (plus?'+':'') + fmt(Math.round(n*(1-Math.pow(1-k,3)))); if(k<1) requestAnimationFrame(step); };
    requestAnimationFrame(step); io.unobserve(el);
  }), {threshold:.4});
  $$('[data-n]').forEach(el => io.observe(el));
}

/* ---------- قالب الغلاف الموحّد ---------- */
const THEME_COLOR = { t1:'c-navy', t2:'c-green', t3:'c-gold', t4:'c-teal', t5:'c-green', t6:'c-deep' };
const DON_TYPES = { self:'عن نفسي', gift:'إهداء', dead:'عن متوفى', sick:'عن مريض' };
function projectCover(p, wide=false){
  const tag = p.status==='done' ? '<span class="cat done">✓ مكتمل</span>' : `<span class="cat">${p.phase ? p.phase.label : p.cat}</span>`;
  return `<div class="cover ${THEME_COLOR[p.theme]||'c-navy'} ${wide?'wide':''}" role="img" aria-label="${esc(p.title)}">
    <span class="arc"></span><img class="wm" src="${SITE.mark}" alt="">
    ${scene(p.id)}${tag}
    <div class="txt"><div class="ttl">${p.title}</div><div class="sub">${p.status==='done'?p.line:(p.cat+' · '+p.line)}</div></div></div>`;
}
/* قالب الأخبار: بوستر ثابت — العنصر الأبرز في الوسط بخط كبير، ورسمة خفيفة خلفه */
const NEWS_LOOK = {
  stat:       { color:'c-green',  scene:null,         tag:'إنجاز' },
  national:   { color:'c-saudi',  scene:'post',       tag:'مناسبة وطنية' },
  founding:   { color:'c-earth',  scene:'founding',   tag:'مناسبة وطنية' },
  ramadan:    { color:'c-deep',   scene:'iftar',      tag:'رمضان' },
  quran:      { color:'c-green',  scene:'duat',       tag:'خبر' },
  congrats:   { color:'c-navy',   scene:'thanks',     tag:'تهنئة' },
  thanks:     { color:'c-gold',   scene:'thanks',     tag:'شكر وعرفان' },
  election:   { color:'c-navy',   scene:'election',   tag:'الحوكمة' },
  condolence: { color:'c-grey',   scene:'condolence', tag:'تعزية' },
  heritage:   { color:'c-earth',  scene:'founding',   tag:'مشاركة' },
  news:       { color:'c-navy',   scene:'news',       tag:'خبر' }
};
const NEWS_STYLE = {
  3631:{k:'stat', big:'96.2%', small:'نتيجة تقييم الحوكمة لعام 2025م', pct:96.2},
  3547:{k:'national', big:'اليوم الوطني', small:'السعودي'},
  3546:{k:'national', big:'96', small:'اليوم الوطني السعودي'},
  2958:{k:'national', big:'95', small:'اليوم الوطني السعودي'},
  3155:{k:'national', big:'اللهم احفظ المملكة', small:'قيادةً وشعباً'},
  2556:{k:'founding', big:'يوم التأسيس', small:'1727م · يوم بدينا'},
  3548:{k:'congrats', big:'تهنئة', small:'اعتماد تشكيل مجلس الإدارة'},
  3160:{k:'ramadan', big:'رمضان مبارك', small:'أعاده الله علينا وعليكم بالخير'},
  3159:{k:'ramadan', big:'مسابقة رمضان', small:'الدعوية'},
  3161:{k:'quran', big:'توزيع المصاحف', small:'في شهر الخير، شهر القرآن'},
  3194:{k:'election', big:'انتخابات مجلس الإدارة', small:'الدورة الثانية'},
  2961:{k:'condolence', big:'إنا لله وإنا إليه راجعون', small:'تعزية في وفاة سماحة المفتي العام'},
  2712:{k:'thanks', big:'شكر وعرفان', small:'مؤسسة سليمان بن عبدالعزيز الراجحي الخيرية'},
  2711:{k:'thanks', big:'شكر وعرفان', small:'مؤسسة سليمان بن عبدالعزيز الراجحي الخيرية'},
  3158:{k:'heritage', big:'بأيدٍ أمينة', small:'نحفظ تاريخنا ونبني مستقبلنا'}
};
function newsCover(n, wide=false){
  const linked = PROJECTS.find(p => p.news == n.id) || project({3152:'waqf',2236:'siraj'}[n.id]);
  const st = NEWS_STYLE[n.id];
  if(!st && linked) return projectCover(linked, wide);            // خبر عن مشروع = غلاف المشروع
  const s = st || { k:'news', big:n.title, small:'' };
  const L = NEWS_LOOK[s.k] || NEWS_LOOK.news;
  const long = s.big.length > 14, num = /^[\d.%]+$/.test(s.big);
  const ring = s.pct ? `<svg class="ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-opacity=".15" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(s.pct/100*314.16).toFixed(1)} 314.16" transform="rotate(-90 60 60)"/><path d="M42 60 l12 12 24 -26" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>` : '';
  return `<div class="cover poster ${L.color} k-${s.k} ${wide?'wide':''}" role="img" aria-label="${esc(n.title)}">
    ${L.scene ? `<svg class="bg-scene" viewBox="0 0 400 250" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${SCENES[L.scene]}</svg>` : ''}
    <img class="pm" src="${SITE.mark}" alt=""><span class="cat">${L.tag}</span>
    <div class="mid">${ring}<div><div class="big ${num?'num':''} ${long?'long':''}">${esc(s.big)}</div>${s.small?`<div class="small">${esc(s.small)}</div>`:''}</div></div>
    <div class="strip"><span>${SITE.short}</span><span>${n.date}</span></div></div>`;
}

/* ---------- بطاقة الشكر (نفس تصميم صورة الواتساب) ---------- */
function thanksCard(o){
  // o: {type, donor, on, project, ref, date, to}  to='donor' | 'recipient'
  let hi, name, msg;
  const P = `<b>${esc(o.project)}</b>`;
  if(o.to === 'recipient'){
    if(o.type==='gift'){ hi='أهداك'; name=esc(o.donor||'محبٌّ لك'); msg=`صدقةً في ${P}، جعلها الله في ميزان حسناتكما.`; }
    else if(o.type==='dead'){ hi='صدقة جارية عن'; name=esc(o.on); msg=`قدّمها ${esc(o.donor||'محبٌّ له')} في ${P}، رحمه الله وجعلها نوراً له.`; }
    else { hi='صدقة عن'; name=esc(o.on); msg=`قدّمها ${esc(o.donor||'محبٌّ له')} في ${P}، نسأل الله له الشفاء العاجل.`; }
  } else {
    hi='شكراً لك'; name=esc(o.donor||'فاعل خير');
    msg = o.type==='dead' ? `تقبّل الله صدقتك عن ${esc(o.on)} في ${P}، وجعلها نوراً له.` :
          o.type==='sick' ? `تقبّل الله صدقتك عن ${esc(o.on)} في ${P}، وكتب له الشفاء.` :
          o.type==='gift' ? `أهديت ${esc(o.on)} صدقةً في ${P}، تقبّل الله منكما.` :
          `بعطائك نمضي في ${P}، ويبقى أجره جارياً لك بإذن الله.`;
  }
  return `<div class="tcard"><div class="tc-in">
    <div class="tc-top"><img src="${SITE.logoWhite}" alt=""></div>
    <div class="tc-main"><div class="tc-hi">${hi}</div><div class="tc-name">${name}</div><div class="tc-msg">${msg}</div></div>
    <div class="tc-box"><div class="tc-proj">${o.to==='recipient'?'في مشروع':'ساهمت في'}</div><div class="tc-pname">${esc(o.project)}</div>
      <div class="tc-dua">${o.type==='dead'?'اللهم اغفر له وارحمه':o.type==='sick'?'اللهم اشفه شفاءً لا يغادر سقماً':'جعله الله في ميزان حسناتك'}</div>
      <div class="tc-foot"><span>dawadurma.org.sa</span><span>${esc(o.ref)} · ${esc(o.date)}</span></div></div>
  </div></div>`;
}

/* ---------- واجهة الرئيسية (النسخة ب): سلايدر مشاريع + شريط تبرع سريع ---------- */
const HB_COLORS = { 'c-navy':['#0B527E','#0B3F5F'], 'c-green':['#3E7F24','#2a5a15'], 'c-teal':['#16696b','#0e4a4f'], 'c-gold':['#a07a2e','#5e4515'], 'c-deep':['#0B3F5F','#082F47'] };
function heroBHtml(open){
  const slides = ['waqf','masjid','umrah','iftar'].map(project).filter(Boolean);
  return `<section class="hero-b">
    <div class="hb-track" id="hbTrack">${slides.map((p,i)=>{ const [c,ink]=HB_COLORS[THEME_COLOR[p.theme]]||HB_COLORS['c-navy'];
      return `<article class="hb-slide" style="--c:${c};--ink:${ink}" id="hb${i}">
        <div class="wrap hb-in">
          <div class="hb-text">
            <span class="hb-cat">${p.phase ? p.phase.label : p.cat}</span>
            <h1>${p.title}</h1>
            <p>${p.summary}</p>
            <div class="actions"><a class="btn hb-btn" href="donate.html?p=${p.id}">تبرّع الآن</a><a class="btn btn-ghost" href="project.html?id=${p.id}">تفاصيل المشروع</a></div>
          </div>
          <div class="hb-art">${scene(p.id)}</div>
        </div></article>`; }).join('')}
    </div>
    <div class="hb-nav wrap"><div class="hb-dots">${slides.map((p,i)=>`<button type="button" aria-label="${esc(p.title)}" data-i="${i}" class="${i?'':'on'}"></button>`).join('')}</div>
      <div class="hb-arrows"><button type="button" data-d="-1" aria-label="السابق">→</button><button type="button" data-d="1" aria-label="التالي">←</button></div></div>
    <div class="wrap"><div class="hb-quick">
      <label class="hb-sel"><small>المشروع</small><select id="hbProj">${open.map(p=>`<option value="${p.id}">${p.title}</option>`).join('')}</select></label>
      <div class="hb-amts"><small>المبلغ</small><div class="amounts" data-amounts><button data-v="50">50</button><button data-v="100" class="sel">100</button><button data-v="500">500</button></div></div>
      <label class="custom hb-custom"><input type="number" min="1" placeholder="مبلغ آخر" data-custom><span>ر.س</span></label>
      <button class="btn btn-apple hb-pay" onclick="goDonate(this, document.getElementById('hbProj').value)"><span>تبرّع عبر</span>${APPLE}</button>
    </div>
    <div class="hb-trust"><span>${icon('shield')} تقييم الحوكمة <b>${SITE.governance}</b></span><span>${icon('doc')} ترخيص رقم <b>${SITE.license}</b></span><span>${icon('clock')} منذ <b>1413هـ</b></span><span>${icon('heart')} دفع آمن عبر <b>ميسر</b></span></div>
    </div>
  </section>`;
}
function initHeroB(){
  const tr = document.getElementById('hbTrack'); if(!tr) return;
  const n = tr.children.length; let i = 0, timer;
  const go = k => { i = (k+n)%n; tr.scrollTo({left: tr.children[i].offsetLeft - tr.offsetLeft, behavior:'smooth'}); };
  const dots = $$('.hb-dots button');
  const mark = () => dots.forEach((d,k)=>d.classList.toggle('on',k===i));
  tr.addEventListener('scroll', () => { const w = tr.clientWidth; const k = Math.round(Math.abs(tr.scrollLeft)/w); if(k!==i){ i=k; mark(); } }, {passive:true});
  dots.forEach(d => d.onclick = () => { go(+d.dataset.i); mark(); restart(); });
  $$('.hb-arrows button').forEach(b => b.onclick = () => { go(i + +b.dataset.d); mark(); restart(); });
  const restart = () => { clearInterval(timer); if(!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(()=>{ go(i+1); mark(); }, 6500); };
  tr.addEventListener('pointerdown', () => clearInterval(timer));
  restart();
  const qd = document.querySelector('.quick-donate'), bar = document.querySelector('.hb-quick');
  if(qd && bar) new IntersectionObserver(es => qd.classList.toggle('hide', es[0].isIntersecting)).observe(bar);
}
document.addEventListener('DOMContentLoaded', () => setTimeout(initHeroB, 0));

/* ---------- واجهة الرئيسية (النسخة ج): هوية الجمعية ورسالتها ---------- */
function heroCHtml(){
  const pillars = [
    ['book','العلم الشرعي','تبصير المسلمين بأمور دينهم عقيدةً وعبادةً ومعاملةً وأخلاقاً.', STATS[1]],
    ['users','توعية الجاليات','دعوة غير المسلمين وتعريفهم بالإسلام وبيان محاسنه لهم.', STATS[0]],
    ['shield','الوسطية والتقنية','نشر الوسطية وحماية المجتمع من الغلو، وتسخير التقنية في الدعوة.', STATS[3]]
  ];
  return `<section class="hero-c"><div class="wrap hc-in">
    <div class="hc-text">
      <span class="eyebrow">${SITE.name} · منذ 1413هـ</span>
      <h1>الدعوة إلى الله<br><em>بعلمٍ وعمل</em></h1>
      <p class="lead">أكثر من ثلاثين عاماً في محافظة ضرماء: نعلّم العلم الشرعي، ونعرّف غير المسلمين بالإسلام، وننشر الوسطية — بدعم أهل الخير وجهد المتطوعين.</p>
      <div class="actions"><a href="about.html" class="btn btn-navy">تعرّف على الجمعية</a><a href="media.html" class="btn btn-ghost">شاهد أثرنا</a><a href="donate.html" class="link hc-support">ادعم رسالتنا ←</a></div>
    </div>
    <div class="hc-art" aria-hidden="true">
      <span class="ring r1"></span><span class="ring r2"></span><span class="ring r3"></span>
      <img src="${SITE.mark}" alt="">
      <span class="hc-badge b1"><b>${SITE.governance}</b>تقييم الحوكمة</span>
      <span class="hc-badge b2"><b>${SITE.license}</b>رقم الترخيص</span>
    </div>
  </div>
  <div class="wrap hc-pillars">${pillars.map(([ic,t,d,st])=>`<div class="hc-p"><span class="ic-box">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p><span class="hc-num"><b>${st.plus?'+':''}${fmt(st.n)}</b> ${st.label}</span></div></div>`).join('')}</div>
  </section>`;
}

/* ---------- مكوّنات ---------- */
function projectCard(p){
  return `<article class="card" data-s="${p.status}">
    <a href="project.html?id=${p.id}">${projectCover(p)}</a>
    <div class="body"><p>${p.summary}</p>
      ${p.phase ? `<div class="bar"><i style="width:${Math.round((p.phase.done+.4)/p.phase.total*100)}%"></i></div><div class="meta"><span>المرحلة ${p.phase.done} <b>مكتملة</b></span></div>` : ''}
      ${p.facts ? `<div class="meta">${p.facts.map(f=>`<span>${f[0]} <b>${f[1]}</b></span>`).join('')}</div>` : ''}
      <div class="foot">${p.status==='open' ? `<a class="btn btn-primary btn-sm" href="donate.html?p=${p.id}">تبرّع الآن</a>` : ''}<a class="btn btn-ghost btn-sm" href="project.html?id=${p.id}">${p.status==='open'?'التفاصيل':'تفاصيل المشروع'}</a></div>
    </div></article>`;
}
function newsCard(n){
  return `<article class="card">
    <a href="news.html?id=${n.id}">${newsCover(n)}</a>
    <div class="body"><h3><a href="news.html?id=${n.id}">${n.title}</a></h3>
      ${n.body ? `<p>${esc(n.body.split('\n')[0]).slice(0,110)}${n.body.length>110?'…':''}</p>` : ''}
      <div class="foot"><a class="link" href="news.html?id=${n.id}">اقرأ المزيد ←</a></div></div></article>`;
}
function docRow([title, url]){
  const u = U(url), img = isImg(u);
  const view = img ? `<a href="${u}" data-light title="معاينة">${icon('eye')}</a>` : `<a href="${u.replace('&raw=1','').replace('?raw=1','')}" target="_blank" rel="noopener" title="معاينة">${icon('eye')}</a>`;
  return `<div class="doc"><span class="fi ${img?'img':''}">${img?'IMG':'PDF'}</span><span>${esc(title)}</span><div class="dl">${view}<a href="${u}" target="_blank" rel="noopener" download title="تحميل">${icon('dl')}</a></div></div>`;
}
function partnerItem(src){ return `<div class="partner">${imgTag(src,'شريك نجاح')}</div>`; }
function donateWidget(p, opts={}){
  const ph = p.phase;
  return `<div class="donate-card" id="donateBox">
    <span class="tag">${opts.tag || 'تبرّع لهذا المشروع'}</span>
    <h3>${p.title}</h3><p class="sub">${opts.sub || p.summary}</p>
    ${ph ? `<div class="phases">${Array.from({length:ph.total},(_,i)=>`<div class="phase ${i<ph.done?'done':i===ph.done?'now':''}"></div>`).join('')}</div>
      <div class="phase-labels"><span>المرحلة 1 ✓</span><span>المرحلة 2 جارية</span><span>الاكتمال</span></div>` : ''}
    <div class="amounts" data-amounts><button data-v="50">50</button><button data-v="100" class="sel">100</button><button data-v="500">500</button><button data-v="1000">1000</button></div>
    <label class="custom"><input type="number" min="1" placeholder="مبلغ آخر" data-custom><span>ر.س</span></label>
    <button class="btn btn-apple btn-block" onclick="goDonate(this,'${p.id}')"><span>تبرّع عبر</span>${APPLE}</button>
    <button class="btn btn-ghost btn-block" style="margin-top:.5rem;border-radius:12px" onclick="goDonate(this,'${p.id}')">مدى / بطاقة ائتمانية / STC Pay</button>
    <div class="pay-logos"><span>mada</span><span>VISA</span><span>Mastercard</span><span>STC Pay</span></div>
    <p class="secure">🔒 دفع آمن داخل الموقع — يصلك الإيصال على واتساب</p>
  </div>`;
}
function shareBar(title){
  const url = encodeURIComponent(location.href), t = encodeURIComponent(title);
  return `<div class="share"><b style="margin-inline-end:.5rem;color:var(--navy)">شارك الأجر:</b>
    <a href="https://api.whatsapp.com/send?text=${t}%20${url}" target="_blank" rel="noopener" aria-label="واتساب">${WA}</a>
    <a href="https://twitter.com/intent/tweet?text=${t}&url=${url}" target="_blank" rel="noopener" aria-label="X">${X_ICON}</a>
    <button onclick="navigator.clipboard&&navigator.clipboard.writeText(location.href);this.innerHTML='✓'" aria-label="نسخ الرابط"><svg viewBox="0 0 24 24" style="fill:none;stroke:var(--navy);stroke-width:2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg></button></div>`;
}
function pageHero(title, desc, crumbs=[]){
  return `<section class="page-hero"><div class="wrap">
    <div class="crumbs"><a href="index.html">الرئيسية</a>${crumbs.map(c=>`<span>${c[1]?`<a href="${c[1]}">${c[0]}</a>`:c[0]}</span>`).join('')}</div>
    <h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div></section>`;
}
/* تفعيل الرابط النشط في القائمة الجانبية عند التمرير */
function spyNav(){
  const links = $$('.side-nav a[href^="#"]'); if(!links.length) return;
  const io = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting){ links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#'+en.target.id)); } }), {rootMargin:'-40% 0px -55% 0px'});
  links.forEach(l => { const t = $(l.getAttribute('href')); t && io.observe(t); });
}

document.addEventListener('DOMContentLoaded', () => {
  renderChrome();
  if(window.renderPage) window.renderPage();
  bindAmounts(); countUp(); spyNav();
  if(location.hash){ const t = $(location.hash); t && setTimeout(()=>t.scrollIntoView(), 60); }
});

/* رسالة نجاح بعد إرسال النماذج (تُستبدل بالإرسال الفعلي للخادم) */
function done(form, msg){ form.innerHTML = `<div class="notice full">${msg}</div>`; form.scrollIntoView({behavior:'smooth',block:'center'}); return false; }
