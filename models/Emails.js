const db = require("./index")
const emailService = require("../services/email-service")


const Emails = db.sequelize.define('emalis',{
    type: db.DataTypes.STRING,
    firstName: db.DataTypes.STRING,
    secondName: db.DataTypes.STRING,
    email: db.DataTypes.STRING,
    addInfo: db.DataTypes.STRING(1000)
})


//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});



// get all emails
exports.getAllEmalis = ()=>{
    return new Promise(async(resolve,reject)=>{
        try{
            let allEmails = await Emails.findAll()
            for (let i = 0; i < allEmails.length; i++) {
                let dateFormat = allEmails[i].updatedAt.toLocaleDateString('ar-ly',{ weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric'})
                allEmails[i].setDataValue('updatedAt',dateFormat)
            }
            resolve(allEmails)
        }catch(err){
            reject(err)
        }
    })
}

// create a new pkg
exports.createEmails = (data)=>{
    return new Promise((resolve,reject)=>{
        Emails.create({
            type: data.type,
            firstName: data.firstName,
            secondName: data.secondName,
            email: data.email,
            addInfo: data.addInfo
        }).then(result => {
            // إرسال إيميل إشعار بعد حفظ الرسالة بنجاح
            emailService.sendNewMessageNotification(data)
                .then(() => {
                    console.log('تم إرسال إشعار الإيميل بنجاح');
                })
                .catch(emailError => {
                    console.error('فشل إرسال إشعار الإيميل:', emailError);
                    // لا نرفض الوعد هنا لأن الرسالة تم حفظها بنجاح
                });
            
            resolve('شكرا لمراسلتنا سيتم التواصل معك لاحقا')
        }).catch(err => reject(err))
    })
}


// delete Email
exports.deleteEmail = (id)=>{
    return new Promise((resolve,reject)=>{
        Emails.destroy({
            where: {id: id}
        }).then(res => resolve(res))
        .catch(err => reject(err))
    })
}

// delete many emails
exports.deleteManyEmails = (emailsIds)=>{
    console.log(emailsIds)
    return new Promise((resolve,reject)=>{
        Emails.destroy({where: {id: [...emailsIds]}})
        .then(res => resolve("email has been deleted"))
        .catch(err => reject(err))
    })
}