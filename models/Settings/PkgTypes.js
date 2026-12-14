const db = require("../index")
const Pkg = require('../Pkgs')

const PkgType = db.sequelize.define('pkgtype',{
    type: db.DataTypes.STRING
})



//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});



// get all PkgType
exports.getAllPkgType = ()=>{
    return new Promise((resolve,reject)=>{
        PkgType.findAll()
        .then(allPkgType => resolve(allPkgType))
        .catch(err => reject(err))
    })
}

// create a new PkgType
exports.createPkgType = (type)=>{
    return new Promise((resolve,reject)=>{
        PkgType.create({
            type,
        }).then(reault => {
            resolve(reault)
        }).catch(err => reject(err))
    })
}


// delete PkgType
exports.deletePkgType = (type)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            await Pkg.deletePkgWithType(type)
            await PkgType.destroy({where: {type: type}})
            resolve()
        }catch(err){
            reject(err)
        }
    })
}

// update PkgType
exports.updatePkgType = (data)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            await PkgType.update({
                type: data.type,
            },{
                where: {id: data.id}
            })
            await Pkg.updatePkgWithType(data)
            resolve()
        }catch(err){
            reject(err)
        }
    })
}