/* =========================================================
   محتوى الموقع — منقول من الموقع القديم dawadurma.org.sa
   الصور والملفات حالياً على Dropbox (نفس الموقع القديم)،
   ويُفضّل لاحقاً نقلها لمجلد /assets/uploads في الاستضافة.
   البادئات: W: L: S: WS: تُختصر بها روابط Dropbox
   ========================================================= */
const PFX = {
  'W:':  'https://www.dropbox.com/scl/fi/',
  'L:':  'https://dl.dropboxusercontent.com/scl/fi/',
  'S:':  'https://dl.dropboxusercontent.com/s/',
  'WS:': 'https://www.dropbox.com/s/'
};
function U(s){ if(!s) return ''; for(const k of ['WS:','W:','L:','S:']) if(s.startsWith(k)) return PFX[k]+s.slice(k.length); return s; }

const SITE = {
  name: 'جمعية الدعوة والإرشاد وتوعية الجاليات بضرماء',
  short: 'جمعية الدعوة بضرماء',
  logo: 'assets/img/logo-full-web.png',
  logoWhite: 'assets/img/logo-full-white-web.png',
  mark: 'assets/img/logo-mark.png',
  markWhite: 'assets/img/logo-mark-white.png',
  phone: '966533431133',
  phoneFmt: '+966 53 343 1133',
  email: 'dawahdurmaa@gmail.com',
  address: 'H4WM+93W، البديع الغربي، ضرما 19824، المملكة العربية السعودية',
  map: 'https://www.google.com/maps/search/?api=1&query=H4WM%2B93W+Durma',
  twitter: 'https://twitter.com/dawah_durmaa',
  youtube: 'https://www.youtube.com/channel/UCHasPE159dwTa1gtcoM_4Pg',
  license: '3543',
  licenseDate: '1442/3/8هـ',
  cr: '1110100864',
  founded: '1413/7/25هـ',
  governance: '96.2%'
};

/* ---------- الدفع (ميسر) ----------
   ضع هنا المفتاح المنشور (Publishable) من لوحة ميسر: Settings ← API Keys
   للتجربة يبدأ بـ pk_test_ ، وللتشغيل الفعلي pk_live_
   ⚠️ لا تضع المفتاح السري sk_ هنا أبداً — مكانه الخادم فقط */
const PAYMENT = {
  moyasarKey: ''   // مثال: 'pk_test_xxxxxxxxxxxxxxxx'
};

const STATS = [
  { n: 318,   plus: true,  label: 'مسلم جديد' },
  { n: 43857, plus: false, label: 'مستفيد من البرامج العلمية والدعوية' },
  { n: 13662, plus: false, label: 'مستفيد من برامج الجاليات' },
  { n: 476,   plus: true,  label: 'مصحف وكتاب موزّع' }
];

/* ---------- عن الجمعية ---------- */
const ABOUT = {
  intro: 'لقد تأسست جمعية الدعوة والإرشاد وتوعية الجاليات بمحافظة ضرماء بموافقة من سماحة الرئيس العام لرئاسة البحوث العلمية والإفتاء والدعوة والإرشاد الإمام العلامة الشيخ / عبدالعزيز بن عبدالله بن باز - رحمه الله - في تاريخ 1413/7/25هـ الموافق 1993/1/8م، وهي الآن مسجلة لدى المركز الوطني لتنمية القطاع غير الربحي بترخيص رقم 3543 وتاريخ التسجيل 1442/3/8هـ.',
  vision: 'عمل دعوي متقن بأساليب متجددة',
  mission: 'الدعوة إلى الله تعالى بعلم وعمل',
  goals: [
    'نشر العلم الشرعي، وتبصير المسلمين بأمور دينهم عقيدةً وعبادةً ومعاملةً وأخلاقاً.',
    'دعوة غير المسلمين للدخول في الإسلام وتعريفهم به، وبيان محاسنه لهم.',
    'استخدام التقنية في الدعوة إلى الله تعالى، ونشر العلم الشرعي.',
    'نشر الوسطية، وحماية المجتمع من الغلو والتطرف، والإفراط والتفريط.'
  ],
  ceo: { name: 'سعد بن عبدالعزيز أبو خليل', role: 'المدير التنفيذي للجمعية', img: 'WS:t00pj9dj9u5rp72/opinion_-1_-1_-1_73520.jpg?raw=1' },
  chairman: {
    name: 'محمد بن سعود آل عبدالعزيز', role: 'رئيس مجلس الإدارة', img: 'WS:nho71cx6l327kdh/manager_-1_-1_-1_97964.jpg?raw=1',
    speech: [
      'الحمدلله وحده والصلاة والسلام على من لا نبي بعده ..',
      'انطلاقًا من قوله تعالى: ﴿وَمَنْ أَحْسَنُ قَوْلًا مِّمَّن دَعَا إِلَى اللَّهِ وَعَمِلَ صَالِحًا وَقَالَ إِنَّنِي مِنَ الْمُسْلِمِينَ﴾، وقوله تعالى: ﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ﴾',
      'أخذ إخوانكم في جمعية الدعوة والإرشاد وتوعية الجاليات في محافظة ضرماء على عاتقهم سلوك هذا الطريق وحمل راية الدعوة إلى الله عز وجل من أجل دعوة الناس إلى خالقهم ودلالتهم عليه ولتصحيح الاعتقاد وتصويب العبادة وتهذيب الأخلاق لمن جهل أحكام الشريعة الإسلامية، وما كان لهذه الإنجازات أن تتحقق لولا توفيق الله تعالى أولاً ثم دعم أهل الخير من المحسنين وبذل المتعاونين من أهل الفضل أوقاتهم وبتوجيهاتهم وحرص موظفي الجمعية على أداء عملهم على الوجه المطلوب.',
      'كما يسعدنا استقبال اقتراحاتكم وملحوظاتكم بصدور يملؤها الحب والتقدير، وآخر دعوانا أن الحمد لله رب العالمين.'
    ]
  },
  board: [
    ['محمد بن سعود بن عبدالعزيز آل عبدالعزيز', 'رئيس مجلس الإدارة'],
    ['صالح بن محمد بن عبدالله بن نويجم', 'نائب الرئيس'],
    ['سعود بن إبراهيم بن صقر السياري', 'عضو مجلس'],
    ['عبدالعزيز بن مهيني بن قرناس المهيني', 'عضو مجلس'],
    ['سعود بن إبراهيم العجاجي', 'عضو مجلس']
  ],
  structureImg: 'W:4cg7kf3d42mp7tgu8nci0/Structuring_93_1041_92__1_99825.png?rlkey=ekwwofzbecenvxrbmg0nooqbj&raw=1',
  crImg: 'W:hrjbdc43v99n9471suyek/Commercial_93_247_52__1_40411.png?rlkey=k1w0zprn6lqxxvf4ge0fyaryq&raw=1',
  licenseImg: 'W:ycoynakqxxhwvko7w6a60/License_93_766_52__1_79494.jpg?rlkey=xyr2czcekzb3t6504agn6hmcl&raw=1',
  plans: [
    ['الخطة التشغيلية 2026م', 'L:ebuf7wrs26r7yjdvsxoz4/Plan_93_1041_0__1_54449.pdf?rlkey=g5nljwf8pmeufium6xeiezuvo&raw=1'],
    ['الخطة التشغيلية 2025م', 'L:zy2u8c12vcbbw3d675v64/Plan_93_247_0__1_15558.pdf?rlkey=d41ss5lsk39iknted9culmk2l&raw=1'],
    ['الخطة التشغيلية 2024', 'L:xfp2nxknvi4ezfp75ch0w/Plan_93_247_0__1_45826.pdf?rlkey=vp61ktnq5sztzsqshh9ribht9&raw=1'],
    ['الخطة التشغيلية 2023م', 'L:me4592cs1pa1gnwyno4yr/Plan_93_247_0__1_37743.pdf?rlkey=ema6tnjl64ulnn4qkexar8tfz&raw=1'],
    ['الخطة التشغيلية لقسم الجاليات 2022م', 'L:ln0pgdth1stk5invmiz95/Plan_93_247_0__1_34558.pdf?rlkey=374dqkrd53e3sos15um3a9o7a&raw=1'],
    ['الخطة التشغيلية والميزانية التنفيذية 2022', 'L:6zs7ycey1ilch258trd85/Plan_93_247_0__1_28053.pdf?rlkey=7dhgluripy0nofgxeok1zmmuy&raw=1'],
    ['الخطة التشغيلية والميزانية لقسم الدعوة 2022', 'L:dxn3fx9t0lc421wtzdqz5/Plan_93_247_0__1_23762.pdf?rlkey=32mrqp9jachvdtw2xrgzhwwh0&raw=1']
  ]
};

