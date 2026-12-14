const db = require("../index")


const zones = db.sequelize.define('zone',{
    zoneId: db.DataTypes.STRING,
    name: db.DataTypes.STRING,
    lat: db.DataTypes.STRING,
    lng: db.DataTypes.STRING,
    color: db.DataTypes.STRING,
    radius: db.DataTypes.STRING
})




//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});



// get all zones
exports.getAllzones = ()=>{
    return new Promise((resolve,reject)=>{
        zones.findAll()
        .then(allzones => resolve(allzones))
        .catch(err => reject(err))
    })
}

// update zones
exports.createzones = (data)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            let allZones = await zones.findAll()
            if(allZones){
                await zones.destroy({where: {}})
            }
            zones.bulkCreate(data).then(res =>{
                resolve(res)
            }).catch(err => reject(err))
        }catch(err){
            console.log(err)
            reject(err)
        }finally{
        }
    })
}
