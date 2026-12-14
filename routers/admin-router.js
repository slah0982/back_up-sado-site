const router = require("express").Router()
const adminController = require("../controllers/admin-controller")
const settingsController = require("../controllers/settings-controller")
const multer = require('multer')

//multer settings
const storageSlide = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null,'Slides')
    },
    filename: (req,file,cb)=>{
        cb(null,Date.now() + '-' + file.originalname)
    }
})
const uploadSlide = multer({storage: storageSlide})



router.get("/",adminController.isLogedin,adminController.getAdmin)
router.get("/login",adminController.getLogin)
router.all("/logout",adminController.logout)

// user posts
router.post("/add-user",adminController.isAdmin,adminController.addUser)
router.post("/delete-user",adminController.isAdmin,adminController.deleteUser)
router.post("/edit-user",adminController.isAdmin,adminController.editUser)

// packges posts
router.post("/add-pkg",adminController.isUser,adminController.addpkg)
router.post("/delete-pkg",adminController.isUser,adminController.deletePkg)
router.post("/edit-pkg",adminController.isUser,adminController.editPkg)


//slide posts
router.post("/upload-slide",adminController.isUser,uploadSlide.single('img'),adminController.addSlide)
router.post("/delete-slide",adminController.isUser,adminController.deleteSlide)
router.post("/edit-slide",adminController.isUser,uploadSlide.single('img'),adminController.editSlide)



//settings router
router.post('/pkg-types',adminController.isAdmin,settingsController.addPkgType)
router.delete('/pkg-types',adminController.isAdmin,settingsController.deletePkgType)
router.put('/pkg-types',adminController.isAdmin,settingsController.updatePkgType)

//areasZone
router.post('/area-zone',adminController.isAdmin,settingsController.postAreaZone)

//agent map
router.post('/edit-agents',adminController.isAdmin,settingsController.editAgentMap)

// edit contact
router.post('/edit-contact',adminController.isAdmin,settingsController.editContact)

// add phone number
router.post('/add-phone-num',adminController.isAdmin,settingsController.addPhoneNumber)

// edit phone number
router.put('/edit-phone-nums',adminController.isAdmin,settingsController.editphoneNumbers)


//emails
router.delete('/emails',adminController.isAdmin,adminController.deleteEmail)


//check login
router.post("/login",adminController.postLogin)


module.exports = router