/* ---------- المشاريع (فرص التبرع) ---------- */
const PROJECTS = [
  { id: 'waqf', cat: 'وقف', line: 'صدقة جارية وأثر دائم', news: 3632, status: 'open', featured: true, theme: 't1',
    title: 'مبنى وقف الجمعية',
    summary: 'ساهم معنا في بناء وقف مقر جمعية الدعوة بضرماء. تم الانتهاء من المرحلة الأولى وبدأ العمل في المرحلة الثانية، وبعطائكم يكتمل البناء.',
    phase: { done: 1, total: 3, label: 'المرحلة الثانية جارية' },
    license: 'ترخيص مبنى وقف الدعوة',
    img: 'W:sd4e368s7amit955tl8n0/News_93_1041_0__1_77793.jpeg?rlkey=owlb28fvpd2whcfuvixzf9rkv&raw=1' },
  { id: 'masjid', cat: 'العناية بالمساجد', line: 'تطييب وتعطير بيوت الله', news: 3157, status: 'open', theme: 't2',
    title: 'طيّب مسجدك… تنل الأجر',
    summary: 'تطييب المساجد وتعطيرها لعمّار بيوت الله.',
    img: 'W:7qlsvjepll39225jkgsdp/News_93_766_0__1_54531.jpeg?rlkey=4u6bqmxtqmy8sdqycbxy4p5d9&raw=1' },
  { id: 'umrah', cat: 'العمرة', line: 'إعانة المتعففين على أداء العمرة', news: 3153, status: 'open', theme: 't3',
    title: 'كفالة معتمر',
    summary: 'ساهم في كفالة معتمر ونل الأجر — إعانة المتعففين على زيارة الحرم وأداء العمرة.',
    license: 'ترخيص جمع تبرعات للعمرة وزيارة المسجد النبوي الشريف',
    img: 'W:uloj0madl1yhnrfkuqr7a/News_93_766_0__1_80667.jpeg?rlkey=t1ol3jfz95bfv1m9u49vq4f3f&raw=1' },
  { id: 'duat', cat: 'الدعوة', line: 'دعم الدعاة وبرامجهم العلمية', news: 2712, status: 'open', theme: 't4',
    title: 'كفالة الدعاة',
    summary: 'دعم الدعاة لمواصلة برامجهم الدعوية والعلمية للمجتمع والجاليات.',
    img: 'W:031est8dbnn90ocdw6ipd/News_93_247_0__1_52953.png?rlkey=lkydgtzmihz8tkozmg6scp2sp&raw=1' },
  { id: 'iftar', cat: 'رمضان', line: 'تفطير الصائمين', status: 'open', theme: 't6',
    title: 'إفطار صائم',
    summary: 'تفطير الصائمين في شهر رمضان المبارك.',
    license: 'ترخيص إفطار صائم' },
  { id: 'general', cat: 'تبرع عام', line: 'يُصرف حيث الحاجة أشد', status: 'open', theme: 't4',
    title: 'التبرع العام للجمعية',
    summary: 'تبرعك يُصرف في برامج الجمعية الدعوية ومشاريعها حيث تكون الحاجة أشد.' },
  { id: 'siraj', cat: 'السنة النبوية', line: '80 محاضرة · 50 مقطع · 100 منشور', news: 2709, status: 'done', theme: 't5',
    title: 'مشروع السراج المنير',
    summary: 'تعظيم السنة النبوية: دروس ومحاضرات وكلمات بجميع اللغات لجميع شرائح المجتمع.',
    facts: [['التكلفة', '50,000 ر.س'], ['الداعم', 'مؤسسة سليمان الراجحي الخيرية'], ['المدة', '3 أشهر']],
    img: 'W:s43fw2xaqiol9zdqyc5w4/News_93_247_0__1_61810.jpeg?rlkey=17yu1mzwpsqhv08nl8rpqgtt8&raw=1' },
  { id: 'umrah-ehsan', cat: 'العمرة', line: '300 مستفيد · منصة إحسان', news: 2713, status: 'done', theme: 't3',
    title: 'التكفل بالعمرة للمتعففين',
    summary: 'إعانة المتعففين على زيارة الحرم المكي الشريف وأداء العمرة — بدعم منصة إحسان.',
    facts: [['الدعم', '48,000 ر.س'], ['المستفيدون', '300'], ['الإنجاز', '100%']],
    img: 'W:eclz7feaffak28dmeb475/News_93_247_0__1_78099.png?rlkey=6r1cwg1ogcao0yk3fndgkq6mk&raw=1' }
];

