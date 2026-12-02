/* Simple AR/EN translator for this map. English is the default; Arabic is kept.
   It translates the visible text on the page and in popups, and adds an EN / عربي button. */
(function () {
  var AR = /[\u0600-\u06FF]/;
  var EXACT = {
    'خدمات الرياض - داتا حقيقية': 'Riyadh Services - Real Data',
    'خدمات الرياض': 'Riyadh Services',
    'الرياض': 'Riyadh',
    'خريطة أسعار احياء الرياض': 'Riyadh District Price Map',
    'جاري تحميل الداتا الحقيقية': 'Loading real data',
    'جاري تحميل الخدمات': 'Loading services',
    'جاري': 'Loading',
    'نوع الخدمة': 'Service type',
    'الكل': 'All',
    'مستشفيات': 'Hospitals', 'مدارس': 'Schools', 'صيدليات': 'Pharmacies', 'مساجد': 'Mosques',
    'مستشفى': 'Hospital', 'مدرسة': 'School', 'صيدلية': 'Pharmacy', 'مسجد': 'Mosque',
    'بحث بالاسم': 'Search by name',
    'مسافة Buffer بالمتر': 'Buffer distance (m)',
    'عمل Buffer لآخر شكل': 'Buffer last shape',
    'حط لوكيشن على الخريطة': 'Place a location on the map',
    'مكاني الحالي': 'My location',
    'اقرب 3 خدمات': 'Nearest 3 services',
    'أقصر طريق': 'Shortest route',
    'عرض التغطية': 'Show coverage',
    'تصدير الرسم': 'Export drawing',
    'مسح الكل': 'Clear all',
    'خريطة عادية': 'Standard map',
    'قمر صناعي': 'Satellite',
    'توجه زي جوجل ماب': 'Directions in Google Maps',
    'أقرب 3': 'Nearest 3',
    'أقرب': 'Nearest',
    'مفيش نتايج': 'No results',
    'مكانك هنا': 'Your location',
    'أنت هنا': 'You are here',
    'بدون اسم': 'Unnamed',
    'حي': 'District',
    'سعر': 'Price',
    'سعر المتر': 'Price per m²',
    'عرض الكل': 'Show all',
    'موقعي': 'My location',
    'رخيص': 'Cheap', 'متوسط': 'Medium', 'مرتفع': 'High', 'غالي': 'Very high',
    'نقطة': 'Point', 'خط': 'Line', 'مساحة': 'Area',
    /* Earth Pro 3D */
    'الطبقات': 'Layers', 'الطبقة': 'Layer',
    'لف': 'Rotate', 'مسطح': 'Flat', 'مباني': 'Buildings', 'كتابة': 'Text',
    'قمر Google': 'Google satellite', 'قمر Mapbox': 'Mapbox satellite',
    'شوارع': 'Streets', 'سوداء': 'Dark', 'فاتحة': 'Light',
    'مكانك الحالي': 'Your current location', 'نسخ الإحداثيات': 'Copy coordinates',
    'اكتب على الخريطة': 'Write on the map',
    'اكتب هنا... مثلا: أرض الحاج أحمد': 'Type here... e.g. Plot A',
    'اكتب هنا... مثال: أرض الحاج أحمد': 'Type here... e.g. Plot A',
    'حجم الخط': 'Font size', 'صغير': 'Small', 'وسط': 'Medium', 'كبير': 'Large', 'اللون': 'Color',
    'حفظ': 'Save', 'إلغاء': 'Cancel', 'تعديل الكتابة': 'Edit text', 'تعديل': 'Update',
    'مسح': 'Delete', 'إغلاق': 'Close', 'تصدير': 'Export', 'تحميل': 'Download', 'مكاني': 'My location',
    'ابحث عن أي مكان...': 'Search for any place...',
    'ابحث عن أي مكان': 'Search for any place',
    'اكتب مثلا: الحبيب / الدواء': 'e.g. Pharmacy or hospital name',
    'ابحث عن حي': 'Search for a district',
    'ارسم شكل الأول': 'Draw a shape first',
    'ارسم نقطة أو خط أو مساحة الأول': 'Draw a point, line or area first',
    'حط لوكيشن الأول': 'Place a location first',
    'دوس أقرب 3 الأول': 'Press "Nearest 3" first',
    'دوس على الخريطة عشان تحط لوكيشن': 'Click the map to place a location',
    'اتقفل وضع اللوكيشن': 'Location mode off',
    'مش قادرين نجيب موقعك، فعل الـ GPS': 'Could not get your location, enable GPS',
    'مفيش رسم عشان نصدره، ارسم الأول': 'Nothing to export, draw first',
    'تم التصدير جغرافي + UTM': 'Exported (geographic + UTM)',
    'المتصفح لا يدعم تحديد الموقع': 'Your browser does not support geolocation',
    'اكتب حاجة الأول': 'Type something first',
    'تمسح الكتابة دي؟': 'Delete this text?',
    'تمسح كل الرسم والكتابة؟': 'Clear all drawings and text?',
    'اسمح للمتصفح يفتح نوافذ منبثقة Popup': 'Allow popups for this site',
    'اسمح للمتصفح يوصل لمكانك': 'Please allow location access'
  };
  var PH = [
    [/قمر (Google|Mapbox)/g, '$1 satellite'],
    [/تم تحميل (\d+) خدمة حقيقية من الرياض/g, 'Loaded $1 real services in Riyadh'],
    [/(?<![\u0600-\u06FF])عدد الخدمات المعروضة:/g, 'Services shown:'],
    [/(?<![\u0600-\u06FF])طول الخط:/g, 'Line length:'],
    [/(?<![\u0600-\u06FF])المساحة:/g, 'Area:'],
    [/(?<![\u0600-\u06FF])المسافة:/g, 'Distance:'],
    [/(?<![\u0600-\u06FF])الوقت:/g, 'Time:'],
    [/(?<![\u0600-\u06FF])سعر المتر:/g, 'Price per m²:'],
    [/(?<![\u0600-\u06FF])لم نستطع تحديد موقعك:/g, 'Could not get your location:'],
    [/(?<![\u0600-\u06FF])كم²/g, 'km²'],
    [/(?<![\u0600-\u06FF])كم(?![\u0600-\u06FF])/g, 'km'],
    [/(?<![\u0600-\u06FF])دقيقة(?![\u0600-\u06FF])/g, 'min'],
    [/(?<![\u0600-\u06FF])ريال(?![\u0600-\u06FF])/g, 'SAR'],
    [/(?<![\u0600-\u06FF])ر\.س/g, 'SAR'],
    [/(?<![\u0600-\u06FF])متر(?![\u0600-\u06FF])/g, 'm']
  ];
  function tr(s) {
    if (!AR.test(s)) return s;
    var m = s.match(/^([^\u0600-\u06FF]*)([\s\S]*?)([^\u0600-\u06FF]*)$/);
    if (m) {
      var core = m[2].trim();
      if (Object.prototype.hasOwnProperty.call(EXACT, core)) {
        return m[1].replace(/-{2,}/g, '') + EXACT[core] + m[3].replace(/-{2,}/g, '');
      }
    }
    for (var i = 0; i < PH.length; i++) s = s.replace(PH[i][0], PH[i][1]);
    return s;
  }
  var lang = 'en';
  try { lang = localStorage.getItem('mapLang') || 'en'; } catch (e) {}
  var NOBTN = /Earth-pro/i.test(location.pathname);
  if (NOBTN) lang = 'en';
  var tracked = [], nodeState = new WeakMap(), attrState = new WeakMap();
  var ATTRS = ['placeholder', 'title', 'aria-label'];
  function doNode(n) {
    var st = nodeState.get(n);
    if (st && n.data === st.t) return;
    var t = tr(n.data);
    if (t !== n.data) { nodeState.set(n, { o: n.data, t: t }); tracked.push(n); n.data = t; }
  }
  function doEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute && el.getAttribute(a);
      if (!v) continue;
      var map = attrState.get(el) || {};
      if (map[a] && map[a].t === v) continue;
      var t = tr(v);
      if (t !== v) { map[a] = { o: v, t: t }; attrState.set(el, map); el.setAttribute(a, t); }
    }
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) { doNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (/^(SCRIPT|STYLE)$/.test(root.tagName)) return; doEl(root); }
    var w = document.createTreeWalker(root, 5, null), n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (!/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) doNode(n); }
      else doEl(n);
    }
  }
  function restore() {
    for (var i = 0; i < tracked.length; i++) {
      var n = tracked[i], st = nodeState.get(n);
      if (st && n.data === st.t) n.data = st.o;
    }
    tracked = [];
    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function (el) {
      var map = attrState.get(el); if (!map) return;
      for (var a in map) if (el.getAttribute(a) === map[a].t) el.setAttribute(a, map[a].o);
      attrState.delete(el);
    });
  }
  var obs = new MutationObserver(function (recs) {
    if (lang !== 'en') return;
    recs.forEach(function (r) {
      if (r.type === 'characterData') doNode(r.target);
      else if (r.type === 'attributes') doEl(r.target);
      else r.addedNodes.forEach(scan);
    });
  });
  obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  var btn;
  function label() { if (btn) btn.textContent = lang === 'en' ? 'عربي' : 'EN'; }
  function setLang(l) {
    lang = l;
    if (!NOBTN) { try { localStorage.setItem('mapLang', l); } catch (e) {} }
    if (!NOBTN) document.documentElement.dir = l === 'en' ? 'ltr' : 'rtl';
    if (l === 'en') scan(document); else restore();
    label();
  }
  window.__i18nSet = function (l) { if (l !== lang) setLang(l); };
  var _alert = window.alert, _confirm = window.confirm;
  window.alert = function (m) { return _alert.call(window, lang === 'en' ? tr(String(m)) : m); };
  window.confirm = function (m) { return _confirm.call(window, lang === 'en' ? tr(String(m)) : m); };
  function init() {
    if (!NOBTN) {
      btn = document.createElement('button');
      btn.id = 'langToggle'; btn.type = 'button'; btn.title = 'Language';
      btn.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:99999;padding:8px 16px;border:0;border-radius:20px;background:#0b2233;color:#fff;font:600 14px sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.35)';
      btn.addEventListener('click', function () { setLang(lang === 'en' ? 'ar' : 'en'); });
      document.body.appendChild(btn); label();
    }
    if (!NOBTN && lang === 'en') document.documentElement.dir = 'ltr';
    if (lang === 'en') scan(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
