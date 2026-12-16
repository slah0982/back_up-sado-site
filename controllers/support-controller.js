/**
 * Support Email Controller
 * مستقل عن باقي النظام - لا يتفاعل مع قاعدة البيانات
 */

const emailService = require('../services/email-service');

/**
 * عرض صفحة إرسال الإيميل للدعم
 */
exports.getSupportEmailPage = (req, res) => {
    console.log('✅ Support page accessed:', req.url);
    res.render('support-email', {
        pageTitle: 'إرسال رسالة للدعم الفني'
    });
};

/**
 * معالجة إرسال الإيميل للدعم (بدون حفظ في قاعدة البيانات)
 */
exports.postSupportEmail = async (req, res) => {
    try {
        console.log('📧 Support email request received');
        console.log('Body:', req.body);
        console.log('File:', req.file);
        
        const data = {
            fullName: req.body.fullName,
            email: req.body.email,
            type: req.body.type,
            latitude: req.body.latitude,
            longitude: req.body.longitude,
            locationAddress: req.body.locationAddress,
            addInfo: req.body.addInfo,
            attachment: req.file // ملف مرفق إن وجد
        };

        // إرسال الإيميل مباشرة بدون حفظ
        await emailService.sendSupportEmail(data);
        
        console.log('✅ Support email sent successfully');

        res.json({ 
            success: true, 
            message: 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.' 
        });

    } catch (error) {
        console.error('❌ خطأ في إرسال إيميل الدعم:', error);
        res.status(500).json({ 
            success: false, 
            message: 'حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.' 
        });
    }
};
