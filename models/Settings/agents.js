const db = require("../index")


const Agents = db.sequelize.define('agent',{
    agentId: db.DataTypes.STRING,
    name: db.DataTypes.STRING,
    lat: db.DataTypes.STRING,
    lng: db.DataTypes.STRING,
})




//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});



// get all Agents
exports.getAllAgents = ()=>{
    return new Promise((resolve,reject)=>{
        Agents.findAll()
        .then(allAgents => resolve(allAgents))
        .catch(err => reject(err))
    })
}

// create a new Agents
exports.createAgents = (data)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            let allAgents = await Agents.findAll()
            if(allAgents){
                await Agents.destroy({where: {}})
            }
            let res = await Agents.bulkCreate(data)
            resolve(res)
        }catch(err){
            reject(err)
        }
    })
}
