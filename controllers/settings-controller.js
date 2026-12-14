const pkgType = require('../models/Settings/PkgTypes')
const phoneNum = require('../models/Settings/phoneNums')
const general = require('../models/Settings/General')
const zones = require('../models/Settings/zones')
const agents = require('../models/Settings/agents')




//add type
exports.addPkgType = async(req,res)=>{
    let isExist = false
    let valus = await pkgType.getAllPkgType() || []
    for (let i = 0; i < valus.length; i++) {
        if(valus[i].type === req.body.type){
            isExist = true
        }
    }
    if(!isExist){
        pkgType.createPkgType(req.body.type).then(result =>{
            res.send({'result': 'done'})
        }).catch(err => res.send(err))
    }else{
        res.send({'result': 'النوع موجود مسبقا'})
    }
}

//delete type 
exports.deletePkgType = (req,res)=>{
    pkgType.deletePkgType(req.body.data).then((result)=>{
        res.send({'state': result})
    }).catch(err =>{res.send(err)})
}

//update type
exports.updatePkgType = async (req,res)=>{
    pkgType.updatePkgType(req.body).then(result =>{
        res.send({'result': 'done'})
    }).catch(err => res.send(err))
}

// update area zone
exports.postAreaZone = (req,res)=>{
    zones.createzones(req.body).then((result)=>{
        res.send({'staut': result})
    }).catch(err => res.send(err))
}



//update contact
exports.editContact = (req,res)=>{
    general.updateGeneral(req.body).then(result =>{
        res.send({'data': 'done'})
    }).catch(err => res.send(err))
}

//add phone number
exports.addPhoneNumber = async (req,res)=>{
    let isExist = false
    let valus = await phoneNum.getAllphoneNums() || []
    for (let i = 0; i < valus.length; i++) {
        if(valus[i].number == req.body.number){
            isExist = true
        }
    }
    if(!isExist){
        phoneNum.createphoneNums(req.body).then(result =>{
            res.send({'result': 'done'})
        }).catch(err => res.send(err))
    }else{
        res.send({'result': 'الرقم موجود مسبقا'})
    }
}

// edit phones number
exports.editphoneNumbers = (req,res)=>{
    if(req.body.number){
        phoneNum.updatephoneNums(req.body)
        .then(result => res.send(result))
        .catch(err => res.send(err))
    }else{
        phoneNum.deletephoneNums(req.body.id)
        .then((reault) => res.send({'result': 'done'}))
        .catch(err => res.send(err))
    }
}

// edit agents map
exports.editAgentMap = (req,res)=>{
    agents.createAgents(req.body).then(result =>{
        res.json(result)
    }).catch(err => res.json(err))
}