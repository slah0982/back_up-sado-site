
// sql data
const emalisModels = require('../models/Emails')
const pkgModels = require('../models/Pkgs')
const settingsModels = require('../models/Settings')
const slidesModels = require('../models/Slides')

exports.getHome = async (req,res) => {
    try{
        const slides =  await slidesModels.getAllSlides() || []
        const settings = await settingsModels() || []
        const pkgs =  await pkgModels.getAllPkg() || []
        res.render("index",{
            slides,
            settings,
            pkgs
        })
    }catch(err){
        console.log(err)
    }
}

// vistor add an email
exports.postEmails = (req,res)=>{
    emalisModels.createEmails(req.body).then((result)=>{
        res.send({'result': result})
    }).catch(err => res.send(err))
}
