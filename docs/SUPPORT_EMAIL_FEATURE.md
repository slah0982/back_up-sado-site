# 📧 ميزة إرسال الإيميل للدعم الفني

## نظرة عامة

صفحة مستقلة تماماً لإرسال رسائل دعم فني مباشرة عبر الإيميل بدون حفظ في قاعدة البيانات.

**الرابط:** `/send-email-to-support`

## 🎯 الهدف

توفير رابط خاص للدعم الفني يمكن مشاركته مع العملاء مباشرة، مع إمكانية:
- إرفاق ملفات (جواز سفر، صور، PDF)
- تحديد الموقع الجغرافي
- إرسال مباشر للإيميل بدون حفظ

## 📋 الحقول في النموذج

### 1. الاسم الكامل (إلزامي)
- حقل نصي
- يُستخدم في موضوع الإيميل

### 2. البريد الإلكتروني أو رقم الهاتف (إلزامي)
- حقل نصي
- لطريقة التواصل مع العميل

### 3. نوع الطلب (إلزامي)
- خيارين:
  - أريد الاشتراك في خدماتكم
  - لدي مشكلة في الإنترنت

### 4. تحديد الموقع (إلزامي)
- خيارين:
  - **موقعي الحالي**: زر GPS
  - **تحديد موقع آخر**: خريطة تفاعلية

### 5. إرفاق ملف (اختياري)
- الأنواع المسموحة: JPG, PNG, GIF, PDF
- الحد الأقصى: 5MB
- يُرفق مع الإيميل

### 6. معلومات إضافية (اختياري)
- textarea
- حد أقصى 1000 حرف

## 🏗️ البنية المعمارية

### الملفات المضافة:

```
sado-website/
│
├── controllers/
│   └── support-controller.js         ✨ جديد
│
├── routers/
│   └── support-router.js              ✨ جديد
│
├── services/
│   └── email-service.js               ✏️  محدث (إضافة sendSupportEmail)
│
├── views/
│   └── support-email.ejs              ✨ جديد
│
├── public/JS/
│   └── support-email.js               ✨ جديد
│
├── uploads/
│   └── support-attachments/           ✨ جديد
│       └── .gitkeep
│
└── server.js                          ✏️  محدث (إضافة المسار)
```

## 🔄 تدفق العمل

```
1. المستخدم يفتح: /send-email-to-support
   ↓
2. يملأ النموذج
   ↓
3. يحدد الموقع (GPS أو خريطة)
   ↓
4. يرفق ملف (اختياري)
   ↓
5. يضغط "إرسال"
   ↓
6. support-controller يستقبل البيانات
   ↓
7. multer يحفظ الملف المرفق في uploads/
   ↓
8. email-service.sendSupportEmail()
   ↓
9. إرسال إيميل إلى sundos@btt.ly, app@btt.ly
   ↓
10. ✅ رسالة نجاح للمستخدم
```

**مهم:** لا يتم حفظ أي شيء في قاعدة البيانات!

## 📧 محتوى الإيميل

```
الموضوع: طلب دعم جديد من [الاسم الكامل]

المحتوى:
==========
🆘 طلب دعم فني جديد

الاسم الكامل: محمد أحمد
البريد/الهاتف: mohamed@example.com
نوع الطلب: أريد الاشتراك في خدماتكم

معلومات إضافية:
أريد اشتراك إنترنت منزلي بسرعة 10 ميجا

📍 الموقع:
خط العرض: 32.8872
خط الطول: 13.1913
العنوان: طرابلس، شارع الجمهورية
[زر: عرض على خرائط Google]

📎 تنبيه: يوجد ملف مرفق
الملف: passport.pdf (245.67 KB)

---
تم الإرسال: 16 ديسمبر 2024، 10:30 صباحاً
يرجى الرد على العميل في أقرب وقت ممكن
```

## 🔧 التفاصيل التقنية

### 1. Controller: support-controller.js

```javascript
exports.postSupportEmail = async (req, res) => {
    const data = {
        fullName: req.body.fullName,
        email: req.body.email,
        type: req.body.type,
        latitude: req.body.latitude,
        longitude: req.body.longitude,
        locationAddress: req.body.locationAddress,
        addInfo: req.body.addInfo,
        attachment: req.file // من multer
    };

    await emailService.sendSupportEmail(data);
    res.json({ success: true });
};
```

### 2. Router: support-router.js

```javascript
// إعداد multer
const storage = multer.diskStorage({
    destination: 'uploads/support-attachments/',
    filename: uniqueName + extension
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: allowedTypes
});

// المسارات
router.get('/send-email-to-support', controller.getSupportEmailPage);
router.post('/send-email-to-support', upload.single('attachment'), controller.postSupportEmail);
```

### 3. Email Service: email-service.js

```javascript
exports.sendSupportEmail = (data) => {
    const mailOptions = {
        from: '"نظام الدعم الفني" <app@btt.ly>',
        to: ['sundos@btt.ly', 'app@btt.ly'].join(', '),
        subject: `طلب دعم جديد من ${data.fullName}`,
        html: htmlTemplate,
        attachments: data.attachment ? [{
            filename: data.attachment.originalname,
            path: data.attachment.path
        }] : []
    };

    return transporter.sendMail(mailOptions);
};
```

## 🎨 الواجهة

### التصميم
- تصميم gradient جذاب (أزرق/بنفسجي)
- responsive على جميع الشاشات
- أيقونات Font Awesome
- خريطة Leaflet تفاعلية
- رفع ملفات drag & drop

