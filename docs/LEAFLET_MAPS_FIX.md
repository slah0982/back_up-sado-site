# إصلاح مشكلة الخرائط في قسم "نطاق الخدمة" و "الوكلاء"

## 🔴 المشكلة

الخرائط في قسم **"من نحن"** → **"نطاق الخدمة"** و **"الوكلاء"** لا تظهر على الاستضافة (IIS/Windows Server)

---

## 🔍 الأسباب

### 1️⃣ تحميل Leaflet مرتين مع Integrity Hashes
```html
<!-- في location.ejs - السطر 1 -->
<link rel="stylesheet" href="./JS/leaflet/leaflet.css" 
      integrity="sha512-..." />

<!-- في location.ejs - السطر 84 -->
<script src="./JS/leaflet/leaflet.js" 
        integrity="sha512-..." />
```

**المشكلة:**
- الـ `integrity` hash يفشل للملفات المحلية
- Leaflet يُحمّل بالفعل في `index.ejs`
- التحميل المكرر يسبب تعارضات

---

### 2️⃣ استخدام Google Maps Tiles بـ HTTP
```javascript
// ❌ HTTP - محظور في HTTPS
L.tileLayer('http://{s}.google.com/vt?lyrs=m&x={x}&y={y}&z={z}')
```

**المشكلة:**
- الموقع يعمل على **HTTPS**
- المتصفحات تحظر **Mixed Content** (HTTPS → HTTP)
- الخرائط لا تظهر بسبب حظر التحميل

---

### 3️⃣ عدم التحقق من تحميل Leaflet
```javascript
// لا يوجد تحقق
const zoneMap = L.map("zone-map", config);
```

**المشكلة:**
- إذا فشل تحميل Leaflet، تحصل على خطأ JavaScript
- الكود يتوقف ولا تظهر أي رسائل واضحة

---

## ✅ الحلول المطبقة

### 1️⃣ حذف تحميل Leaflet المكرر

**قبل:**
```html
<link rel="stylesheet" href="./JS/leaflet/leaflet.css" integrity="..." />
<script src="./JS/leaflet/leaflet.js" integrity="..." />
```

**بعد:**
```html
<!-- تم الحذف - Leaflet يُحمّل في index.ejs -->
```

**النتيجة:**
- ✅ تحميل واحد فقط من `index.ejs`
- ✅ لا تعارضات
- ✅ أداء أفضل

---

### 2️⃣ استخدام OpenStreetMap بدلاً من Google Maps

**قبل (HTTP - محظور):**
```javascript
const googleStreets = L.tileLayer('http://{s}.google.com/vt?lyrs=m&x={x}&y={y}&z={z}',{
    maxZoom: 20,
    subdomains:['mt0','mt1','mt2','mt3']
});
googleStreets.addTo(zoneMap)
```

**بعد (HTTPS - يعمل):**
```javascript
const zoneStreets = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
});
zoneStreets.addTo(zoneMap)
```

**المزايا:**
- ✅ **HTTPS** - لا مشاكل Mixed Content
- ✅ **مجاني** - لا API key
- ✅ **سريع** - خوادم متعددة حول العالم
- ✅ **موثوق** - open source

---

### 3️⃣ إضافة التحقق من تحميل Leaflet

**الكود الجديد:**
```javascript
// في بداية السكريبت
if (typeof L === 'undefined') {
    console.error('❌ Leaflet is not loaded! Check index.ejs');
}

// قبل إنشاء الخريطة
const zoneMapElement = document.getElementById("zone-map");
if (!zoneMapElement) {
    console.error('❌ zone-map element not found!');
}
```

**الفائدة:**
- ✅ رسائل واضحة في Console
- ✅ سهولة التشخيص
- ✅ منع أخطاء JavaScript

---

## 🧪 الاختبار

### 1. افتح Developer Tools (F12)

### 2. انتقل إلى Console

### 3. ابحث عن رسائل:
```
✅ لا أخطاء = الخرائط تعمل
❌ Mixed Content = مشكلة HTTP/HTTPS
❌ Leaflet is not loaded = مشكلة تحميل
❌ element not found = مشكلة HTML
```

### 4. انتقل إلى Network Tab
- تأكد من تحميل `leaflet.js` و `leaflet.css` بنجاح (200 OK)
- تأكد من تحميل tiles من OpenStreetMap (200 OK)

### 5. جرب التبديل بين التبويبات
- **الموقع** ← يجب أن يظهر Google Maps Embed (iframe)
- **نطاق الخدمة** ← يجب أن تظهر خريطة مع دوائر ملونة
- **الوكلاء** ← يجب أن تظهر خريطة مع أيقونات المحلات

---

## 📋 الملفات المحدثة

### `views/home-parties/location.ejs`
```diff
- <link rel="stylesheet" href="./JS/leaflet/leaflet.css" integrity="..." />
- <script src="./JS/leaflet/leaflet.js" integrity="..." />

+ <!-- تم الحذف - Leaflet يُحمّل في index.ejs -->

- L.tileLayer('http://{s}.google.com/vt?...')
+ L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')

+ if (typeof L === 'undefined') {
+     console.error('❌ Leaflet is not loaded!');
+ }
```

---

## 🎯 النتيجة النهائية

| المقياس | قبل | بعد |
|---------|-----|-----|
| **نطاق الخدمة** | ❌ لا تظهر | ✅ تظهر |
| **الوكلاء** | ❌ لا تظهر | ✅ تظهر |
| **Mixed Content** | ❌ محظور | ✅ HTTPS |
| **أداء التحميل** | بطيء | ⚡ سريع |
| **رسائل الخطأ** | غامضة | ✅ واضحة |

---

## 🔧 إذا استمرت المشكلة

### 1. تحقق من تحميل Leaflet في index.ejs
```html
<!-- في views/index.ejs -->
<link rel="stylesheet" href="JS/leaflet/leaflet.css" />
<script src="JS/leaflet/leaflet.js"></script>
```

### 2. تحقق من Console للأخطاء
```bash
F12 → Console → ابحث عن رسائل حمراء
```

### 3. تحقق من Network
```bash
F12 → Network → تأكد من تحميل:
- leaflet.js (200 OK)
- leaflet.css (200 OK)
- OpenStreetMap tiles (200 OK)
```

### 4. تحقق من المسارات
```javascript
// تأكد أن المسارات نسبية صحيحة
href="JS/leaflet/leaflet.css"  // ✅ صح
href="/JS/leaflet/leaflet.css" // ✅ صح
href="./JS/leaflet/leaflet.css" // ⚠️ قد يسبب مشاكل
```

---

## 📚 مصادر إضافية

- [Leaflet Documentation](https://leafletjs.com/)
- [OpenStreetMap Tile Servers](https://wiki.openstreetmap.org/wiki/Tile_servers)
- [Mixed Content on MDN](https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content)

---

**التحديث:** ديسمبر 2026  
**الإصدار:** v2.2.1 (hotfix)
