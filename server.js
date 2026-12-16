const express = require("express")
const bodyParser = require("body-parser")
const session = require("express-session")
const mysqlStoreSession = require('express-mysql-session')(session)
const dbConfig = require('./config/db-config')

const app = express()
const port = process.env.PORT || "5000"


const STORE = new mysqlStoreSession({
    host: dbConfig.host,
    user: dbConfig.username,
    password: dbConfig.password,
    database: dbConfig.database
})

exports.storeSession = STORE

app.use(session({
    secret: 'this is sado website sectet not allow any one to access this page ex...',
    saveUninitialized: false,
    resave: true,
    cookie: {
        maxAge: 1000*60*60*60*7
    },
    store: STORE
}))




// parse application/json
app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

app.use(express.static("public"))
app.use('/css',express.static(__dirname +"public/css"))
app.use('/images',express.static(__dirname + "public/images"))
app.use('/JS',express.static(__dirname + "public/JS"))

app.use('/Slides', express.static("Slides"))

app.set("views","./views")
app.set('view engine','ejs')

app.use(express.json())

const indexrouter = require("./routers/index-router")
const adminrouter = require("./routers/admin-router")
const supportrouter = require("./routers/support-router")

// Logging middleware للتشخيص
app.use((req, res, next) => {
    console.log(`📍 ${req.method} ${req.url}`);
    next();
});

app.use("/send-email-to-support", supportrouter)
app.use("/admin", adminrouter)
app.use("/", indexrouter)

app.use((req, res, next) => {
    res.status(404).render('404Page')
})

const sadoIp = '192.168.1.209'
const homeIp = '192.168.0.103'

app.listen(port,()=>{console.log(`server listen in port ${port}`)})