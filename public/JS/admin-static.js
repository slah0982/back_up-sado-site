
const currentUser = document.querySelector('body').getAttribute('data-power')

function errSpan(){
    let element
    element = document.createElement('span')
    element.style.color = 'red'
    element.style.fontWeight = 'bold'
    element.style.fontSize = 'small'
    return element
}

function showForms(...toShow){
    toShow.forEach((el)=>{
        el.classList.add('active')
    })
}

function addActive(data){
    data.forEach((el)=>{
        el.classList.add('active')
    })
}

function toggleActive(data){
    data.forEach((el)=>{
        el.classList.toggle('active')
    })
}

function removeForms(...toShow){
    toShow.forEach((el)=>{
        el.classList.remove('active')
    })
}
function myRequest(data,url,method){
    return new Promise((resolve,reject)=>{
        // send data
        fetch(url, {
            method: method,
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json'
            }
        }).then((res)=>{
            return res.json()
        })
        .then(res => resolve(res))
        .catch(err => {
            reject(err)
        })
    })
}

function chickInputs(inputs,errMsg){
    for (let input of inputs){
        if(!input.value){
            input.classList.add('denger')
            input.after('span',errMsg)
            return false
        }else{
            return true
        }
    }
}

function removeActive(data){
    data.forEach((el)=>{
        el.classList.remove('active')
    })
}

// show the protoflio
let protoflio = document.querySelector('header .proto')
protoflio.addEventListener('click',()=>{
    let accountsUl = document.querySelector('header .accounts')
    let nav = document.querySelector('header nav')
    accountsUl.classList.toggle('appear')
    nav.classList.toggle('appear')
})

// mode 
const convertMode = {
    mode: document.querySelectorAll('header .mode'),
    dark: document.querySelector('header .mode.dark'),
    light: document.querySelector('header .mode.light'),
    body: document.querySelector('body')
}


if(localStorage.getItem('darkMode') === null){
    localStorage.setItem('darkMode','false')
}else if(localStorage.getItem('darkMode')=== 'true'){
    convertMode.body.classList.add('dark-mode')
    toggleActive(convertMode.mode)
}

convertMode.mode.forEach((el)=>{
    el.addEventListener('click',()=>{
        if(convertMode.dark.classList.contains('active')){
            convertMode.body.classList.add('dark-mode')
            localStorage.setItem('darkMode','true')
        }else{
            convertMode.body.classList.remove('dark-mode')
            localStorage.setItem('darkMode','false')
        }
        toggleActive(convertMode.mode)
    })
})





// nav and sectons
let href = document.querySelectorAll('.container ul.nav li a')
let nav = document.querySelectorAll('.container ul.nav li')
let sections = document.querySelectorAll('.container .section')
let humMenu = document.querySelector('.hum-menu-cont .hum-menu')
let navCont = document.querySelector('.container ul.nav')


addActive([nav[0],sections[0]])


humMenu.addEventListener('click',()=>{
    toggleActive([humMenu,navCont])
})


for (let i = 0; i < nav.length; i++) {
    nav[i].addEventListener('click',()=>{
            removeActive(nav)
            removeActive(sections)
            nav[i].classList.add('active')
            sections[i].classList.add('active')
    })
    if( href[i].href === window.location.href){
        removeActive(nav)
        removeActive(sections)
        nav[i].classList.add('active')
        sections[i].classList.add('active')
    }
}


//logout
let logoutBtn = document.getElementById('logout')

logoutBtn.onclick = ()=>{
    const option ={
        method:'post',
        headers:{
            'Content-Type': 'application/json'
        }
    }
    fetch('/admin/logout',option).then(()=>{
        window.location.reload()
    }).catch((err)=> console.log(err))
}