/* ---------- الأخبار والمشاركات ---------- */
const NEWS = [
  { id: 3631, type: 'news', date: '2026/11/17', title: 'درجة الحوكمة 2025م',
    img: 'W:3ora3bcj3e0qmtdx8m4py/News_93_1041_0__1_62943.jpeg?rlkey=eqzpzwg0o326gsmho8g07egw3&raw=1',
    body: 'بحمد الله إنجاز نفخر به، بفضل الله حصلت جمعية الدعوة بضرماء على 96.2% في تقييم الحوكمة لعام 2025م.\nشكراً لشركاء الإنجاز، ونتقدم بخالص الشكر والتقدير لأعضاء الجمعية العمومية وأعضاء مجلس الإدارة ومنسوبي الجمعية والمتطوعين والداعمين ولكل من أسهم في تحقيق هذا الإنجاز.\nبعطائكم نرتقي .. وبجهودكم يستمر الأثر' },
  { id: 3632, type: 'project', date: '2026/11/17', title: 'مبنى وقف الجمعية',
    img: 'W:sd4e368s7amit955tl8n0/News_93_1041_0__1_77793.jpeg?rlkey=owlb28fvpd2whcfuvixzf9rkv&raw=1',
    body: 'ساهم معنا في بناء وقف مقر جمعية الدعوة بضرماء.\nنبشركم: تم الانتهاء من المرحلة الأولى وبدأ العمل في المرحلة الثانية.\nبعطائكم يكتمل البناء.' },
  { id: 3547, type: 'news', date: '2026/09/23', title: 'اليوم الوطني',
    img: 'W:7pp3czkjg4fkqy4ghkj5m/News_93_1041_3547__1_68628.jpeg?rlkey=nidy5gfae01648bvq3yecc9i3&raw=1',
    body: 'تتشرف جمعية الدعوة والإرشاد وتوعية الجاليات بضرماء برفع أسمى عبارات التهاني والتبريكات إلى مقام خادم الحرمين الشريفين وسمو ولي عهده الأمين وللشعب السعودي الكريم بمناسبة اليوم الوطني السعودي؛ سائلين المولى عز وجل أن يديم على بلادنا الغالية أمنها وعزها ورفعتها وهي تمضي بثبات نحو قمم المجد والريادة.' },
  { id: 3546, type: 'post', date: '2026/09/23', title: 'اليوم الوطني 96',
    img: 'W:8v73x5ohtglws0ac7t3mw/News_93_1041_0__1_26899.jpeg?rlkey=l1ed1m5n53al9emmixwm7ys4o&raw=1',
    body: 'تتشرف جمعية الدعوة والإرشاد وتوعية الجاليات بضرماء برفع أسمى عبارات التهاني والتبريكات إلى مقام خادم الحرمين الشريفين وسمو ولي عهده الأمين وللشعب السعودي الكريم بمناسبة اليوم الوطني السعودي الـ 96؛ سائلين المولى عز وجل أن يديم على بلادنا الغالية أمنها وعزها ورفعتها وهي تمضي بثبات نحو قمم المجد والريادة.' },
  { id: 3548, type: 'news', date: '2026/05/20', title: 'تهنئة',
    img: 'W:farzeh2gnt5s46lw9bi2k/News_93_1041_0__1_70839.jpeg?rlkey=57g8c8r33fcgwpwp7oda6ksli&raw=1',
    body: 'تهنئة بمناسبة صدور قرار المركز الوطني لتنمية القطاع غير الربحي في الموافقة على تشكيل مجلس إدارة الجمعية.' },
  { id: 3161, type: 'news', date: '2026/03/08', title: 'في شهر الخير، شهر القرآن',
    img: 'W:dqyb9xm8h6re87z2adfki/News_93_766_0__1_14272.jpeg?rlkey=wy5r02wn9ktpnmn4g6zbnvyqg&raw=1',
    body: 'يسر جمعية الدعوة بضرماء توزيع المصاحف لعموم المسلمين.' },
  { id: 3160, type: 'news', date: '2026/03/08', title: 'تهنئة بحلول شهر رمضان المبارك',
    img: 'W:zfrpd52kgu86fgokbsdr9/News_93_766_0__1_88743.jpeg?rlkey=jkwgbsnak2v51c67azbgsqgzz&raw=1',
    body: 'جمعية الدعوة والإرشاد بضرماء تهنئكم بحلول شهر رمضان المبارك، أعاده الله علينا وعليكم بالخير والبركات.' },
  { id: 3159, type: 'news', date: '2026/03/08', title: 'مسابقة رمضان الدعوية',
    img: 'W:qolcigf9ege6v23zb8ela/News_93_766_0__1_79517.jpeg?rlkey=jcvb8rdb0woqxfbkpoowosxb2&raw=1', body: '' },
  { id: 3157, type: 'project', date: '2026/03/08', title: 'طيّب مسجدك… تنل الأجر',
    img: 'W:7qlsvjepll39225jkgsdp/News_93_766_0__1_54531.jpeg?rlkey=4u6bqmxtqmy8sdqycbxy4p5d9&raw=1', body: '' },
  { id: 3153, type: 'news', date: '2026/03/08', title: 'ساهم في كفالة معتمر ونل الأجر',
    img: 'W:uloj0madl1yhnrfkuqr7a/News_93_766_0__1_80667.jpeg?rlkey=t1ol3jfz95bfv1m9u49vq4f3f&raw=1', body: '' },
  { id: 3152, type: 'news', date: '2026/03/08', title: 'وقف مبنى الدعوة بضرماء … صدقة جارية وأثر دائم',
    img: 'W:i8187gfiesf2tjhdp376m/News_93_766_0__1_70270.jpeg?rlkey=6q2bew5iyoow69nxty0sb8aax&raw=1', body: '' },
  { id: 3158, type: 'post', date: '2026/03/08', title: 'بأيدٍ أمينة نحفظ تاريخنا ونبني مستقبلنا',
    img: 'W:95pdqva5aoxxl66x7sxgx/News_93_766_0__1_69696.jpeg?rlkey=se69tg47adn2dxfr6ezvpz7yk&raw=1',
    body: 'تراثنا هو الجذور التي نستمد منها هويتنا وقيمنا، وهو الشاهد على حضارةٍ امتدت عبر الزمن. إن المحافظة على التراث ليست مجرد حفظٍ للمباني أو الآثار، بل هي حفاظ على قصة المكان، وعلى ذاكرة الأجداد التي صنعت حاضرنا وألهمت مستقبلنا.\nوتأتي هذه المبادرات لتؤكد أهمية العناية بالموروث الثقافي والتاريخي، وتعزيز الوعي بقيمته لدى المجتمع، فكل جهد يُبذل في حفظ التراث هو استثمار في مستقبل الأجيال القادمة. عندما نحافظ على تاريخنا ونعرّف به، فإننا نبني جسورًا بين الماضي والحاضر، ونمنح أبناءنا فرصة للتعرف على جذورهم والاعتزاز بهويتهم.\nإن العمل المشترك بين المؤسسات والمجتمع يسهم في حماية هذا الإرث الغالي، ويجعل من التراث مصدر إلهامٍ دائمٍ لبناء مستقبلٍ أكثر وعيًا واعتزازًا بتاريخنا.' },
  { id: 3155, type: 'post', date: '2026/03/08', title: 'اللهم احفظ المملكة العربية السعودية قيادةً وشعبًا',
    img: 'W:kggl0r5xn7pvvsxgv9gj4/News_93_766_0__1_19588.jpeg?rlkey=xkss7245dv9bqf4pba30ft954&raw=1',
    body: 'اللهم احفظ المملكة العربية السعودية قيادةً وشعبًا، ومن أرادها بسوء فاجعل كيده في نحره.' },
  { id: 3194, type: 'news', date: '2026/01/01', title: 'انتخابات مجلس الإدارة للدورة الثانية',
    img: 'W:ibzn5viures8hpcc4wtlv/News_93_247_0__1_55339.jpeg?rlkey=ie9vk8u1gdc9wzk5g5gakfxl8&raw=1',
    body: 'أسماء المرشحين لانتخابات مجلس الإدارة للدورة الثانية.' },
  { id: 2961, type: 'post', date: '2025/09/23', title: 'وفاة مفتي المملكة العربية السعودية سماحة الشيخ عبدالعزيز بن عبدالله آل الشيخ رحمه الله',
    img: 'W:5gj4n4252znn0r9he7qkp/News_93_247_0__1_81547.jpeg?rlkey=752ydvxofjn69jar4pzfjlqab&raw=1',
    body: 'إنا لله وإنا إليه راجعون\nيتقدم مجلس إدارة جمعية الدعوة والإرشاد وتوعية الجاليات بضرماء بخالص العزاء وصادق المواساة في وفاة سماحة الشيخ عبدالعزيز بن عبدالله آل الشيخ المفتي العام للمملكة ورئيس هيئة كبار العلماء إلى القيادة الرشيدة وإلى أسرته وذويه وإلى الشعب السعودي والأمة الإسلامية، سائلين الله أن يغفر له ويرحمه ويسكنه فسيح جناته وأن يجعل ما قدمه في خدمة الإسلام والمسلمين في ميزان حسناته.' },
  { id: 2958, type: 'post', date: '2025/09/23', title: 'تهنئة باليوم الوطني الـ 95',
    img: 'W:0iekvph0iomh43o85eshi/News_93_247_0__1_88418.jpeg?rlkey=pvfaqhg9kl5g24vzqp7amxwsj&raw=1',
    body: 'رئيس مجلس إدارة جمعية الدعوة والإرشاد وتوعية الجاليات بضرماء أ.محمد بن سعود آل عبدالعزيز ومنسوبو الجمعية يهنِّئون خادم الحرمين الشريفين الملك سلمان بن عبد العزيز آل سعود وسمو ولي عهده الأمين الأمير محمد بن سلمان بن عبد العزيز – حفظهما الله – بمناسبة اليوم الوطني 95 للمملكة العربيَّة السُّعوديَّة.' },
  { id: 2713, type: 'news', date: '2025/04/29', title: 'دعم مشروع التكفل بالعمرة للمتعففين عن طريق منصة إحسان',
    img: 'W:eclz7feaffak28dmeb475/News_93_247_0__1_78099.png?rlkey=6r1cwg1ogcao0yk3fndgkq6mk&raw=1',
    body: 'مشروع التكفل بالعمرة للمتعففين الذي دعمته منصة إحسان حتى أبريل 2025م.\nوصف الفرصة: يسعى المشروع إلى إعانة المتعففين على زيارة الحرم المكي الشريف وأداء العمرة.\nإجمالي مبلغ الدعم: 48,000 ريال\nالمكان: محافظة ضرماء\nنوع الفرصة: المشاريع — رقم الفرصة: P48684\nنوع المستفيدين: المواطنين والمقيمين\nعدد المستفيدين: 300\nمدة التنفيذ: 3 شهور\nنسبة الإنجاز: 100%' },
  { id: 2556, type: 'news', date: '2025/02/22', title: 'يوم التأسيس',
    img: 'W:o6ze30ugp349266ic8jav/News_93_247_0__1_38676.jpeg?rlkey=4fhz2jy1v9yjzfltfogltu9tx&raw=1',
    body: '"في يوم التأسيس، نرفع رؤوسنا فخرًا بتاريخنا العظيم، ونحمد الله على هذه الأرض المباركة التي تجمعنا تحت راية واحدة."\n"يوم التأسيس هو يوم الوفاء لتاريخ طويل من المجد والشرف، هو يوم نتذكر فيه كيف بدأت رحلتنا نحو بناء دولة عظيمة."' },
  { id: 2712, type: 'news', date: '2024/12/27', title: 'شكر وعرفان لمؤسسة سليمان بن عبدالعزيز الراجحي الخيرية على دعم مشروع كفالة الدعاة',
    img: 'W:031est8dbnn90ocdw6ipd/News_93_247_0__1_52953.png?rlkey=lkydgtzmihz8tkozmg6scp2sp&raw=1',
    body: 'دعم مشروع كفالة الدعاة من مؤسسة سليمان بن عبدالعزيز الراجحي الخيرية.' },
  { id: 2236, type: 'news', date: '2024/09/10', title: 'مشروع السراج المنير (تعظيم السنة النبوية)',
    img: 'W:rdeqqvz3ibnue5s8y4lcv/News_93_247_2236__1_90755.jpeg?rlkey=q019bq3oo512sdt694roaxwtc&raw=1', body: 'مشروع السراج المنير (تعظيم السنة النبوية).' },
  { id: 2709, type: 'project', date: '2024/09/05', title: 'مشروع السراج المنير',
    img: 'W:s43fw2xaqiol9zdqyc5w4/News_93_247_0__1_61810.jpeg?rlkey=17yu1mzwpsqhv08nl8rpqgtt8&raw=1',
    body: 'فكرة المشروع: دروس ومحاضرات وكلمات بجميع اللغات وتعريف السنة وشرحها وحفظها لجميع شرائح المجتمع (الكبار، الصغار، رجال، ونساء، عربي، وجاليات).\nمدة المشروع: 3 أشهر.\nبرامج المشروع:\n• التعريف بالسنة وتعظيمها.\n• نشر برامج لأخلاق النبي ﷺ.\n• برنامج صفات النبي ﷺ الخَلقية والخُلقية.\n• التحذير من البدع مثل بدعة المولد وغيرها.\n• التنسيق لأكثر من 80 كلمة ومحاضرة ودرس لدعاة من الرجال والنساء.\n• نشر 50 مقطع فيديو عن السنة النبوية.\n• نشر 100 منشور عن السنة النبوية.\nبدعم من مؤسسة الشيخ سليمان بن عبدالعزيز الراجحي الخيرية بتكلفة 50,000 ريال.' },
  { id: 2711, type: 'news', date: '2024/09/05', title: 'شكر وعرفان لمؤسسة سليمان بن عبدالعزيز الراجحي الخيرية على دعم مشروع السراج المنير',
    img: 'W:za2n79y5tgmbm1sbozgj0/News_93_247_0__1_80581.png?rlkey=t95clf0ubezhzw416on7kek4w&raw=1',
    body: 'دعم مشروع السراج المنير من مؤسسة سليمان بن عبدالعزيز الراجحي الخيرية.' }
];

