# إعداد نظام إرسال الإيميلات

## التعديلات المنفذة

تم إضافة وظيفة إرسال إيميل تلقائي عند استلام رسالة جديدة من الموقع.

### الملفات المضافة والمعدلة:

1. **services/email-service.js** (جديد)
   - خدمة مخصصة لإرسال الإيميلات باستخدام nodemailer
   - يقرأ الإعدادات من `config/email-config.js`
   - يرسل إيميل منسق بتنسيق HTML إلى قائمة الإيميلات المحددة
   - يدعم إرسال الإيميل إلى عدة مستلمين

2. **models/Emails.js** (معدل)
   - تم إضافة استيراد `email-service`
   - تم تعديل دالة `createEmails` لإرسال إيميل إشعار بعد حفظ الرسالة

3. **config/email-config.js** (معدل)
   - تم تحويل `sendTo` إلى array لدعم عدة مستلمين

4. **package.json** (معدل)
   - تم إضافة nodemailer كـ dependency

## الإعدادات الحالية

من ملف `config/email-config.js`:
- **البريد المرسل**: app@btt.ly
- **كلمة المرور**: 456153870
- **البريد المستلم**: 
  - sundos@btt.ly
  - app@btt.ly

**ملاحظة**: `sendTo` الآن عبارة عن array يمكنك إضافة المزيد من الإيميلات إليه:

```javascript
sendTo: ["sundos@btt.ly", "app@btt.ly", "another@example.com"]
```

النظام يدعم أيضاً القيمة النصية العادية (string) للتوافق مع الإصدارات القديمة.

## ملاحظات مهمة

### قد تحتاج لتعديل إعدادات السيرفر

في ملف `services/email-service.js`، السطور 6-8:

```javascript
host: 'mail.btt.ly', // قد تحتاج للتعديل
port: 587,           // أو 465 للـ SSL
secure: false,       // true للـ 465
```

### الخيارات المتاحة:

1. **SMTP عادي (المستخدم حالياً)**:
   - Port: 587
   - secure: false

2. **SSL/TLS**:
   - Port: 465
   - secure: true

### اختبار الإعدادات

يمكنك اختبار الإعدادات من خلال:

```javascript
const emailService = require('./services/email-service');

emailService.verifyEmailConfig()
    .then(() => console.log('الإعدادات صحيحة'))
    .catch(err => console.error('خطأ في الإعدادات:', err));
```

## سلوك النظام

1. عند إرسال زائر لرسالة من الموقع
2. يتم حفظ الرسالة في قاعدة البيانات
3. يتم إرسال إيميل إشعار إلى جميع العناوين في `sendTo` تلقائياً
4. إذا فشل إرسال الإيميل، يتم تسجيل الخطأ فقط ولا يتأثر حفظ الرسالة

## محتوى الإيميل المرسل

الإيميل يحتوي على:
- النوع (type)
- الاسم الأول (firstName)
- الاسم الثاني (secondName)
- البريد الإلكتروني للمرسل (email)
- المعلومات الإضافية (addInfo)
- التاريخ والوقت

## استكشاف الأخطاء

إذا لم يتم إرسال الإيميلات:

1. تحقق من إعدادات host و port في `services/email-service.js`
2. تحقق من صحة اسم المستخدم وكلمة المرور في `config/email-config.js`
3. تحقق من السجلات (logs) في الكونسول
4. تأكد من أن السيرفر يسمح بالاتصال على المنفذ المحدد
5. بعض السيرفرات تتطلب تفعيل "السماح للتطبيقات الأقل أماناً"

## الأمان

⚠️ **تحذير أمني مهم:**

ملف `config/email-config.js` يحتوي على كلمة مرور صريحة. يُنصح بشدة:

1. إضافة `config/email-config.js` إلى `.gitignore`
2. استخدام متغيرات البيئة (environment variables) بدلاً من ذلك
3. إنشاء ملف `.env` وقراءة البيانات منه

### مثال على استخدام متغيرات البيئة:

```javascript
// config/email-config.js
module.exports = {
    email: process.env.EMAIL_USER || "app@btt.ly",
    password: process.env.EMAIL_PASS || "456153870",
    sendTo: process.env.EMAIL_SEND_TO 
        ? process.env.EMAIL_SEND_TO.split(',') 
        : ["sundos@btt.ly", "app@btt.ly"]
}
```

وفي ملف `.env`:
```
EMAIL_USER=app@btt.ly
EMAIL_PASS=456153870
EMAIL_SEND_TO=sundos@btt.ly,app@btt.ly,another@example.com
```
