

// mysql imports
const userModule = require("../models/User")
const pkgMondule = require('../models/Pkgs')
const emalisModels = require('../models/Emails')
const slideModels = require('../models/Slides')
const settingsModels = require('../models/Settings')
const fs = require('fs')


exports.getLogin = (req,res) =>{
    if(req.session.userId){
        res.redirect('/admin')
    }else{
        res.render("login")
    }
}

// login subnet
exports.postLogin = (req,res) =>{
        //check user in db
        userModule.getUser(req.body).then((userId)=>{
            req.session.userId = userId
            req.session.save((err)=>{
                if(err){
                    res.json(err)
                }else{
                    userModule.setSession(req.sessionID,userId).then((reault)=>
                        res.json('done')
                    ).catch(err => res.json(err))
                }
            })
        }).catch((err)=>{
            res.json(err)
        })
}

//if the user is already in
exports.isLogedin = (req,res,next)=>{
    if(req.session.userId){
        next()
    }else{
        res.redirect('/admin/login')
    }
}
exports.isUser = (req,res,next)=>{
    if(req.session.userId){
        next()
    }else{
        res.status(404).send({
        'result':'done',
        'state':'done',
        'msg': 'نأسف لست مخولا للدخول'
        })
    }
}
exports.isAdmin = (req,res,next)=>{
    if(req.session.userId){
        userModule.getUserById(req.session.userId).then(user =>{
            if(user.power === 'admin'){
                next()
            }else{
                res.status(404).send({
                    'result':'done',
                    'state':'done',
                    'msg': 'نأسف لست مخولا للدخول'
                })
            }
        }).catch(err => res.send(err))
    }else{
        res.status(404).send({
            'result':'done',
            'state':'done',
            'msg': 'نأسف لست مخولا للدخول'
        })
    }
}

exports.getAdmin = async (req,res) =>{
    try{
        let users = await userModule.getAllUsers() || []
        let pkgs = await pkgMondule.getAllPkg() || []
        let emails = await emalisModels.getAllEmalis() || []
        let slides = await slideModels.getAllSlides() || []
        let settings = await settingsModels() || []
        let currentUser = users.find(el=> el.id === req.session.userId) || {}
        res.render("admin",{
            users,
            pkgs,
            emails,
            slides,
            settings,
            currentUser
        })
    }catch (err){
        console.log(err)
    }
}


//logout
exports.logout =(req,res) =>{
    req.session.destroy((err)=>{
        if(err){
            res.send(err)
        }else{
            res.redirect('/admin')
        }
    })
}


// add user
exports.addUser = async(req,res) =>{
    let isExist = false
    let users = await userModule.getAllUsers()
    users.forEach(el =>{
        if(req.body.username === el.username){
            isExist = true
        }
    })
    if(!isExist){
        userModule.createUser(req.body)
        .then((result)=> {
            res.send({'state': "done"})})
        .catch(err =>{
            res.send(err)
        })
    }else{
        res.send({ "state": 'هذا المستخدم موجد مسبقا'})
    }
}


//delete user
exports.deleteUser = async(req,res) =>{
    const id = req.body.deletedUserId
    try{
        // get user session
        const user = await userModule.getUserById(id)
        // delete the user
        const result = await userModule.deleteUser(id)
        // delete user session
        req.sessionStore.destroy(user.sessionId,err => {
            if(err){
                res.json(err)
            }
            res.json(result)
        })
    }catch(err){
        res.json(err)
    }
}

//edit user
exports.editUser = async (req,res) =>{
    let isExist = false
    let allUser = await userModule.getAllUsers() || []
    allUser.forEach(el => {
        if(req.body.username === el.username && req.body.id != el.id){
            isExist = true
        }
    })
    if(!isExist){
        userModule.updateUser(req.body).then((result)=>{
            res.send({'result':'done'})
        }).catch((err)=>{
            res.send(err)
        })
    }else{
        res.send({'result':'هذا المستخدم موجد مسبقا'})
    }
}


// add package
exports.addpkg = async (req,res) =>{
    let isExist = false
    if(!isExist){
        pkgMondule.createPkg(req.body).then(()=>{
            res.status(200).send({ "state": 'done'})
        }).catch((err)=>{
            res.send({'err':err})
        })
    }else{
        res.send({ "err": 'this user is already exist'})
    }
}

//delete pkg
exports.deletePkg = (req,res) =>{
    pkgMondule.deletePkg(req.body.deletePkgId).then((result)=>{
        res.send({'state': result})
    }).catch((err)=>{
        res.send(err)
    })
}

//edit pkg
exports.editPkg = (req,res) =>{
    pkgMondule.updatePkg(req.body).then((result)=>{
        res.send(result)
    }).catch((err)=>{
        res.send(err)
    })
}

//add slide
exports.addSlide = (req,res)=>{
    const data = {
        name: req.body.name,
        path: req.file.filename
    }
    slideModels.createSlide(data).then((reault)=>{
        res.send({'message' : 'done'})
    }).catch(err=> res.send(err))
}

//delete slide
exports.deleteSlide = (req,res)=>{
    slideModels.deleteSlide(req.body.id).then((result)=>{
        fs.unlinkSync(`./Slides/${req.body.name}`)
        res.send.status(200)
    }).catch((err)=>{
        res.send(err)
    })
}

//edit slide
exports.editSlide = (req,res) =>{
    let data = {}
    if(req.file){
        fs.unlinkSync(`./Slides/${req.body.path}`)
        data ={
            id: req.body.id,
            name: req.body.name,
            path: req.file.filename
        }
    }else{
        data = {
            id: req.body.id,
            name: req.body.name,
            path: req.body.path
        }
    }
    slideModels.updateSlide(data).then((result)=>{
        res.send(result)
    }).catch((err)=>{
        res.send(err)
    })
}

//delete emails
exports.deleteEmail = (req,res)=>{
    if(req.body.id){
        emalisModels.deleteEmail(req.body.id).then((r)=>{
            res.send({'res': r})
        }).catch(err => res.send(err))
    }else{
        emalisModels.deleteManyEmails(req.body).then((r)=>{
            res.json(r)
        }).catch(err => res.json(err))
    }
}