/* ---------- مكتبة الصور ---------- */
const GALLERY = [
  'W:vnbf458tvf2aphetvf1zc/Images_93_247_2842__1_84209.jpeg?rlkey=f5xojn8nurzihy7qpj3lci7ue&raw=1',
  'W:ih7p2d1df4e2hyt6f6u80/Images_93_247_2843__1_69042.jpeg?rlkey=ay6a3ne3z9dyt0ob2wbvgazru&raw=1',
  'W:3unh9oavigpu46nqd9hqq/Images_93_247_2844__1_73174.jpeg?rlkey=ksoeaeqbfpe8j9ug17jrkno77&raw=1',
  'W:tjgzm2w28cwzwxrvv1elu/Images_93_247_2845__1_80420.jpeg?rlkey=e42ldtndy5cbpf9k3kmr1zfph&raw=1',
  'W:47ggixbkg4gi531diovw3/Images_93_247_3063__1_24155.jpeg?rlkey=d9ohwdi1frm2a05yyubf7jlkg&raw=1',
  'W:mjeneesggeizfgiykkmt6/Images_93_247_0__1_46199.jpeg?rlkey=e3gvgennejirc21ezbk32hjmi&raw=1',
  'W:s44kyxb368yiidodnods9/Images_93_247_0__1_13971.jpeg?rlkey=qv8wubhcoconfiostg1rv1vyd&raw=1',
  'W:uzv2z3lejzigx8zis3zhj/Images_93_247_0__1_19680.jpeg?rlkey=q6o4t1jt41k2769uiikjpxr6u&raw=1',
  'W:az7pzhcqsvan5qeuxq9rl/Images_93_1041_0__1_23644.jpeg?rlkey=nyoeczzyo3eln4gmktw4mzlku&raw=1',
  'W:7js3p2sms4hvz3jcyapjm/Images_93_1041_0__1_27324.png?rlkey=rnki98t3ewyk4m915z66qd09f&raw=1',
  'W:wcguuke29bsvmjj74vu1u/Images_93_1041_0__1_32582.png?rlkey=1qku2585bn9uammro8b42nnqp&raw=1',
  'W:7lwd88qwabjhpt6jztpol/Images_93_1041_3980__1_36833.jpeg?rlkey=31nxxzvqfcu027mbu5kwip40i&raw=1',
  'W:4kd5n4inhmsrdm1k5swex/Images_93_1041_3981__1_20732.jpeg?rlkey=dkjoweco0e4ynviwkpladr7co&raw=1',
  'W:kef1n2nfvi8h0xrrcifkc/Images_93_1041_0__1_80970.jpeg?rlkey=t2318m5gtq0mkiybyru40cs6q&raw=1',
  'W:gu83b8l62b3ddhb5yqpf3/Images_93_1041_0__1_84961.jpeg?rlkey=bh2tmtc6uefsxie472lpkkbjs&raw=1',
  'W:2bu47pkidclihskz2munc/Images_93_1041_0__1_89689.jpeg?rlkey=pl2nk3nmapjxsomxbdifdrzy9&raw=1'
];

