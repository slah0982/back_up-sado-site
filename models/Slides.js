
const db = require("./index")

const Slide = db.sequelize.define('slide',{
    name: db.DataTypes.STRING,
    path: db.DataTypes.STRING,
})


//create the table
db.sequelize.sync().then(() => {
}).catch((error) => {
    console.error('Unable to create table : ', error);
});


// get all slides
exports.getAllSlides = ()=>{
    return new Promise((resolve,reject)=>{
        Slide.findAll()
        .then(allslides => resolve(allslides))
        .catch(err => reject(err))
    })
}

// create a new Slide
exports.createSlide = (data)=>{
    return new Promise((resolve,reject)=>{
        Slide.create({
            name: data.name,
            path: data.path
        }).then(reault => {
            resolve(reault)
        }).catch(err => reject(err))
    })
}


// delete Slide
exports.deleteSlide = (id)=>{
    return new Promise((resolve,reject)=>{
        Slide.destroy({
            where: {id: id}
        })
        .then(res => resolve(res))
        .catch(err => reject(err))
    })
}

// update Slide
exports.updateSlide = (data)=>{
    return new Promise((resolve,reject)=>{
        Slide.update({
            name: data.name,
            path: data.path
        },{
            where: {id: data.id}
        })
        .then(res => resolve(res))
        .catch(err => reject(err))
    })
}