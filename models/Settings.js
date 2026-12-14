const { getAllAgents } = require("./Settings/agents");
const { getGeneral } = require("./Settings/General");
const { getAllphoneNums } = require("./Settings/phoneNums");
const { getAllPkgType } = require("./Settings/PkgTypes");
const { getAllzones } = require("./Settings/zones");




module.exports = () => {
    return new Promise(async(resolve,reject)=>{
        try{
            const general = await getGeneral() || {}
            const settings = {
                pkgTypes : await getAllPkgType(),
                phoneNums : await getAllphoneNums(),
                zoneAreas: await getAllzones(),
                agents: await getAllAgents(),
                facePage : general.facePage,
                whatsApp: general.whatsApp,
                viber: general.viber,
                email: general.email
            }
            resolve(settings)
        }catch(err){
            reject(err)
        }
    })
}