// slides
const SLIDES = {
    //preview vars
    card: document.querySelectorAll('#slides .card'),
    prev: document.querySelector('#slides .sl-prev'),
    //CRUD oprations on slides vars
    add: document.querySelector('#slides .add'),
    changeForm: document.querySelector('#slides .form.add'),
    inputs: document.querySelectorAll('#slides .form.add input'),
    lableFile: document.querySelector('#slides .form.add .upload-file label'),
    disable: document.querySelector('#slides .disabled'),
    cancle: document.querySelector('#slides .form.add .cancle'),
    confirm: document.querySelector('#slides .form.add .confirm'),
    //delet vars
    delete: document.querySelector('#slides .sl-prev .delete'),
    formDelete: document.querySelector('#slides .form-delete'),
    //edit vars
    edit: document.querySelector('#slides .sl-prev .edit'),
    formEdit: document.querySelector('#slides .form.edit'),
    reset: ()=>{
        removeActive([SLIDES.changeForm,SLIDES.disable,SLIDES.prev,SLIDES.formDelete,SLIDES.formEdit])
        SLIDES.inputs.forEach((el)=>{
            el.value = null
        })
        SLIDES.lableFile.innerHTML = `
        <span>اقل طول: 545px</span>
        <span>اقل عرض: 1050px</span>
        `
    }
}



// show prev
SLIDES.card.forEach((el)=>{
    el.addEventListener('click',()=>{
        SLIDES.prev.querySelector('img').src =  el.querySelector('img').src
        SLIDES.prev.querySelector('h2').innerText =  el.querySelector('h2').innerText
        SLIDES.prev.id = el.id
        SLIDES.prev.setAttribute('link',el.getAttribute('link'))
        addActive([SLIDES.prev,SLIDES.disable])
    })
})  


// show add form
SLIDES.add.addEventListener('click',()=>{
    addActive([SLIDES.changeForm,SLIDES.disable])
})

// hide form and preve if exist
SLIDES.disable.addEventListener('click',()=>{
    SLIDES.reset()
})
SLIDES.cancle.addEventListener('click',(e)=>{
    e.preventDefault()
    SLIDES.reset()
})

//preview the image
SLIDES.inputs[0].addEventListener('change',(e)=>{
    let lable = SLIDES.lableFile
    lable.innerHTML = ""
    let img = document.createElement('img')
    lable.appendChild(img)
    let filereader = new FileReader()
    filereader.addEventListener('load',()=>{
        img.src = filereader.result
    })
    filereader.readAsDataURL(e.target.files[0])
})

