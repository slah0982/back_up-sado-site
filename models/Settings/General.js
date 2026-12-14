const db = require("../index")


const General = db.sequelize.define('general',{
    facePage: db.DataTypes.STRING,
    whatsApp: db.DataTypes.STRING,
    viber: db.DataTypes.STRING,
    email: db.DataTypes.STRING
})




//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});



// get General
exports.getGeneral = ()=>{
    return new Promise((resolve,reject)=>{
        General.findOne()
        .then(allGeneral => resolve(allGeneral))
        .catch(err => reject(err))
    })
}




// update General
exports.updateGeneral = (data)=>{
    let myPromose 
    return new Promise(async(resolve,reject)=>{
        try{
            general = await General.findOne()
            if(general){
                general[data.name] = data.newValue
                myPromose = await general.save()
            }else{
                myPromose = await General.create({
                    facePage: 'sadoly09',
                    whatsApp: '218910415300',
                    viber: '218910415300',
                    email: 'mailto: info@btt.ly'
                })
            }
            resolve(myPromose)
        }catch(err){
            reject(err)
        }
    })
}