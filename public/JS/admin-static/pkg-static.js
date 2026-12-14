// add new package 
let addNewPkg = document.querySelector('.section.packges #add')
let pkgDisable = document.querySelector('.section.packges .disabled')
let addPkgForm = document.querySelector('.section.packges .add-pkg-form')
let cancleAddPkg = document.querySelector('.section.packges .add-pkg-form .cancle-btn')
let confrmAddPkg = document.querySelector('.section.packges .add-pkg-form .confirm-add-btn')


addNewPkg.addEventListener('click',()=>{
    showForms(pkgDisable,addPkgForm)
})
cancleAddPkg.addEventListener('click',()=>{
    removeForms(pkgDisable,addPkgForm)
    addPkgForm.querySelectorAll('span').forEach(el => el.remove())
    addPkgForm.querySelectorAll('input')[0].removeAttribute('style')
    addPkgForm.querySelectorAll('input')[1].removeAttribute('style')
})
confrmAddPkg.addEventListener('click',()=>{
    let pkgInputs = document.querySelectorAll('.packges .add-pkg-form input')
    let pkgType = document.querySelector('.packges .add-pkg-form select')
    let package = {
        name: pkgInputs[0].value,
        price: pkgInputs[1].value,
        speed: pkgInputs[2].value,
        capacity: pkgInputs[3].value,
        bonasGiga: pkgInputs[4].value,
        lifeTime: pkgInputs[5].value,
        freeTime: pkgInputs[6].value,
        type: pkgType.options[pkgType.selectedIndex].value
    }
    const option ={
    method:'post',
    headers:{
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(package)
    }
    if(package.name && package.price){
        fetch('/admin/add-pkg',option)
        .then(result => result.json())
        .then((result) => {
            if(result.state === "done"){
                window.location.reload()
            }else{
                console.log(result)
            }
        }).catch((err)=>{
            console.log(err)
        })
    }else{
        if(!pkgInputs[0].value){
            pkgInputs[0].style.border = '1px solid red'
            if(!addPkgForm.querySelector('#pkg-name-add')){
                let err = errSpan()
                err.innerHTML = 'الرجاء إدخال الاسم'
                err.id = 'pkg-name-add'
                pkgInputs[0].after(err)
            }
            pkgInputs[0].addEventListener('input',(e)=>{
                if(addPkgForm.querySelector('#pkg-name-add')){
                    addPkgForm.querySelector('#pkg-name-add').remove()
                }
                e.target.removeAttribute('style')
            })
        }else{
            pkgInputs[1].style.border = '1px solid red'
            if(!addPkgForm.querySelector('#pkg-price-add')){
                let err = errSpan()
                err.id = 'pkg-price-add'
                err.innerHTML = 'الرجاء إدخال السعر'
                pkgInputs[1].after(err)
            }
            pkgInputs[1].addEventListener('input',(e)=>{
                if(addPkgForm.querySelector('#pkg-price-add')){
                    addPkgForm.querySelector('#pkg-price-add').remove()
                }
                e.target.removeAttribute('style')
            })
        }
    }
})


// delete pkg
let deletePkg = document.querySelectorAll('.section.packges .card #delete')
let cancleDeletePkg = document.querySelector('.section.packges .form-delete #cancle-btn')
let confrmDeletePkg = document.querySelector('.section.packges .form-delete #delete-btn')
let deletePkgForm = document.querySelector('.section.packges .form-delete')

cancleDeletePkg.addEventListener('click',()=>{
    removeForms(pkgDisable,deletePkgForm)
})
let deletePkgId
for (let i = 0; i < deletePkg.length; i++) {
    deletePkg[i].addEventListener('click',()=>{
        showForms(pkgDisable,deletePkgForm)
        deletePkgId = deletePkg[i].parentNode.id
    })
}
confrmDeletePkg.addEventListener('click',()=>{
    const option ={
        method:'post',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({deletePkgId})
    }
    fetch('/admin/delete-pkg',option)
    .then((result)=>{
        window.location.reload()
        console.log(result.json())
    })
    .catch((err)=>{console.log(err)})
})


// edit pkg
let editPkg = document.querySelectorAll('.section.packges .card #edit')
let editPkgForm = document.querySelector('.section.packges .edit-pkg-form')
let editedId



//show edit options
for (let i = 0; i < editPkg.length; i++) {
    editPkg[i].addEventListener('click',()=>{
        let inputs = editPkgForm.querySelectorAll('input')
        let options = editPkgForm.querySelectorAll('select option')
        let props = editPkg[i].parentNode.querySelectorAll (".prop")
        editedId = editPkg[i].parentElement.id

        options.forEach((option)=>{
            if(editPkg[i].parentElement.getAttribute("type") === option.value){
                option.selected = true
            }
        })

        inputs.forEach((input)=>{
            input.value = ""
            props.forEach((prop)=>{
                if(prop.classList.contains(input.name)){
                    input.value = prop.querySelector(".value").innerHTML
                }
            })
        })
        showForms(pkgDisable,editPkgForm)
    })
}
//cancle edit
editPkgForm.querySelector(".cancle-btn").addEventListener('click',()=>{
    removeForms(pkgDisable,editPkgForm)
    editPkgForm.querySelectorAll('span').forEach(el => el.remove())
    editPkgForm.querySelectorAll('input')[0].removeAttribute('style')
    editPkgForm.querySelectorAll('input')[1].removeAttribute('style')
})

//confirm edit
editPkgForm.querySelector(".confirm-edit-btn").addEventListener('click',()=>{
    let inputs = editPkgForm.querySelectorAll('input')
    let select = editPkgForm.querySelector('select')
    let editCard = {}
    inputs.forEach((input)=>{
        editCard[input.name] = input.value
    })
    editCard.type = select.options[select.selectedIndex].value
    editCard.id = editedId
    //send to server
    const option ={
        method:'post',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(editCard)
    }
    if(editCard.name && editCard.price){
        fetch('/admin/edit-pkg',option)
        .then((result)=> {
            window.location.reload()
        }).catch(err => console.log(err))
    }else{
        if(!inputs[0].value){
            inputs[0].style.border = '1px solid red'
            if(!editPkgForm.querySelector('#pkg-name-err')){
                let err = errSpan()
                err.id = 'pkg-name-err'
                err.innerHTML = 'الرجاء إدخال الاسم'
                inputs[0].after(err)
            }
            inputs[0].addEventListener('input',(e)=>{
                if(editPkgForm.querySelector('#pkg-name-err')){
                    editPkgForm.querySelector('#pkg-name-err').remove()
                }
                e.target.removeAttribute('style')
            })
        }else if(inputs[1]){
            inputs[1].style.border = '1px solid red'
            if(!editPkgForm.querySelector('#price-err')){
                let err = errSpan()
                err.id = 'price-err'
                err.innerHTML = 'الرجاء إدخال السعر'
                inputs[1].after(err)
            }
            inputs[1].addEventListener('input',(e)=>{
                if(editPkgForm.querySelector('#price-err')){
                    editPkgForm.querySelector('#price-err').remove()
                }
                e.target.removeAttribute('style')
            })
        }
    }
})

// cancle
pkgDisable.addEventListener('click',()=>{
    removeForms(pkgDisable,addPkgForm,editPkgForm,deletePkgForm)
    addPkgForm.querySelectorAll('span').forEach(el => el.remove())
    editPkgForm.querySelectorAll('span').forEach(el => el.remove())
    editPkgForm.querySelectorAll('input')[0].removeAttribute('style')
    editPkgForm.querySelectorAll('input')[1].removeAttribute('style')
    addPkgForm.querySelectorAll('input')[0].removeAttribute('style')
    addPkgForm.querySelectorAll('input')[1].removeAttribute('style')
})


// filter pkg by type
const FILTERTYPE = {
    filter: document.querySelector('#packges #filter'),
    data: document.querySelectorAll('#packges .card.data')
}

FILTERTYPE.filter.addEventListener('change',()=>{
    let value = FILTERTYPE.filter.options[FILTERTYPE.filter.selectedIndex].value
    FILTERTYPE.data.forEach((el)=>{
        if(value ==='all'){
            el.style.display = 'flex'
        }else{
            if(value !== el.getAttribute('type')){
                el.style.display = 'none'
            }else{
                el.style.display = 'flex'
            }
        }
    })
})
