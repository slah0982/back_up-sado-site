const db = require("../index")


const phoneNums = db.sequelize.define('phonenum',{
    number: db.DataTypes.STRING
})




//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});



// get all phoneNums
exports.getAllphoneNums = ()=>{
    return new Promise((resolve,reject)=>{
        phoneNums.findAll()
        .then(allphoneNums => resolve(allphoneNums))
        .catch(err => reject(err))
    })
}

// create a new phoneNums
exports.createphoneNums = (data)=>{
    return new Promise((resolve,reject)=>{
        phoneNums.create({
            number: data.number,
        }).then(reault => {
            resolve(reault)
        }).catch(err => reject(err))
    })
}


// delete phoneNums
exports.deletephoneNums = (id)=>{
    return new Promise((resolve,reject)=>{
        phoneNums.destroy({
            where: {id: id}
        }).then(res => resolve(res)).catch(err => reject(err))
    })
}

// update phoneNums
exports.updatephoneNums = (data)=>{
    return new Promise((resolve,reject)=>{
        phoneNums.update({
            number: data.number,
        },{
            where: {id: data.id}
        }).then((result) => resolve(result)).catch(err => reject(err))
    })
}