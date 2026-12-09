/* =========================================================
   رسومات أغلفة المشاريع — رسومات أصلية بأسلوب واحد (سيلويت)
   تُرسم بلون المشروع (currentColor) بطبقات شفافية مختلفة
   viewBox 400x250 — الرسم يقع في الجهة اليسرى من الغلاف
   ========================================================= */
const SCENES = {

/* مبنى وقف الجمعية — مبنى تحت الإنشاء مع رافعة وسقالات */
waqf: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <!-- الرافعة -->
  <rect x="58" y="40" width="7" height="184" opacity=".55"/>
  <path d="M61 40 L61 28 L67 40 Z" opacity=".55"/>
  <rect x="20" y="40" width="190" height="6" opacity=".55"/>
  <rect x="20" y="46" width="22" height="12" opacity=".45"/>
  <path d="M61 28 L200 40 M61 28 L24 40" stroke="currentColor" stroke-width="1.5" opacity=".5" fill="none"/>
  <rect x="181" y="46" width="1.6" height="46" opacity=".55"/>
  <rect x="172" y="92" width="20" height="10" rx="1" opacity=".6"/>
  <!-- المبنى: طابقان مكتملان + طابق تحت الإنشاء -->
  <rect x="120" y="150" width="190" height="74" opacity=".85"/>
  <rect x="120" y="110" width="190" height="42" opacity=".6"/>
  ${[0,1,2,3,4,5].map(i=>`<rect x="${134+i*29}" y="166" width="16" height="22" fill="#fff" opacity=".55"/><rect x="${134+i*29}" y="196" width="16" height="22" fill="#fff" opacity=".55"/>`).join('')}
  <rect x="198" y="196" width="34" height="28" fill="#fff" opacity=".7"/>
  <!-- أعمدة الطابق الثالث + سقالة -->
  ${[0,1,2,3,4].map(i=>`<rect x="${122+i*46}" y="74" width="6" height="38" opacity=".5"/>`).join('')}
  <rect x="118" y="72" width="196" height="4" opacity=".45"/>
  <path d="M316 224 V68 M336 224 V68 M316 100 L336 130 M336 100 L316 130 M316 150 L336 180 M336 150 L316 180 M312 100 H340 M312 150 H340 M312 200 H340" stroke="currentColor" stroke-width="2.5" opacity=".35" fill="none"/>
</g>`,

/* طيّب مسجدك — مسجد بقبة ومئذنتين وهلال */
masjid: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <!-- المئذنتان -->
  <rect x="70" y="70" width="18" height="154" opacity=".55"/><path d="M70 70 L79 38 L88 70 Z" opacity=".55"/><rect x="66" y="108" width="26" height="6" opacity=".55"/>
  <rect x="300" y="70" width="18" height="154" opacity=".55"/><path d="M300 70 L309 38 L318 70 Z" opacity=".55"/><rect x="296" y="108" width="26" height="6" opacity=".55"/>
  <path d="M79 28 a6 6 0 1 0 4 10 a5 5 0 1 1 -4 -10z M309 28 a6 6 0 1 0 4 10 a5 5 0 1 1 -4 -10z" opacity=".6"/>
  <!-- القبة الكبيرة -->
  <path d="M130 150 C130 96 168 78 194 62 C220 78 258 96 258 150 Z" opacity=".75"/>
  <rect x="191" y="40" width="6" height="24" opacity=".7"/>
  <path d="M194 26 a8 8 0 1 0 6 13 a6.5 6.5 0 1 1 -6 -13z" opacity=".8"/>
  <!-- جسم المسجد -->
  <rect x="104" y="148" width="180" height="76" opacity=".9"/>
  ${[0,1,2,3,4].map(i=>`<path d="M${120+i*32} 224 V184 a11 11 0 0 1 22 0 V224 Z" fill="#fff" opacity=".55"/>`).join('')}
  <rect x="104" y="148" width="180" height="8" fill="#fff" opacity=".25"/>
  <!-- قباب صغيرة -->
  <path d="M108 148 a22 22 0 0 1 44 0Z M236 148 a22 22 0 0 1 44 0Z" opacity=".6"/>
  <!-- رائحة الطيب -->
  <path d="M30 120 c10 -12 -6 -20 4 -32 M44 132 c10 -12 -6 -20 4 -32 M352 128 c10 -12 -6 -20 4 -32" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".35" fill="none"/>
</g>`,

/* كفالة معتمر / العمرة — الكعبة المشرّفة وأروقة الحرم */
umrah: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <!-- مآذن الحرم في الخلف -->
  ${[26,62,330,366].map(x=>`<rect x="${x}" y="58" width="12" height="166" opacity=".3"/><path d="M${x} 58 L${x+6} 30 L${x+12} 58 Z" opacity=".3"/><rect x="${x-3}" y="96" width="18" height="5" opacity=".3"/><rect x="${x-3}" y="146" width="18" height="5" opacity=".3"/>`).join('')}
  <!-- الأروقة -->
  <rect x="0" y="176" width="400" height="48" opacity=".22"/>
  ${Array.from({length:12},(_,i)=>`<path d="M${6+i*33} 224 V196 a12 12 0 0 1 24 0 V224 Z" fill="#fff" opacity=".35"/>`).join('')}
  <!-- الكعبة -->
  <path d="M138 112 L250 112 L268 128 L268 226 L138 226 Z" fill="#1d1d1f"/>
  <path d="M250 112 L268 128 L268 226 L250 226 Z" fill="#000" opacity=".6"/>
  <rect x="138" y="134" width="112" height="13" fill="#d8b25a"/>
  <path d="M250 134 L268 148 L268 160 L250 147 Z" fill="#b8913f"/>
  <rect x="210" y="170" width="26" height="40" rx="2" fill="#d8b25a" opacity=".9"/>
  <!-- المطاف -->
  <ellipse cx="200" cy="232" rx="170" ry="10" opacity=".22"/>
</g>`,

/* كفالة الدعاة — مصحف مفتوح على رحل ومنبر */
duat: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <!-- محراب خلفي -->
  <path d="M110 224 V110 C110 58 290 58 290 110 V224 Z" opacity=".18"/>
  <path d="M132 224 V118 C132 76 268 76 268 118 V224 Z" opacity=".14"/>
  <!-- الرحل -->
  <path d="M150 224 L200 160 L250 224 Z M168 224 L200 182 L232 224 Z" opacity=".8"/>
  <path d="M150 224 L250 160 M250 224 L150 160" stroke="currentColor" stroke-width="7" opacity=".85"/>
  <!-- المصحف -->
  <path d="M200 160 C176 146 140 146 116 154 L120 112 C144 104 178 106 200 120 Z" opacity=".95"/>
  <path d="M200 160 C224 146 260 146 284 154 L280 112 C256 104 222 106 200 120 Z" opacity=".75"/>
  <path d="M132 124 C150 120 172 122 188 130 M134 136 C152 132 172 134 188 142 M268 124 C250 120 228 122 212 130 M266 136 C248 132 228 134 212 142" stroke="#fff" stroke-width="2.5" opacity=".6" fill="none" stroke-linecap="round"/>
  <!-- نور -->
  <path d="M200 96 V72 M176 100 L164 80 M224 100 L236 80" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".4"/>
</g>`,

/* إفطار صائم — فانوس وهلال وتمر وماء */
iftar: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <!-- هلال ونجوم -->
  <path d="M300 34 a34 34 0 1 0 28 54 a27 27 0 1 1 -28 -54z" opacity=".55"/>
  <path d="M250 50 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z M352 112 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" opacity=".5"/>
  <!-- الفانوس المعلّق -->
  <path d="M110 0 V40" stroke="currentColor" stroke-width="2" opacity=".5"/>
  <path d="M96 40 h28 l6 14 h-40z" opacity=".8"/>
  <path d="M90 54 h40 l10 26 v52 l-10 22 h-40 l-10 -22 v-52z" opacity=".85"/>
  <path d="M98 66 h24 l6 16 v44 l-6 14 h-24 l-6 -14 v-44z" fill="#ffd77a" opacity=".85"/>
  <path d="M110 66 V140 M92 104 H128" stroke="currentColor" stroke-width="3" opacity=".6"/>
  <path d="M96 154 h28 l-6 12 h-16z" opacity=".8"/>
  <!-- طبق التمر وكأس الماء -->
  <ellipse cx="240" cy="214" rx="78" ry="12" opacity=".7"/>
  <path d="M168 204 C170 222 310 222 312 204 Z" opacity=".85"/>
  ${[[200,196],[222,192],[244,194],[266,197],[212,186],[236,183],[258,187]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#6b3a1f" opacity=".85"/>`).join('')}
  <path d="M332 150 h30 l-4 70 h-22 z" opacity=".35"/><path d="M334 170 h26 l-3 48 h-20 z" opacity=".35"/>
</g>`,

/* السراج المنير — سراج (مصباح زيت) يشع نوراً */
siraj: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <!-- هالة النور -->
  <circle cx="200" cy="92" r="70" opacity=".12"/><circle cx="200" cy="92" r="44" opacity=".14"/>
  ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x1=200+Math.cos(a)*82,y1=92+Math.sin(a)*82,x2=200+Math.cos(a)*108,y2=92+Math.sin(a)*108;return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".3"/>`}).join('')}
  <!-- اللهب -->
  <path d="M200 60 C214 80 216 98 200 112 C184 98 186 80 200 60Z" fill="#ffc94d"/>
  <path d="M200 80 C207 90 207 100 200 106 C193 100 193 90 200 80Z" fill="#fff3c4"/>
  <!-- السراج -->
  <path d="M120 150 C140 118 260 118 290 136 C300 142 312 140 318 132 C322 150 300 164 270 166 L140 166 C126 166 116 160 120 150Z" opacity=".9"/>
  <path d="M200 112 L210 128 L190 128 Z" opacity=".9"/>
  <path d="M130 150 C150 140 250 140 280 148" stroke="#fff" stroke-width="3" opacity=".45" fill="none"/>
  <path d="M110 150 C92 150 86 130 100 124 C110 120 118 132 124 140" stroke="currentColor" stroke-width="7" fill="none" opacity=".9"/>
  <path d="M170 166 L160 200 H240 L230 166Z" opacity=".75"/>
  <rect x="140" y="200" width="120" height="14" rx="4" opacity=".85"/>
