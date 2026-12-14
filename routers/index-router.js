const router = require("express").Router()
const indexController = require('../controllers/index-controller')

router.get("/",indexController.getHome)

router.post("/emails",indexController.postEmails)

module.exports = router