# 🚀 دليل سريع - صفحة الدعم الفني

## 📧 الوصول للصفحة

**الرابط:** `http://your-domain.com/send-email-to-support`

**مثال:**
- محلي: `http://localhost:5000/send-email-to-support`
- إنتاج: `https://sado.ly/send-email-to-support`

⚠️ **ملاحظة:** هذا الرابط لا يظهر في القوائم - يجب كتابته مباشرة

---

## 📋 الحقول المطلوبة

### ✅ إلزامي:
1. **الاسم الكامل**
2. **البريد الإلكتروني أو رقم الهاتف**
3. **نوع الطلب:**
   - أريد الاشتراك في خدماتكم
   - لدي مشكلة في الإنترنت
4. **الموقع:**
   - موقعي الحالي (GPS)
   - أو تحديد على الخريطة

### 📎 اختياري:
5. **إرفاق ملف** (صور، PDF) - حتى 5MB
6. **معلومات إضافية**

---

## 🎯 الاستخدام السريع

### للمستخدم:

```
1. افتح الرابط: /send-email-to-support
2. املأ النموذج
3. حدد موقعك (GPS أو خريطة)
4. أرفق ملف إن لزم (جواز سفر مثلاً)
5. اضغط "إرسال"
6. ✓ تم!
```

### للدعم الفني:

```
✉️ ستصلك رسالة على:
   - sundos@btt.ly
   - app@btt.ly

تحتوي على:
   ✓ بيانات العميل
   ✓ نوع الطلب
   ✓ الموقع + رابط Google Maps
   ✓ الملف المرفق (إن وجد)
   ✓ المعلومات الإضافية
```

---

## 🔧 التكوين السريع

### 1. تأكد من إعدادات الإيميل

`config/email-config.js`:
```javascript
module.exports = {
    email: "app@btt.ly",
    password: "your-password",
    sendTo: ["sundos@btt.ly", "app@btt.ly"]
}
```

### 2. تأكد من المجلد

```bash
# يجب أن يكون موجود:
uploads/support-attachments/
```

### 3. شغّل السيرفر

```bash
npm start
```

### 4. اختبر

افتح: `http://localhost:5000/send-email-to-support`

---

## 📂 الملفات المسموحة

| النوع | الامتداد | الحد الأقصى |
|------|----------|-------------|
| صور | .jpg, .png, .gif | 5MB |
| مستندات | .pdf | 5MB |

---

## ❓ أسئلة سريعة

**س: هل البيانات تُحفظ؟**  
ج: لا، تُرسل بالإيميل فقط.

**س: أين الملفات المرفقة؟**  
ج: `uploads/support-attachments/`

**س: كيف أشارك الرابط؟**  
ج: أعطه للعملاء مباشرة، أو ضعه في توقيع الإيميل.

**س: كيف أضيف مستلمين؟**  
ج: في `config/email-config.js`:
```javascript
sendTo: ["sundos@btt.ly", "app@btt.ly", "new@example.com"]
```

---

## 🎨 التخصيص

### تغيير الألوان

في `views/support-email.ejs`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* غيّر إلى: */
background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
```

### تغيير الحد الأقصى للملف

في `routers/support-router.js`:
```javascript
limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
}
```

---

## 🆘 استكشاف الأخطاء السريع

### الصفحة لا تفتح؟
```bash
# تحقق من:
1. السيرفر يعمل؟ → npm start
2. المنفذ صحيح؟ → تحقق من server.js
3. المسار صحيح؟ → /send-email-to-support
```

### الإيميل لا يرسل؟
```bash
# تحقق من:
1. الإعدادات → config/email-config.js
2. الاتصال بالإنترنت
3. Console للأخطاء
```

### رفع الملف يفشل؟
```bash
# تحقق من:
1. حجم الملف < 5MB؟
2. النوع مسموح؟ (jpg, png, gif, pdf)
3. المجلد موجود؟ uploads/support-attachments/
```

---

## 📚 المزيد

للتفاصيل الكاملة:  
📖 `docs/SUPPORT_EMAIL_FEATURE.md`

---

**تم التحديث:** 2024  
**الإصدار:** 2.2.0
