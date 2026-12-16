/**
 * Support Email Router
 * مستقل عن باقي النظام
 */

const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const supportController = require('../controllers/support-controller');

// إعداد multer لرفع الملفات
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/support-attachments/');
    },
    filename: function (req, file, cb) {
        // إنشاء اسم فريد للملف
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        const nameWithoutExt = path.basename(file.originalname, ext);
        cb(null, nameWithoutExt + '-' + uniqueSuffix + ext);
    }
});

// تحديد أنواع الملفات المسموحة
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('نوع الملف غير مسموح. يُسمح فقط بـ: صور (jpg, png, gif) أو PDF'));
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // حد أقصى 5MB
    },
    fileFilter: fileFilter
});

// المسارات
router.get('/send-email-to-support', supportController.getSupportEmailPage);
router.post('/send-email-to-support', upload.single('attachment'), supportController.postSupportEmail);

module.exports = router;