/* ---------- شركاء النجاح (شعارات) ---------- */
const PARTNERS = [
  'S:swcqbhhq6tlatr3/partner_-1_-1_-1_90753.jpg?raw=1',
  'S:4qzg6k4kkx7p5vo/partner_-1_-1_-1_39022.jpg?raw=1',
  'S:fhb62by49nevj1u/partner_-1_-1_-1_15466.jpg?raw=1',
  'S:zh26t7s66wlepj1/partner_-1_-1_-1_34840.jpg?raw=1',
  'S:k2pv3pflyou4an6/partner_-1_-1_-1_67826.jpg?raw=1',
  'S:xzxoa0yi4krcwnm/partner_-1_-1_-1_83656.jpg?raw=1',
  'W:nm4xnn7m50x2hpq3acdzp/SuccessPartners_93_247_0__1_41796.png?rlkey=q1hminxlacpfmzrbmaomyez5a&raw=1',
  'W:2vtr3s1g9o9eu5jfmenv2/SuccessPartners_93_247_0__1_56157.png?rlkey=pw9goagciunsk4hocoe93cqmn&raw=1',
  'W:yzjruwfipzxwt6j7f3k5t/SuccessPartners_93_247_0__1_72838.png?rlkey=y43wxu7pn14djoiulq3lzihiq&raw=1',
  'W:kxz74t6yqmuvvintgef70/SuccessPartners_93_247_3259__1_39858.png?rlkey=31gtfu41ffilmdsx9gxy3xo51&raw=1',
  'W:0l9x2nar5auhx64u5xtix/SuccessPartners_93_247_3260__1_11006.png?rlkey=zpxuvl7li8hkm1epl0nepiug7&raw=1',
  'W:c76wm5f2hd3bzqe2khblx/SuccessPartners_93_766_0__1_81799.png?rlkey=14t7f4yfljj2nffcjw71c3r20&raw=1',
  'W:rt7s6dkdywxp9zb4swfp9/SuccessPartners_93_766_0__1_16055.webp?rlkey=jqmfgk7cb6s0m9addy70ws5n2&raw=1',
  'W:u5u40xuqq30653siwsfdn/SuccessPartners_93_1041_0__1_17223.png?rlkey=965q43zzhpjjhnl9f7wfqzs44&raw=1'
];