//post slide
SLIDES.confirm.addEventListener('click',()=>{
    const formData = new FormData()
    formData.append('img', SLIDES.inputs[0].files[0])
    formData.append('name', SLIDES.inputs[1].value)
    if(SLIDES.inputs[0].files[0] && SLIDES.inputs[1].value){
        fetch('/admin/upload-slide', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(()=>{
            window.location.reload()
        })
        .catch(error => {
            console.error(error)
        })
    }
})

//delete slide
SLIDES.delete.addEventListener('click',(e)=>{
    removeActive([SLIDES.prev])
    addActive([SLIDES.formDelete,SLIDES.disable])
    //cancle delete
    SLIDES.formDelete.querySelector('#cancle-btn').addEventListener('click',()=>{
        SLIDES.reset()
    })
    //confirm delete
    SLIDES.formDelete.querySelector('#delete-btn').addEventListener('click',()=>{
        let deletedId = e.target.parentNode.id
        let imgName = e.target.parentNode.getAttribute('link')
        const data = {
            id: deletedId,
            name: imgName
        }
        fetch('/admin/delete-slide', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(()=>{
            window.location.reload()
        })
        .catch(error => {
            console.error(error)
        })
    })
})

//edit slide
SLIDES.edit.addEventListener('click',(e)=>{
    let img = SLIDES.formEdit.querySelector('label img')
    let inputs = SLIDES.formEdit.querySelectorAll('input')
    removeActive([SLIDES.prev])
    addActive([SLIDES.formEdit,SLIDES.disable])
    //assign current value to inputs
    img.src = e.target.parentElement.querySelector('img').src
    img.setAttribute('link',e.target.parentNode.getAttribute('link'))
    img.id = e.target.parentNode.id
    inputs[1].value = e.target.parentElement.querySelector('h2').innerText
    //assign a new img src to the input
    SLIDES.formEdit.querySelector('input[type=file]').addEventListener('change',(eFile)=>{
        let filereader = new FileReader()
        filereader.addEventListener('load',()=>{
            SLIDES.formEdit.querySelector('label img').src = filereader.result
        })
        filereader.readAsDataURL(eFile.target.files[0])
    })
    //cancle edit
    SLIDES.formEdit.querySelector('.cancle').addEventListener('click',(eCancle)=>{
        eCancle.preventDefault()
        SLIDES.reset()
    })
    //confirm edit
    SLIDES.formEdit.querySelector('.confirm').addEventListener('click',(eConfirm)=>{
        eConfirm.preventDefault()
        const formData = new FormData()
        formData.append('img', inputs[0].files[0])
        formData.append('name', inputs[1].value)
        formData.append('path', img.getAttribute('link'))
        formData.append('id', img.id)
        fetch('/admin/edit-slide', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(()=>{
            window.location.reload()
        })
        .catch(error => {
            console.error(error)
        })
    })
})


//emails
const EMAILS ={
    data: document.querySelectorAll('#emails .data-container .data'),
    detial: document.querySelector('#emails .email-datial'),
    back: document.querySelector('#emails .email-datial .back'),
    delForm: document.querySelector('#emails .form-delete'),
    disable: document.querySelector('#emails .disabled'),
    //search bar vars
    searchIn: document.querySelector('#emails .bar form input'),
    //delete many vars
    selectOptions: document.querySelector('#emails .bar .multi-options'),
    overLayData: document.querySelectorAll('#emails .data-container .data .over-lay'),
    dataListId: [],
    endMsg: document.querySelector('#emails .end-msg'),
}

EMAILS.data.forEach((el)=>{
    if(currentUser === 'admin'){
        // show options menu
        el.querySelector('.options').addEventListener('click',(e)=>{
            e.stopPropagation()
            let targetEl = el.querySelector('.options .menu')
            // remove all other menus
            EMAILS.data.forEach(element =>{
                let menu = element.querySelector('.options .menu')
                if(menu !== targetEl){
                    removeActive([menu])
                }
            })
            // show the target menu
            toggleActive([targetEl])
        })
        // cancle menu
        document.addEventListener('click',()=>{
            removeActive([el.querySelector('.options .menu')])
        })
        //delete email
        el.querySelector('.options .menu .delete').addEventListener('click',(e)=>{
            e.stopPropagation()
            let data = {
                id: el.id
            }
            addActive([EMAILS.delForm,EMAILS.disable])
             //cancle
            EMAILS.delForm.querySelector('#cancle-btn').addEventListener('click',()=>{
                removeActive([EMAILS.delForm,EMAILS.disable])
                data = false
            })
            EMAILS.disable.addEventListener('click',()=>{
                removeActive([EMAILS.delForm,EMAILS.disable])
                data = false
            })
            //confirm
            EMAILS.delForm.querySelector('#delete-btn').addEventListener('click',()=>{
                if(data){
                    myRequest(data,'/admin/emails','DELETE').then((res)=>{
                        window.location.reload()
                    }).catch(err => console.log(err))
                }
            })
        })
        //select item
        el.querySelector('.options .menu .select').addEventListener('click',()=>{
            el.classList.add('selected')
            EMAILS.dataListId.push(el.id)
            addActive([EMAILS.selectOptions,...EMAILS.overLayData])
        })
    }
    // show daital 
    el.addEventListener('click',()=>{
        EMAILS.detial.style.display = 'block'
        EMAILS.detial.querySelector('.data.name').innerText = el.querySelector('.name').innerText
        EMAILS.detial.querySelector('.data.email').innerText = el.querySelector('.email').innerText
        EMAILS.detial.querySelector('.data.type').innerText = el.querySelector('.type').innerText
        EMAILS.detial.querySelector('.data.addInfo').innerText = el.querySelector('.addInfo').innerText
        EMAILS.detial.querySelector('.data.date').innerText = el.getAttribute('data-date')
    })
})

// opration on emails
if(currentUser === 'admin'){
    // select other elements
    EMAILS.overLayData.forEach(el=>{
        el.addEventListener('click',(e)=>{
            e.stopPropagation()
            if(EMAILS.dataListId.includes(el.id)){
                el.parentElement.classList.remove('selected')
                let index = EMAILS.dataListId.indexOf(el.id)
                EMAILS.dataListId.splice(index,1)
                if(EMAILS.dataListId.length === 0){
                    removeActive([EMAILS.selectOptions,...EMAILS.overLayData])
                }
            }else{
                el.parentElement.classList.add('selected')
                EMAILS.dataListId.push(el.id)
            }
        })
    })
    // cancle sleceted
    EMAILS.selectOptions.querySelector('.cancle').addEventListener('click',()=>{
        EMAILS.dataListId = []
        EMAILS.overLayData.forEach(el=> el.parentElement.classList.remove('selected'))
        removeActive([EMAILS.selectOptions,...EMAILS.overLayData])
    })
    //select all
    EMAILS.selectOptions.querySelector('input[name="sleectAll"]').addEventListener('change',(e)=>{
        if(e.target.checked){
            EMAILS.overLayData.forEach(el=> {
                el.parentElement.classList.add('selected')
                addActive([el])
                EMAILS.dataListId.push(el.id)
            })
        }else{
            EMAILS.overLayData.forEach(el=> {
                el.parentElement.classList.remove('selected')
                removeActive([el])
                EMAILS.dataListId = []
            })
            removeActive([EMAILS.selectOptions])
        }
    })
    //delete selected items
    EMAILS.selectOptions.querySelector('.delete-many').addEventListener('click',()=>{
        addActive([EMAILS.delForm,EMAILS.disable])
        //cancle
        EMAILS.delForm.querySelector('#cancle-btn').addEventListener('click',()=>{
            removeActive([EMAILS.delForm,EMAILS.disable])
        })
        EMAILS.disable.addEventListener('click',()=>{
            removeActive([EMAILS.delForm,EMAILS.disable,EMAILS.endMsg])
        })
        //confirm
        EMAILS.delForm.querySelector('#delete-btn').addEventListener('click', async()=>{
            if(EMAILS.dataListId.length !== 0){
                const deletedList = EMAILS.dataListId
                let endText = ''
                try{
                    let res = await myRequest(deletedList,'/admin/emails','DELETE')
                    endText = res
                    deletedList.forEach((id) =>{
                        let element
                        EMAILS.data.forEach(el=>{
                            if(id === el.id){
                                element = el
                            }
                        })
                        element.remove()
                    })
                }catch(err){
                    endText = err
                }finally{
                    EMAILS.endMsg.innerText = endText
                    removeActive([EMAILS.delForm])
                    addActive([EMAILS.endMsg])
                    EMAILS.dataListId = []
                    deletedList.splice(0)
                    setTimeout(()=>{
                        removeActive([EMAILS.endMsg,EMAILS.disable])
                    },3000)
                    EMAILS.selectOptions.querySelector('.cancle').click()
                }
            }
        })
    })
}

// back from daital
EMAILS.back.addEventListener('click',()=>{
    EMAILS.detial.style.display = 'none'
})

// search bar email
EMAILS.searchIn.addEventListener('input',(e)=>{
    EMAILS.data.forEach(el=>{
        let name = el.querySelector('.name').innerText
        let email = el.querySelector('.email').innerText
        let type = el.querySelector('.type').innerText
        el.style.display = 'none'
        if(name.includes(e.target.value)|| email.includes(e.target.value) || type.includes(e.target.value)){
            el.style.display = 'flex'
        }
    })
})
