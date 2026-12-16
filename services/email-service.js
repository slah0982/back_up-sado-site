const nodemailer = require('nodemailer');
const emailConfig = require('../config/email-config');

// إنشاء transporter باستخدام الإعدادات من email-config
const transporter = nodemailer.createTransport({
    host: 'mail.btt.ly', // يمكن تعديل هذا حسب السيرفر الفعلي
    port: 587, // أو 465 للـ SSL
    secure: false, // true للـ 465, false لباقي المنافذ
    auth: {
        user: emailConfig.email,
        pass: emailConfig.password
    },
    tls: {
        rejectUnauthorized: false // في حالة وجود مشاكل مع الشهادات
    }
});

/**
 * إرسال إيميل إشعار عند استلام رسالة جديدة
 * @param {Object} messageData - بيانات الرسالة
 * @returns {Promise}
 */
exports.sendNewMessageNotification = (messageData) => {
    return new Promise((resolve, reject) => {
        // التأكد من أن sendTo هو array، إذا لم يكن نحوله إلى array
        const recipients = Array.isArray(emailConfig.sendTo) 
            ? emailConfig.sendTo.join(', ') 
            : emailConfig.sendTo;

        const mailOptions = {
            from: `"نظام الرسائل" <${emailConfig.email}>`,
            to: recipients,
            subject: `رسالة جديدة من ${messageData.firstName} ${messageData.secondName}`,
            html: `
                <!DOCTYPE html>
                <html dir="rtl" lang="ar">
                <head>
                    <meta charset="UTF-8">
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            background-color: #f4f4f4;
                            padding: 20px;
                        }
                        .container {
                            background-color: #ffffff;
                            padding: 30px;
                            border-radius: 10px;
                            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                            max-width: 600px;
                            margin: 0 auto;
                        }
                        .header {
                            background-color: #4CAF50;
                            color: white;
                            padding: 15px;
                            border-radius: 5px;
                            text-align: center;
                            margin-bottom: 20px;
                        }
                        .info-row {
                            margin: 15px 0;
                            padding: 10px;
                            background-color: #f9f9f9;
                            border-right: 4px solid #4CAF50;
                        }
                        .label {
                            font-weight: bold;
                            color: #333;
                            display: inline-block;
                            width: 120px;
                        }
                        .value {
                            color: #666;
                        }
                        .footer {
                            margin-top: 30px;
                            padding-top: 20px;
                            border-top: 1px solid #ddd;
                            text-align: center;
                            color: #999;
                            font-size: 12px;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h2>رسالة جديدة من الموقع</h2>
                        </div>
                        
                        <div class="info-row">
                            <span class="label">النوع:</span>
                            <span class="value">${messageData.type || 'غير محدد'}</span>
                        </div>
                        
                        <div class="info-row">
                            <span class="label">الاسم الأول:</span>
                            <span class="value">${messageData.firstName || 'غير محدد'}</span>
                        </div>
                        
                        <div class="info-row">
                            <span class="label">الاسم الثاني:</span>
                            <span class="value">${messageData.secondName || 'غير محدد'}</span>
                        </div>
                        
                        <div class="info-row">
                            <span class="label">البريد الإلكتروني:</span>
                            <span class="value">${messageData.email || 'غير محدد'}</span>
                        </div>
                        
                        ${messageData.addInfo ? `
                        <div class="info-row">
                            <span class="label">معلومات إضافية:</span>
                            <div class="value" style="margin-top: 10px; white-space: pre-wrap;">${messageData.addInfo}</div>
                        </div>
                        ` : ''}
                        
                        ${messageData.latitude && messageData.longitude ? `
                        <div class="info-row">
                            <span class="label">الموقع:</span>
                            <div class="value" style="margin-top: 10px;">
                                <p><strong>خط العرض:</strong> ${messageData.latitude}</p>
                                <p><strong>خط الطول:</strong> ${messageData.longitude}</p>
                                ${messageData.locationAddress ? `<p><strong>العنوان:</strong> ${messageData.locationAddress}</p>` : ''}
                                <p style="margin-top: 10px;">
                                    <a href="https://www.google.com/maps?q=${messageData.latitude},${messageData.longitude}" 
                                       target="_blank"
                                       style="background-color: #4CAF50; color: white; padding: 8px 16px; text-decoration: none; border-radius: 5px; display: inline-block;">
                                        عرض على خرائط Google
                                    </a>
                                </p>
                            </div>
                        </div>
                        ` : ''}
                        
                        <div class="footer">
                            <p>تم إرسال هذا الإيميل تلقائياً من نظام إدارة الرسائل</p>
                            <p>التاريخ: ${new Date().toLocaleDateString('ar-ly', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric' })}</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('خطأ في إرسال الإيميل:', error);
                reject(error);
            } else {
                console.log('تم إرسال الإيميل بنجاح:', info.response);
                resolve(info);
            }
        });
    });
};

/**
 * التحقق من إعدادات الإيميل
 * @returns {Promise}
 */
exports.verifyEmailConfig = () => {
    return transporter.verify();
};

/**
 * إرسال إيميل دعم فني (مع مرفقات)
 * @param {Object} data - بيانات الرسالة
 * @returns {Promise}
 */
exports.sendSupportEmail = (data) => {
    return new Promise((resolve, reject) => {
        const recipients = Array.isArray(emailConfig.sendTo) 
            ? emailConfig.sendTo.join(', ') 
            : emailConfig.sendTo;

        const mailOptions = {
            from: `"نظام الدعم الفني" <${emailConfig.email}>`,
            to: recipients,
            subject: `طلب دعم جديد من ${data.fullName}`,
            html: `
                <!DOCTYPE html>
                <html dir="rtl" lang="ar">
                <head>
                    <meta charset="UTF-8">
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            background-color: #f4f4f4;
                            padding: 20px;
                        }
                        .container {
                            background-color: #ffffff;
                            padding: 30px;
                            border-radius: 10px;
                            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                            max-width: 600px;
                            margin: 0 auto;
                        }
                        .header {
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            color: white;
                            padding: 20px;
                            border-radius: 5px;
                            text-align: center;
                            margin-bottom: 25px;
                        }
                        .info-row {
                            margin: 15px 0;
                            padding: 12px;
                            background-color: #f9f9f9;
                            border-right: 4px solid #667eea;
                            border-radius: 5px;
                        }
                        .label {
                            font-weight: bold;
                            color: #333;
                            display: inline-block;
                            min-width: 150px;
                        }
                        .value {
                            color: #666;
                        }
                        .footer {
                            margin-top: 30px;
                            padding-top: 20px;
                            border-top: 1px solid #ddd;
                            text-align: center;
                            color: #999;
                            font-size: 12px;
                        }
                        .attachment-notice {
                            background-color: #fff3cd;
                            border: 1px solid #ffc107;
                            border-radius: 5px;
                            padding: 10px;
                            margin: 15px 0;
                            color: #856404;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h2>🆘 طلب دعم فني جديد</h2>
                        </div>
                        
                        <div class="info-row">
                            <span class="label">الاسم الكامل:</span>
                            <span class="value">${data.fullName || 'غير محدد'}</span>
                        </div>
                        
                        <div class="info-row">
                            <span class="label">البريد الإلكتروني/الهاتف:</span>
                            <span class="value">${data.email || 'غير محدد'}</span>
                        </div>
                        
                        <div class="info-row">
                            <span class="label">نوع الطلب:</span>
                            <span class="value">${data.type || 'غير محدد'}</span>
                        </div>
                        
                        ${data.addInfo ? `
                        <div class="info-row">
                            <span class="label">معلومات إضافية:</span>
                            <div class="value" style="margin-top: 10px; white-space: pre-wrap;">${data.addInfo}</div>
                        </div>
                        ` : ''}
                        
                        ${data.latitude && data.longitude ? `
                        <div class="info-row">
                            <span class="label">📍 الموقع:</span>
                            <div class="value" style="margin-top: 10px;">
                                <p><strong>خط العرض:</strong> ${data.latitude}</p>
                                <p><strong>خط الطول:</strong> ${data.longitude}</p>
                                ${data.locationAddress ? `<p><strong>العنوان:</strong> ${data.locationAddress}</p>` : ''}
                                <p style="margin-top: 10px;">
                                    <a href="https://www.google.com/maps?q=${data.latitude},${data.longitude}" 
                                       target="_blank"
                                       style="background-color: #4CAF50; color: white; padding: 8px 16px; text-decoration: none; border-radius: 5px; display: inline-block;">
                                        📍 عرض على خرائط Google
                                    </a>
                                </p>
                            </div>
                        </div>
                        ` : ''}
                        
                        ${data.attachment ? `
                        <div class="attachment-notice">
                            <strong>📎 تنبيه:</strong> يوجد ملف مرفق مع هذه الرسالة
                            <br>
                            <small>الملف: ${data.attachment.originalname} (${(data.attachment.size / 1024).toFixed(2)} KB)</small>
                        </div>
                        ` : ''}
                        
                        <div class="footer">
                            <p>تم إرسال هذا الإيميل تلقائياً من نظام الدعم الفني</p>
                            <p>التاريخ: ${new Date().toLocaleString('ar-ly', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric' })}</p>
                            <p style="margin-top: 10px; color: #667eea;">
                                <strong>يرجى الرد على العميل في أقرب وقت ممكن</strong>
                            </p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        // إضافة المرفق إن وجد
        if (data.attachment) {
            mailOptions.attachments = [{
                filename: data.attachment.originalname,
                path: data.attachment.path
            }];
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('خطأ في إرسال إيميل الدعم:', error);
                reject(error);
            } else {
                console.log('تم إرسال إيميل الدعم بنجاح:', info.response);
                resolve(info);
            }
        });
    });
};