/* ---------- التقارير الختامية ---------- */
const REPORTS = [
  ['التقرير السنوي المفصل 2025م', 'L:4bic6pk6s34wxh4m005bx/FinalReports_93_1041_0__1_41507.pdf?rlkey=jx1szq9mqrbc1m4up1ymvq16x&raw=1'],
  ['الخطة التشغيلية 2026', 'L:ogh9qr0kcb9cnvtrt237l/FinalReports_93_1041_0__1_29378.pdf?rlkey=vs62lpllf9z2p2gvfztm6l8f4&raw=1'],
  ['الخطة التشغيلية 2025', 'L:p3jzdsszgvsmzuss1lmrp/FinalReports_93_247_0__1_72907.pdf?rlkey=uoj04892m4174q3k4bk3mbytm&raw=1'],
  ['التقرير السنوي لأنشطة وبرامج الجمعية 2024م', 'L:o62yw8ydqkamy3h1aemg3/FinalReports_93_247_0__1_51056.pdf?rlkey=i9e1zayr791g5cjbo7l592y0b&raw=1'],
  ['القوائم المالية 2024م', 'L:f8gyuyu1aoprxtawrg17k/FinalReports_93_247_0__1_96363.pdf?rlkey=18frgr9b4jr08h3s56x0frw1r&raw=1'],
  ['التقرير الختامي — مشروع كفالة الدعاة', 'L:r7prn6wgsa9o1fzjmu3ex/FinalReports_93_247_0__1_47516.pdf?rlkey=g4t9p1y55g39ecgolvvs7jeeo&raw=1'],
  ['التقرير الختامي — السراج المنير', 'L:e0arbwx019xxbgiwbpbl4/FinalReports_93_247_0__1_25595.pdf?rlkey=adc33rtc6brs7jw14w34ym7l2&raw=1'],
  ['التقرير الختامي — التكفل بالعمرة للمتعففين', 'L:9kgvwgkbh7g4n1eblwk5w/FinalReports_93_247_0__1_18770.pdf?rlkey=l3jn8ipas1ora34513le7wnl1&raw=1']
];

