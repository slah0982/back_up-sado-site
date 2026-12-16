/**
 * فحص البيئة على الاستضافة
 * قم بتشغيل هذا الملف على الاستضافة للتحقق من المشكلة
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 فحص بيئة الاستضافة...\n');

// 1. التحقق من Node.js version
console.log('1️⃣ Node.js Version:');
console.log('   ', process.version);
console.log('');

// 2. التحقق من المسار الحالي
console.log('2️⃣ المسار الحالي:');
console.log('   ', __dirname);
console.log('');

// 3. التحقق من مجلد uploads
console.log('3️⃣ فحص مجلد uploads:');
const uploadDir = path.join(__dirname, 'uploads', 'support-attachments');
console.log('   المسار:', uploadDir);
console.log('   موجود؟', fs.existsSync(uploadDir));

if (!fs.existsSync(uploadDir)) {
    console.log('   ⚠️ المجلد غير موجود! محاولة إنشائه...');
    try {
        fs.mkdirSync(uploadDir, { recursive: true });
        console.log('   ✅ تم إنشاء المجلد بنجاح');
    } catch (error) {
        console.log('   ❌ فشل إنشاء المجلد:', error.message);
    }
}
console.log('');

// 4. التحقق من صلاحيات الكتابة
console.log('4️⃣ فحص صلاحيات الكتابة:');
const testFile = path.join(uploadDir, 'test-write.txt');
try {
    fs.writeFileSync(testFile, 'test');
    console.log('   ✅ يمكن الكتابة على المجلد');
    fs.unlinkSync(testFile);
} catch (error) {
    console.log('   ❌ لا يمكن الكتابة على المجلد:', error.message);
}
console.log('');

// 5. التحقق من الـ dependencies
console.log('5️⃣ فحص الـ Dependencies:');
const requiredPackages = ['express', 'multer', 'nodemailer', 'ejs'];
requiredPackages.forEach(pkg => {
    try {
        require.resolve(pkg);
        console.log(`   ✅ ${pkg} مثبت`);
    } catch (error) {
        console.log(`   ❌ ${pkg} غير مثبت`);
    }
});
console.log('');

// 6. التحقق من متغيرات البيئة
console.log('6️⃣ متغيرات البيئة:');
console.log('   NODE_ENV:', process.env.NODE_ENV || 'غير محدد');
console.log('   PORT:', process.env.PORT || 'غير محدد');
console.log('');

// 7. قائمة الملفات في المجلد الرئيسي
console.log('7️⃣ الملفات في المجلد الرئيسي:');
try {
    const files = fs.readdirSync(__dirname);
    files.forEach(file => {
        const isDir = fs.statSync(path.join(__dirname, file)).isDirectory();
        console.log(`   ${isDir ? '📁' : '📄'} ${file}`);
    });
} catch (error) {
    console.log('   ❌ فشل قراءة الملفات:', error.message);
}
console.log('');

// 8. التحقق من الـ views
console.log('8️⃣ فحص views/support-email.ejs:');
const viewFile = path.join(__dirname, 'views', 'support-email.ejs');
console.log('   المسار:', viewFile);
console.log('   موجود؟', fs.existsSync(viewFile) ? '✅' : '❌');
console.log('');

console.log('✅ انتهى الفحص!');
