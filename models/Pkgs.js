const db = require("./index")


const Pkg = db.sequelize.define('pkg',{
    name: {
        type: db.DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: db.DataTypes.STRING,
        allowNull: false
    },
    speed: db.DataTypes.STRING,
    capacity: db.DataTypes.STRING,
    bonasGiga: db.DataTypes.STRING,
    lifeTime: db.DataTypes.STRING,
    freeTime: db.DataTypes.STRING,
    type: db.DataTypes.STRING
})


// Pkg.associations = module => {
//     Pkg.belongsTo(module.PkgType)
// }


//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});



// get all pkg
exports.getAllPkg = ()=>{
    return new Promise((resolve,reject)=>{
        Pkg.findAll()
        .then(allPkg => resolve(allPkg))
        .catch(err => reject(err))
    })
}

// create a new pkg
exports.createPkg = (data)=>{
    return new Promise((resolve,reject)=>{
        if(data.name && data.price){
            Pkg.create({
                name: data.name,
                price: data.price,
                speed: data.speed,
                capacity: data.capacity,
                bonasGiga: data.bonasGiga,
                lifeTime: data.lifeTime,
                freeTime: data.freeTime,
                type: data.type
            }).then(reault => {
                resolve(reault)
            }).catch(err => reject(err))
        }else{
            reject('يجب ادخال اسم الباقة و السعر')
        }
    })
}


// delete pkg
exports.deletePkg = (id)=>{
    return new Promise((resolve,reject)=>{
        Pkg.destroy({
            where: {id: id}
        }).then(res => resolve(res)).catch(err => reject(err))
    })
}

// update pkg
exports.updatePkg = (data)=>{
    return new Promise((resolve,reject)=>{
        Pkg.update({
            name: data.name,
            price: data.price,
            speed: data.speed,
            capacity: data.capacity,
            bonasGiga: data.bonasGiga,
            lifeTime: data.lifeTime,
            freeTime: data.freeTime,
            type: data.type
        },{
            where: {id: data.id}
        }).then(res => resolve(res)).catch(err => reject(err))
    })
}


// delete all Pkgs that contain a type
exports.deletePkgWithType = (type)=>{
    return new Promise((resolve,reject)=>{
        Pkg.destroy({
            where: {type: type}
        }).then(res => resolve(res)).catch(err => reject(err))
    })
}

// update pkg with type
exports.updatePkgWithType = (data)=>{
    return new Promise((resolve,reject)=>{
        Pkg.update({
            type: data.type
        },{
            where: {type: data.oldValue}
        }).then(res => resolve()).catch(err => reject(err))
    })
}