</g>`,

/* الأخبار — صحيفة وشعار */
news: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".15"/>
  <rect x="110" y="60" width="190" height="160" rx="10" opacity=".85" transform="rotate(-6 205 140)"/>
  <rect x="96" y="70" width="190" height="160" rx="10" opacity=".95"/>
  <rect x="116" y="90" width="150" height="16" rx="4" fill="#fff" opacity=".8"/>
  <rect x="116" y="118" width="70" height="56" rx="6" fill="#fff" opacity=".45"/>
  ${[0,1,2,3].map(i=>`<rect x="196" y="${120+i*14}" width="70" height="6" rx="3" fill="#fff" opacity=".6"/>`).join('')}
  ${[0,1,2].map(i=>`<rect x="116" y="${186+i*12}" width="${150-i*30}" height="6" rx="3" fill="#fff" opacity=".6"/>`).join('')}
</g>`,

/* المشاركات — نخلة وسيفان (هوية وطنية) */
post: `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <path d="M196 224 C194 180 198 140 204 108 L210 108 C206 140 204 180 208 224Z" opacity=".85"/>
  ${[[-70,-10],[-55,-38],[-25,-55],[25,-55],[55,-38],[70,-10],[-40,20],[40,20]].map(([dx,dy])=>`<path d="M207 104 Q${207+dx*.5} ${104+dy-18} ${207+dx} ${104+dy}" stroke="currentColor" stroke-width="10" stroke-linecap="round" fill="none" opacity=".75"/>`).join('')}
  <path d="M120 230 Q205 170 290 120" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/>
  <path d="M290 230 Q205 170 120 120" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/>
</g>`
};

