# استكشاف مشاكل الاستضافة (Hosting Troubleshooting)

## 🚨 المشكلة: `/send-email-to-support` يعمل محلياً ولكن لا يعمل على الاستضافة

---

## 🔍 الأسباب المحتملة وحلولها

### 1️⃣ مجلد `uploads/` غير موجود

**السبب:**
- Git لا يرفع المجلدات الفارغة
- المجلد قد لا يكون موجوداً على الاستضافة

**الحل:**
```bash
# على الاستضافة (SSH):
cd /path/to/your/app
mkdir -p uploads/support-attachments
chmod 755 uploads
chmod 755 uploads/support-attachments
```

**أو استخدم الحل البرمجي (تم تطبيقه):**
- الكود الآن يُنشئ المجلد تلقائياً إذا لم يكن موجوداً

---

### 2️⃣ صلاحيات الكتابة على المجلد

**السبب:**
- المجلد موجود لكن لا يمكن الكتابة عليه

**الحل:**
```bash
# على الاستضافة:
chmod -R 755 uploads/
# أو إذا كنت تحتاج صلاحيات أكثر:
chmod -R 777 uploads/
```

---

### 3️⃣ مسار الملفات المطلق vs النسبي

**السبب:**
- المسار النسبي `'uploads/support-attachments/'` قد لا يعمل على بعض الاستضافات

**الحل (تم تطبيقه):**
```javascript
const uploadDir = path.join(__dirname, '..', 'uploads', 'support-attachments');
```

---

### 4️⃣ الـ Router غير مسجل بشكل صحيح

**السبب:**
- ترتيب الـ routers مهم جداً
- `app.use("/", indexrouter)` قد يلتقط جميع المسارات

**الحل (تم تطبيقه):**
```javascript
// الترتيب الصحيح:
app.use("/send-email-to-support", supportrouter)  // أولاً
app.use("/admin", adminrouter)
app.use("/", indexrouter)  // أخيراً
```

---

### 5️⃣ Dependencies غير مثبتة

**السبب:**
- `multer` أو dependencies أخرى غير مثبتة على الاستضافة

**الحل:**
```bash
# على الاستضافة:
npm install
# أو
npm ci
```

---

### 6️⃣ Process Manager يستخدم نسخة قديمة

**السبب:**
- PM2 أو Forever يستخدم نسخة قديمة من الكود

**الحل:**
```bash
# إذا كنت تستخدم PM2:
pm2 restart all
# أو
pm2 reload all

# إذا كنت تستخدم Forever:
forever restartall

# أو إعادة تشغيل Node.js من لوحة التحكم
```

---

### 7️⃣ ملف `.env` أو `config` مفقود

**السبب:**
- إعدادات البريد الإلكتروني غير صحيحة

**الحل:**
تحقق من `config/email-config.js`:
```javascript
module.exports = {
    email: "app@btt.ly",
    password: "456153870",
    sendTo: ["sundos@btt.ly", "app@btt.ly"]
};
```

---

### 8️⃣ Firewall أو Security Rules

**السبب:**
- الاستضافة تحظر بعض المسارات

**الحل:**
- تحقق من إعدادات Firewall في لوحة التحكم
- تأكد أن المسار `/send-email-to-support` غير محظور

---

## 🧪 خطوات التشخيص

### الخطوة 1: تشغيل فحص البيئة
```bash
# على الاستضافة:
node check-environment.js
```

هذا سيفحص:
- ✅ Node.js version
- ✅ المسار الحالي
- ✅ وجود مجلد uploads
- ✅ صلاحيات الكتابة
- ✅ Dependencies المثبتة
- ✅ ملفات Views

---

### الخطوة 2: فحص الـ Logs
```bash
# PM2:
pm2 logs

# أو إذا كان لديك access للـ logs:
tail -f /var/log/your-app.log
```

**ابحث عن:**
- `📍 GET /send-email-to-support` - يجب أن يظهر عند الوصول للصفحة
- `✅ Support page accessed` - يعني الكود يعمل
- أي رسائل خطأ

---

### الخطوة 3: اختبار المسار يدوياً
```bash
# من terminal على الاستضافة:
curl http://localhost:5000/send-email-to-support
```

**النتيجة المتوقعة:**
- إذا رجع HTML = ✅ يعمل
- إذا رجع 404 = ❌ المشكلة في الـ routing

---

### الخطوة 4: التحقق من الملفات المرفوعة
```bash
# تأكد أن جميع الملفات موجودة:
ls -la routers/support-router.js
ls -la controllers/support-controller.js
ls -la views/support-email.ejs
```

---

## 🔧 إصلاحات سريعة

### Fix 1: إنشاء المجلد يدوياً
```bash
mkdir -p uploads/support-attachments
chmod 755 uploads/support-attachments
touch uploads/support-attachments/.gitkeep
```

### Fix 2: إعادة رفع الكود
```bash
# على جهازك:
git add .
git commit -m "fix: hosting issues for support email route"
git push

# على الاستضافة:
git pull
npm install
pm2 restart all
```

### Fix 3: تعطيل رفع الملفات مؤقتاً
إذا كانت المشكلة في multer فقط:

```javascript
// في routers/support-router.js
// علّق هذا السطر مؤقتاً:
// router.post('/', upload.single('attachment'), supportController.postSupportEmail);

// واستخدم هذا:
router.post('/', supportController.postSupportEmail);
```

---

## 📋 Checklist النهائي

قبل الاتصال بالدعم الفني، تحقق من:

- [ ] تم تشغيل `node check-environment.js`
- [ ] مجلد `uploads/support-attachments/` موجود
- [ ] صلاحيات المجلد 755 أو أكثر
- [ ] تم تشغيل `npm install`
- [ ] تم إعادة تشغيل الخادم
- [ ] تم فحص الـ logs
- [ ] الملفات موجودة على الاستضافة
- [ ] ترتيب الـ routers صحيح في `server.js`

---

## 🆘 إذا استمرت المشكلة

### معلومات مطلوبة للدعم:
1. **نوع الاستضافة:** (Shared / VPS / Cloud)
2. **نظام التشغيل:** (Linux / Windows)
3. **Node.js Version:** `node --version`
4. **نتيجة:** `node check-environment.js`
5. **الـ Logs:** آخر 50 سطر من logs
6. **رسالة الخطأ الكاملة**

---

## 📞 اتصل بنا

إذا كنت بحاجة لمساعدة:
- 📧 Email: support@example.com
- 💬 GitHub Issues: [رابط الـ repo]

---

**آخر تحديث:** ديسمبر 2026  
**الإصدار:** v2.2.1