/* ---------- الحوكمة ---------- */
const GOVERNANCE = [
  { id: 'policies', title: 'السياسات المعتمدة', icon: 'shield', files: [
    ['سياسة الإبلاغ عن المخالفات وحماية مقدمي البلاغات', 'S:t7qw9b2saiz92iy/Tran_0_5116__1407_86398.pdf?raw=1'],
    ['سياسة تعارض المصالح المحدثة', 'L:b41sww5avdovrjbi20gio/Governance_93_1041_1417__1_29911.pdf?rlkey=6kol75gkkq0uotqx6aqy8tizg&raw=1'],
    ['سياسة تعارض المصالح', 'S:yjun172sff8a8jb/Tran_0_5118__1407_94557.pdf?raw=1'],
    ['سياسة الاحتفاظ بالوثائق وإتلافها', 'S:ywr2r0uoeqeiol4/Tran_0_5117__1407_89795.pdf?raw=1'],
    ['آلية إدارة المتطوعين', 'S:qy31mqxqszzkv2z/Tran_0_5091__1407_45137.pdf?raw=1'],
    ['سياسة جمع التبرعات', 'S:a6s3unsklqcwqtq/Tran_0_5120__1407_10321.pdf?raw=1'],
    ['سياسة تنظيم العلاقة مع المستفيدين', 'S:ue3ba7jyf7yc8fu/Tran_0_5263__1407_39443.pdf?raw=1'],
    ['سياسات الصرف للبرامج والأنشطة', 'S:7ttotrup5ogzk1m/Tran_0_5805__1407_64354.pdf?raw=1'],
    ['سياسة الاستثمار', 'S:je80sk9cixcr1oo/Tran_0_5041__1407_36763.pdf?raw=1'],
    ['سياسة خصوصية البيانات', 'S:uv5bd5kved4okdz/Tran_0_5121__1407_39472.pdf?raw=1']
  ]},
  { id: 'regulations', title: 'اللوائح', icon: 'book', files: [
    ['اللائحة الأساسية المعتمدة', 'S:s1iyqoxj69sf70u/Tran_0_4935__1408_40023.pdf?raw=1'],
    ['اعتماد مجلس الإدارة للائحة الأساسية', 'S:6oj92e559oywib7/Tran_0_4933__1408_29861.pdf?raw=1'],
    ['لائحة صلاحيات مجلس الإدارة', 'L:rihxgulux11ql17l6ly9k/Governance_93_247_1408__1_87979.pdf?rlkey=0753uowivgke4lcbjk2nshob0&raw=1'],
    ['لائحة صلاحيات مجلس الإدارة والصلاحيات الممنوحة للمجلس', 'S:nxg2916bdx0xx20/Tran_0_5033__1408_64043.pdf?raw=1'],
    ['لائحة الموارد البشرية المحدثة', 'L:ba17iu7gz7ryp66p3obus/Governance_93_1041_1408__1_98409.pdf?rlkey=wym1vwgu4djpgsxq3omwcsfku&raw=1'],
    ['لائحة الموارد البشرية', 'S:vyju96qnxaz3l45/Tran_0_5028__1408_46009.pdf?raw=1'],
    ['لائحة السياسات المالية', 'S:qn7opcr5ts6gfwq/Tran_0_5806__1408_61366.pdf?raw=1'],
    ['لائحة المشتريات', 'S:fjqjwifxe69r65m/Tran_0_5808__1408_10581.pdf?raw=1'],
    ['دليل الإجراء المالي', 'L:8watnegycleci944gnl97/Governance_93_1041_1407__1_29913.pdf?rlkey=kzr8ind6uvverk41s6oo4rw3w&raw=1'],
    ['إجراءات التعامل مع المقبوضات', 'L:u9v4q9uzild8dp92wywog/Governance_93_1041_1408__1_92330.pdf?rlkey=1vq62f7ka3l62wrqep2eehxa6&raw=1']
  ]},
  { id: 'committees', title: 'اللجان', icon: 'users', files: [
    ['اللجان الدائمة', 'L:7hme15b8n6em4yrq3a928/Governance_93_1041_1409__1_41042.pdf?rlkey=dtdcxrky69ig5guvty6ab8r4w&raw=1']
  ]},
  { id: 'assembly', title: 'الجمعية العمومية', icon: 'users', files: [
    ['مرفقات اجتماع الجمعية العمومية العادية 2026 — انتخاب مجلس جديد', 'L:jbzmp9r2au0pbdw841nzm/Governance_93_1041_1411__1_58653.pdf?rlkey=cozh2c32qt764fhsocz5sy7ud&raw=1'],
    ['محضر اجتماع الجمعية العمومية العادية', 'L:htrolreicb46kswylmmqa/Meeting_93_247_0__1_56734.pdf?rlkey=y08bsd8hkn32s0euebgmvstl5&raw=1'],
    ['محضر اجتماع الجمعية العمومية العادية بتاريخ 9-9-2022', 'S:6v55jz8n34xpd0z/Tran_0_4940__1411_10288.pdf?raw=1'],
    ['محضر اجتماع الجمعية العمومية العادية وغير العادية بتاريخ 17-12-2021', 'S:x1ohbj64kvym50r/Tran_0_4941__1411_13275.pdf?raw=1'],
    ['أسماء أعضاء ومحضر اجتماع الجمعية العمومية العادية بتاريخ 16-9-2021', 'S:9ug1pxbgepnjdi5/Tran_0_4938__1411_59840.pdf?raw=1'],
    ['اختصاصات الجمعية العمومية', 'S:ymmpd3zsb0i6dh0/Tran_0_4939__1411_51830.pdf?raw=1'],
    ['بطاقات عضوية أعضاء الجمعية العمومية', 'L:w6brb2jzdswvnksrytzml/Governance_93_247_1411__1_13474.pdf?rlkey=3otpkv8nc5pptqc2wk5ihhp3m&raw=1']
  ]},
  { id: 'board', title: 'مجلس الإدارة', icon: 'user', files: [
    ['قرار تشكيل مجلس الإدارة', 'L:7ja3wtjhgywmo8qkyo1uo/Governance_93_766_1412__1_70605.pdf?rlkey=7sjtzq3g6qm9s7jb0h02ov7rw&raw=1'],
    ['اعتماد مجلس الإدارة', 'L:avo0pgxa9xof4h47r9no1/Governance_93_1041_1412__1_75229.png?rlkey=82ni9225mimamdgp8waddk9cz&raw=1'],
    ['اعتماد مجلس الإدارة (سابق)', 'L:h5whxue8ln24ge3sntzlx/Governance_93_247_1412__1_74809.png?rlkey=d3pf93f3mh5vo9bsvgbg5vw21&raw=1'],
    ['تمديد مجلس الإدارة 15-7-1447هـ', 'L:v06hm5akyyvikkgybazmm/Governance_93_766_1412__1_83843.PDF?rlkey=vyl8mn7ztrdwnzlzt0hz9wjq1&raw=1'],
    ['مجلس الإدارة دورته الأولى 1443', 'S:a9yl6fcx9ebh4qn/Tran_0_4997__1412_79630.pdf?raw=1'],
    ['تمديد مجلس الإدارة 2-8-1442', 'S:fwxbnzx6e83rkax/Tran_0_4944__1412_34745.pdf?raw=1'],
    ['تمديد مجلس الإدارة 12-3-1442', 'S:2ihx19bt2h0flv2/Tran_0_4943__1412_31529.pdf?raw=1'],
    ['تمديد مجلس الإدارة 17-12-1440', 'S:zny9zy3kspmcn86/Tran_0_4942__1412_27344.pdf?raw=1'],
    ['تعريف عضو مجلس الإدارة بعمل الجمعية', 'S:z0upot47taaiwqo/Tran_0_5034__1412_71964.pdf?raw=1'],
    ['خطاب إرسال محضر اجتماع مجلس الإدارة رقم 3 والتقارير المالية الربعية', 'S:q2m75ma7xpfsowz/Tran_0_5040__1412_22343.pdf?raw=1']
  ]},
  { id: 'plans', title: 'الخطط التشغيلية', icon: 'check', files: [
    ['الخطة التشغيلية 2026', 'L:3z3fxnvaukloc43rb7a56/Governance_93_1041_1413__1_81348.pdf?rlkey=1aqkvaqvp6dea8a5j58h3xv8o&raw=1'],
    ['الخطة المقترحة لقسم الدعوة 2023', 'S:wuxhq50cjdo9bpf/Tran_0_4949__1413_12062.pdf?raw=1'],
    ['الخطة التشغيلية لقسم الجاليات 2023م', 'S:9zk449tkhzfmpf3/Tran_0_4950__1413_20492.pdf?raw=1'],
    ['الخطة التشغيلية لقسم الدعوة 2022', 'S:ap8uxqikce44of3/Tran_0_4948__1413_68123.pdf?raw=1'],
    ['خطة تشغيلية (ملف إضافي)', 'S:qt81094l0xo40hy/Tran_0_4951__1413_25814.pdf?raw=1']
  ]},
  { id: 'annual', title: 'التقارير السنوية', icon: 'chart', files: [
    ['التقرير السنوي 2025', 'L:hroatg4s7evktogol7n96/Governance_93_1041_1414__1_72252.pdf?rlkey=kj98cdnmtxqxc0d1rdzkevgbv&raw=1'],
    ['تقرير أعمال الجمعية ونشاطاتها 2025م', 'L:mwmdkznd3o62uln0okub8/Governance_93_766_1414__1_55643.pdf?rlkey=hxg3m9aluu0m7l3z7jziqsb5a&raw=1'],
    ['تقرير أعمال الجمعية ونشاطاتها 2021', 'S:dl4ixkegi9xsgl1/Tran_0_4956__1414_60782.pdf?raw=1'],
    ['تقرير من 1435 إلى 1437', 'S:6vmzdk1777o056e/Tran_0_4955__1414_58347.pdf?raw=1'],
    ['تقرير من 1430 إلى 1434', 'S:r6h3pt12yahbt3d/Tran_0_4954__1414_53565.pdf?raw=1'],
    ['تقرير من 1427 إلى 1429', 'S:7lddhdpfyr4q8co/Tran_0_4952__1414_46388.pdf?raw=1']
  ]},
  { id: 'financial', title: 'القوائم المالية', icon: 'file', files: [
    ['القوائم المالية 2025م', 'L:n3bworg0u3zn6109h74au/Governance_93_247_1415__1_48598.pdf?rlkey=ikzdxhzw2pxdrk6k431exs6xo&raw=1'],
    ['القوائم المالية 2024م', 'L:mj5yvraihz0mb58iqfkhx/Governance_93_766_1415__1_86341.pdf?rlkey=hg47npuccx0xlcrj4dz9kns6b&raw=1'],
    ['الميزانية التقديرية 2023', 'S:gh1lxrk0h75bdxd/Tran_0_4959__1415_85003.pdf?raw=1'],
    ['التقرير المالي الربعي — الربع الثالث 2022م', 'S:meot07yxglb7wc4/Tran_0_5039__1415_13005.pdf?raw=1'],
    ['التقرير المالي الربعي — الربع الثاني 2022م', 'S:fv5yk99aynda8kc/Tran_0_5038__1415_66677.pdf?raw=1'],
    ['التقرير المالي الربعي — الربع الأول 2022م', 'S:2ncs6u941gan6vw/Tran_0_5037__1415_17163.pdf?raw=1'],
    ['القوائم المالية 2021م', 'S:922c11gk4xw7blt/Tran_0_4958__1415_82352.pdf?raw=1'],
    ['القوائم المالية 2020م', 'S:vyr1sfk1s6jun3e/Tran_0_4977__1415_54188.pdf?raw=1']
  ]},
  { id: 'disclosure', title: 'الإفصاح', icon: 'info', files: [
    ['الهيكل التنظيمي للجمعية', 'S:w9dz94qjss0y0od/Tran_0_5123__1417_32338.pdf?raw=1'],
    ['نظام الرقابة الداخلي', 'S:oggdwwy4dgddsdd/Tran_0_5809__1417_17685.pdf?raw=1'],
    ['آلية التأكد من استحقاق المستفيدين للخدمة', 'S:4z5raahun97b2at/Tran_0_5036__1417_86353.pdf?raw=1'],
    ['الدليل الاسترشادي للمستفيد الحقيقي من الجمعيات والمؤسسات الأهلية', 'L:wgiu2oc1gpdo295qk1buc/Governance_93_766_1417__1_46817.pdf?rlkey=v0u7o2is9wcs9litdhlr5uuos&raw=1'],
    ['الدليل الاسترشادي للمستفيد الحقيقي (صورة)', 'L:vef4dsv08ti1hj6re24m7/Governance_93_766_1417__1_55380.png?rlkey=wbb8nzud43tgzm49raa5ir6gg&raw=1'],
    ['تعيين المدير التنفيذي', 'S:j4xpv0ltaim3w9l/Tran_0_4962__1417_16008.pdf?raw=1'],
    ['توقيع العاملين في الجمعية على الميثاق الأخلاقي', 'S:6qyo7e0l7chfgwo/Tran_0_4963__1417_19941.pdf?raw=1'],
    ['العقارات والاستثمارات', 'S:tawkz76whfj9uwo/Tran_0_4964__1417_25034.pdf?raw=1'],
    ['إجراءات التعامل مع المقبوضات', 'S:sqxtg413zhouxsd/Tran_0_5045__1417_61832.pdf?raw=1'],
    ['دليل الإجراء المالي (نسخة سابقة)', 'S:sbqawhtxs9emc01/Tran_0_5044__1417_54152.pdf?raw=1']
  ]},
  { id: 'licenses', title: 'التراخيص', icon: 'badge', files: [
    ['شهادة ترخيص المنظمة غير الربحية', 'L:ovyuunc0n16fhop640kc9/Governance_93_766_3770__1_84845.pdf?rlkey=p6qes5i9fdh4vn2k5f363tuby&raw=1'],
    ['ترخيص مبنى وقف الدعوة', 'L:wapppm9nxfun64z2l75dp/Governance_93_766_3770__1_83088.pdf?rlkey=5whphp9mr7fw6btvvzylhpsa2&raw=1'],
    ['ترخيص جمع تبرعات للعمرة وزيارة المسجد النبوي الشريف', 'L:0cgvoxdcpnh1el9eg3lp5/Governance_93_766_3770__1_81540.pdf?rlkey=uep93wg7qh7d6ksx9miew024c&raw=1'],
    ['ترخيص إفطار صائم', 'L:ydmdt450n9u14cz5fkrng/Governance_93_766_3770__1_19916.pdf?rlkey=zg0nl2a87fpz2n6347wdu7jzf&raw=1']
  ]}
];