/* انتخابات — صندوق اقتراع وورقة */
SCENES.election = `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <path d="M184 40 h70 v70 l-10 8 h-60z" opacity=".35" transform="rotate(-8 219 80)"/>
  <path d="M196 62 l10 10 22 -24" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6" transform="rotate(-8 219 80)"/>
  <rect x="120" y="120" width="200" height="104" rx="10" opacity=".85"/>
  <rect x="120" y="120" width="200" height="22" rx="10" opacity=".6"/>
  <rect x="180" y="126" width="80" height="8" rx="4" fill="#fff" opacity=".8"/>
  <rect x="150" y="168" width="140" height="10" rx="5" fill="#fff" opacity=".4"/>
</g>`;

/* شكر وعرفان — وسام بشريطين */
SCENES.thanks = `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <path d="M170 140 L150 226 L178 210 L192 236 L206 150Z M230 140 L250 226 L222 210 L208 236 L194 150Z" opacity=".55"/>
  <circle cx="200" cy="110" r="62" opacity=".85"/>
  <circle cx="200" cy="110" r="46" fill="#fff" opacity=".3"/>
  <path d="M200 80 l9 19 21 3 -15 15 4 21 -19 -10 -19 10 4 -21 -15 -15 21 -3z" fill="#fff" opacity=".85"/>
</g>`;

