
const db = require("./index")


const User = db.sequelize.define('user',{
    username: {
        type: db.DataTypes.STRING,
        alowNull: false
    },
    password: {
        type: db.DataTypes.STRING,
        alowNull: false
    },
    power: {
        type: db.DataTypes.STRING,
        alowNull: false
    },
    sessionId: db.DataTypes.STRING
})


//create the table
db.sequelize.sync().then(() => {
    User.findAll().then(all =>{
        if(all.length === 0){
            User.create({
                username: 'ali',
                password: '456153870',
                power: 'admin'
            })
        }
    })
}).catch((error) => {
    console.error('Unable to create table : ', error);
});


// get all users
exports.getAllUsers = ()=>{
    return new Promise((resolve,reject)=>{
        User.findAll()
        .then(allUsers => resolve(allUsers))
        .catch(err => reject(err))
    })
}

// create a new user
exports.createUser = (data)=>{
    return new Promise((resolve,reject)=>{
        if(data.username && data.password){
            User.create({
                username: data.username,
                password: data.password,
                power: data.power
            }).then(reault => {
                resolve(reault)
            }).catch(err => reject(err))
        }else{
            reject('يجب ادخال اسم المستخدم و كلمة المرور')
        }
    })
}


// delete user
exports.deleteUser = (id)=>{
    return new Promise((resolve,reject)=>{
        User.destroy({
            where: {id: id}
        }).then(res => resolve(res)).catch(err => reject(err))
    })
}

// update user
exports.updateUser = (data)=>{
    return new Promise((resolve,reject)=>{
        User.update({
            username: data.username,
            password: data.password,
            power: data.power
        },{
            where: {id: data.id}
        }).then(res => resolve(res)).catch(err => reject(err))
    })
}

// get a user
exports.getUser = (data)=>{
    return new Promise((resolve,reject)=>{
        User.findOne({
            where:{username: data.username}
        })
        .then(user => {
            if(!user){
                reject(0)
            }else{
                if(user.password === data.password){
                    resolve(user.id)
                }else{
                    reject(1)
                }
            }
        })
        .catch(err => reject(err))
    })
}


// get a userBy id
exports.getUserById = (id)=>{
    return new Promise((resolve,reject)=>{
        User.findOne({
            where:{id: id}
        })
        .then(user => {
            if(!user){
                reject(null)
            }else{
                resolve(user)
            }
        })
        .catch(err => reject(err))
    })
}

// seve session in db
exports.setSession = (sessionID,userId)=>{
    return new Promise((resolve,reject)=>{
        User.update({
            sessionId: sessionID
        },{
            where: {id: userId}
        }).then(res => resolve(res)).catch(err => reject(err))
    })
}