### المكونات
1. **Header** - العنوان والوصف
2. **Form** - النموذج بجميع الحقول
3. **Location Section** - خيارين (GPS/خريطة)
4. **File Upload** - منطقة drag & drop
5. **Success Modal** - نافذة النجاح
6. **Error Modal** - نافذة الأخطاء

## 🔒 الأمان

### رفع الملفات
```javascript
// الأنواع المسموحة فقط
allowedTypes: /jpeg|jpg|png|gif|pdf/

// الحد الأقصى للحجم
fileSize: 5 * 1024 * 1024 // 5MB

// الملفات تُحفظ في مجلد منفصل
destination: 'uploads/support-attachments/'

// أسماء فريدة
filename: originalname-timestamp-random.ext
```

### .gitignore
```
uploads/support-attachments/*
!uploads/support-attachments/.gitkeep
```
الملفات المرفوعة لن تُرفع إلى Git.

### التحقق
- جميع الحقول الإلزامية مطلوبة
- التحقق من الموقع قبل الإرسال
- التحقق من نوع الملف
- التحقق من حجم الملف

## 📱 التوافق

### المتصفحات
- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari
- ✅ Opera

### الأجهزة
- ✅ Desktop
- ✅ Tablet
- ✅ Mobile

## 🧪 الاختبار

### 1. اختبار النموذج
```
1. افتح: http://localhost:5000/send-email-to-support
2. املأ جميع الحقول
3. حدد الموقع
4. أرفق ملف
5. اضغط إرسال
6. تحقق من:
   - رسالة النجاح ✓
   - وصول الإيميل ✓
   - المرفق موجود ✓
   - الموقع في الإيميل ✓
```

### 2. اختبار رفع الملفات
```
الملفات المسموحة:
  ✓ image.jpg (< 5MB)
  ✓ document.pdf (< 5MB)
  ✓ photo.png (< 5MB)

الملفات المرفوضة:
  ✗ file.exe
  ✗ large.pdf (> 5MB)
  ✗ script.js
```

### 3. اختبار الموقع
```
GPS:
  ✓ السماح → يعمل
  ✗ الرفض → رسالة خطأ

الخريطة:
  ✓ النقر → يحدد الموقع
  ✓ العنوان يظهر
```

## ❓ الأسئلة الشائعة

### س1: هل البيانات تُحفظ في قاعدة البيانات؟
**ج:** لا، أبداً. يتم إرسال الإيميل مباشرة فقط.

### س2: أين تُحفظ الملفات المرفقة؟
**ج:** في `uploads/support-attachments/` محلياً، ثم تُرفق مع الإيميل.

### س3: هل الملفات المرفقة تُرفع إلى Git?
**ج:** لا، محذوفة في .gitignore.

### س4: كيف يمكن حذف الملفات القديمة؟
**ج:** يمكن إنشاء cron job أو مهمة مجدولة لحذف الملفات الأقدم من X أيام.

### س5: هل يمكن إضافة أنواع ملفات أخرى؟
**ج:** نعم، عدّل `allowedTypes` في `support-router.js`:
```javascript
const allowedTypes = /jpeg|jpg|png|gif|pdf|docx|xlsx/;
```

### س6: كيف أغير الحد الأقصى للملف؟
**ج:** في `support-router.js`:
```javascript
limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
}
```

## 🚀 التحسينات المستقبلية

### قصيرة المدى
- [ ] إضافة CAPTCHA لمنع السبام
- [ ] حذف الملفات تلقائياً بعد X أيام
- [ ] إضافة معاينة للملف قبل الإرسال
- [ ] إضافة progress bar لرفع الملفات

### متوسطة المدى
- [ ] دعم عدة ملفات
- [ ] ضغط الصور تلقائياً
- [ ] حفظ log للرسائل (بدون بيانات حساسة)
- [ ] إشعار SMS للعميل

### طويلة المدى
- [ ] نظام تذاكر (ticketing system)
- [ ] تتبع حالة الطلب
- [ ] قاعدة معرفة (FAQ)

## 🔧 استكشاف الأخطاء

### المشكلة: "نوع الملف غير مسموح"
**الحل:** تأكد أن الملف من الأنواع المسموحة (jpg, png, gif, pdf)

### المشكلة: "File too large"
**الحل:** الملف أكبر من 5MB، قلل حجمه أو ضغطه

### المشكلة: الملف لا يُرفق في الإيميل
**الحل:**
1. تحقق من وجود الملف في `uploads/support-attachments/`
2. تحقق من صلاحيات المجلد
3. راجع console.log للأخطاء

### المشكلة: الإيميل لا يصل
**الحل:**
1. تحقق من إعدادات SMTP في `config/email-config.js`
2. تحقق من console للأخطاء
3. جرّب `node test/test-email.js`

## 📊 الخلاصة

تم بنجاح إنشاء صفحة مستقلة لإرسال رسائل الدعم الفني مع:

✅ **نموذج كامل** بجميع الحقول المطلوبة  
✅ **رفع الملفات** حتى 5MB  
✅ **تحديد الموقع** (GPS أو خريطة)  
✅ **إرسال مباشر** للإيميل بدون حفظ  
✅ **تصميم احترافي** responsive  
✅ **أمان عالي** للملفات والبيانات  
✅ **منفصل تماماً** عن باقي النظام

**الرابط:** `/send-email-to-support`  
**الحالة:** ✅ جاهز للاستخدام

---

**آخر تحديث:** [اليوم]  
**الإصدار:** 2.2.0