/* يوم التأسيس — بيت نجدي طيني ونخلة */
SCENES.founding = `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".2"/>
  <path d="M110 224 V96 h180 V224Z" opacity=".75"/>
  ${Array.from({length:9},(_,i)=>`<path d="M${110+i*20} 96 l10 -14 10 14z" opacity=".75"/>`).join('')}
  ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${120+i*21} 110 l5 8 5 -8z" fill="#fff" opacity=".45"/>`).join('')}
  <rect x="140" y="132" width="20" height="26" fill="#fff" opacity=".45"/><rect x="240" y="132" width="20" height="26" fill="#fff" opacity=".45"/>
  <path d="M184 224 V170 a16 16 0 0 1 32 0 V224Z" fill="#fff" opacity=".55"/>
  <path d="M328 224 C326 190 330 160 334 136 L338 136 C336 160 336 190 340 224Z" opacity=".7"/>
  ${[[-40,-6],[-30,-28],[-8,-38],[18,-34],[36,-14],[40,10],[-36,16]].map(([dx,dy])=>`<path d="M336 132 Q${336+dx*.5} ${132+dy-14} ${336+dx} ${132+dy}" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none" opacity=".6"/>`).join('')}
</g>`;

/* التعزية — غصن زيتون هادئ */
SCENES.condolence = `
<g fill="currentColor" opacity=".55">
  <path d="M90 200 C150 170 250 150 320 80" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${[[130,180,-30],[160,168,20],[190,158,-35],[220,146,25],[250,130,-40],[278,112,20],[300,94,-45]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="6" transform="rotate(${r} ${x} ${y})"/>`).join('')}
</g>`;

/* التبرع العام — كفّان تحملان قلباً */
SCENES.general = `
<g fill="currentColor">
  <rect x="0" y="222" width="400" height="28" opacity=".18"/>
  <path d="M200 150 C160 120 140 96 154 74 C166 56 190 60 200 78 C210 60 234 56 246 74 C260 96 240 120 200 150Z" opacity=".9"/>
  <path d="M168 84 C174 74 184 74 190 82" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>
  <path d="M96 224 C96 190 112 170 140 160 L196 160 C206 160 210 172 200 178 L160 182 L222 184 C236 184 236 200 222 200 L150 204" opacity=".55"/>
  <path d="M304 224 C304 190 288 170 260 160 L204 160 C194 160 190 172 200 178 L240 182" opacity=".4"/>
</g>`;
SCENES['umrah-ehsan'] = SCENES.umrah;
SCENES.project = SCENES.waqf;
const scene = key => `<svg class="scene" viewBox="0 0 400 250" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${SCENES[key] || SCENES.news}</svg>`;
