/**
 * Support Email Router
 * مستقل عن باقي النظام
 */

const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const supportController = require('../controllers/support-controller');

// إعداد multer لرفع الملفات
const fs = require('fs');
const uploadDir = path.join(__dirname, '..', 'uploads', 'support-attachments');

// التأكد من وجود المجلد
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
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
router.get('/', supportController.getSupportEmailPage);
router.post('/', upload.single('attachment'), supportController.postSupportEmail);

// معالجة أخطاء multer
router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'حجم الملف كبير جداً. الحد الأقصى 5MB'
            });
        }
        return res.status(400).json({
            success: false,
            message: 'حدث خطأ في رفع الملف: ' + error.message
        });
    } else if (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
    next();
});

module.exports = router;
