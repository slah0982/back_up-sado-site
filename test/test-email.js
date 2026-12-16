/**
 * ملف اختبار لنظام إرسال الإيميلات
 * 
 * الاستخدام:
 * node test-email.js
 */

const emailService = require('../services/email-service');

console.log('🔍 اختبار إعدادات الإيميل...\n');

// 1. التحقق من الإعدادات
console.log('1️⃣ التحقق من صحة الإعدادات...');
emailService.verifyEmailConfig()
    .then(() => {
        console.log('✅ الإعدادات صحيحة!\n');
        
        // 2. إرسال إيميل تجريبي
        console.log('2️⃣ إرسال إيميل تجريبي...');
        
        const testData = {
            type: 'استفسار',
            firstName: 'محمد',
            secondName: 'أحمد',
            email: 'test@example.com',
            addInfo: 'هذه رسالة اختبارية من نظام إرسال الإيميلات.\n\nتم الإرسال في: ' + new Date().toLocaleString('ar-ly')
        };
        
        return emailService.sendNewMessageNotification(testData);
    })
    .then((info) => {
        console.log('✅ تم إرسال الإيميل التجريبي بنجاح!');
        console.log('📧 معلومات الإرسال:', info.response);
        console.log('\n✨ النظام يعمل بشكل صحيح!');
    })
    .catch((error) => {
        console.error('❌ خطأ:', error.message);
        console.error('\n💡 اقتراحات لحل المشكلة:');
        console.error('   - تحقق من إعدادات host و port في services/email-service.js');
        console.error('   - تحقق من اسم المستخدم وكلمة المرور في config/email-config.js');
        console.error('   - تأكد من أن السيرفر يسمح بالاتصال على المنفذ المحدد');
        console.error('   - بعض السيرفرات تتطلب تفعيل "السماح للتطبيقات الأقل أماناً"');
    });