/* ---------- أعضاء الجمعية العمومية ---------- */
const MEMBERS = [
  'محمد بن سعود آل عبد العزيز','سلطان بن عبدالعزيز الرشيد','سعد بن عبد العزيز أبو خليل','إبراهيم بن عبدالرحمن العيسى',
  'عبد العزيز بن مهيني المهيني','بدر بن حمدان الحوشان','صالح بن محمد النويجم','محمد بن صالح النويجم',
  'مهند بن صالح النويجم','إبراهيم بن حمدان الحوشان','سعود بن إبراهيم السياري','عبد الرحمن بن سليمان العبيد',
  'سعود بن إبراهيم العجاجي','مساعد بن حمود العصيمي','عبدالله بن سليمان العجاجي','حمدان بن فهد الشهيل',
  'إبراهيم بن سليمان العجاجي','عبد الرحمن بن حسن آل عبد العزيز','زيد بن محمد العيسى','فهيد بن مشخص العتيبي',
  'سعد بن سليمان الشنيفي','معاذ بن محمد آل عبد العزيز'
];

const MEMBERSHIP_TERMS = {
  conditions: ['أن يكون سعودي الجنسية.','أن يكون قد أتم الثامنة عشر من عمره.','أن يكون كامل الأهلية المعتبرة شرعاً.','أن يكون غير محكوم عليه بإدانة في جريمة مخلة بالشرف أو الأمانة ما لم يكن قد رد إليه اعتباره.','أن يكون قد سدد الحد الأدنى للاشتراك السنوي.'],
  loss: ['الوفاة.','الانسحاب من الجمعية بطلب كتابي.','إذا فقد شرطاً من شروط العضوية الواردة في شروط العضوية.','إذا ألحق عن عمد بالجمعية أضراراً جسيمة سواء كانت مادية أو معنوية ويعود تقدير ذلك لمجلس الإدارة.','إذا تأخر عن تسديد الاشتراك لمدة (ستة أشهر) من بداية السنة المالية للجمعية بعد إخطاره بخطاب على عنوانه المدون لديها، ويصدر بفقدان العضوية قرار من مجلس الإدارة.'],
  note: 'لا يجوز للعضو أثناء مدة عضويته أو بعد فقدها استرداد ما تم دفعه للجمعية من اشتراكات أو تبرعات أو هبات سواء كان ذلك نقداً أو عيناً ومهما كانت الأسباب، ويسري ذلك على خلفائه الشرعيين والقانونيين.',
  duties: ['الوفاء بالالتزامات المترتبة على عضويته بالجمعية والقيام بالواجبات المنصوص عليها في النظام واللوائح الداخلية للجمعية.','التقيد بقرارات الجمعية العمومية وبقرارات مجلس الإدارة.','إبلاغ الجمعية كتابةً بما يطرأ من تعديلات على عنوانه المدون لديها.']
};
