

let addUser = document.querySelector(".users #add")
let disable = document.querySelector(".users .disabled")
let addUserForm = document.querySelector(".users .form-add")
let cancleAddBtn = document.querySelector(".users .form-add #cancle-btn")
let UserErrMsg = document.querySelector('#users .err-msg')

// show add form 
addUser.addEventListener('click',()=>{
    showForms(disable,addUserForm)
})
cancleAddBtn.addEventListener('click',()=>{
    removeForms(disable,addUserForm)
    addUserForm.querySelectorAll('input').forEach(input=>{
        input.removeAttribute('style')
        input.value = ''
    })
    addUserForm.querySelectorAll('span').forEach(el => el.remove())
})

// add a new user
let postUser = document.querySelector(".users .form-add #Add-btn")

// confirm add
postUser.addEventListener('click' ,()=>{
    let Userinputs = document.querySelectorAll('.users .form-add input')
    let powerState = document.querySelector('.users .form-add select')
    let username = Userinputs[0].value
    let password = Userinputs[1].value
    let power = powerState.options[powerState.selectedIndex].value
    let person = {username,password,power}
    const option ={
    method:'post',
    headers:{
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(person)
    }
    if(person.username && person.password){
        if(!addUserForm.querySelector('#exist-user-add')){
            fetch('/admin/add-user',option)
            .then(result => result.json())
            .then((result) => {
                if(result.state === "done"){
                    window.location.reload()
                    console.log(result.state)
                }else{
                    // user is exist
                    Userinputs[0].style.border = '1px solid red'
                    let err = errSpan()
                    err.innerHTML = result.state
                    err.id = 'exist-user-add'
                    Userinputs[0].after(err)
                    Userinputs[0].addEventListener('input',(e)=>{
                        if(addUserForm.querySelector('#exist-user-add')){
                            addUserForm.querySelector('#exist-user-add').remove()
                        }
                        e.target.removeAttribute('style')
                    })
                }
            }).catch((err)=>{
                console.log(err)
            })
        }
    }else{
        if(!Userinputs[0].value){
            Userinputs[0].style.border = '1px solid red'
            if(!addUserForm.querySelector('#user-add-name')){
                let err = errSpan()
                err.innerHTML = 'الرجاء إدخال الاسم'
                err.id = 'user-add-name'
                Userinputs[0].after(err)
            }
            Userinputs[0].addEventListener('input',(e)=>{
                if(addUserForm.querySelector('#user-add-name')){
                    addUserForm.querySelector('#user-add-name').remove()
                }
                e.target.removeAttribute('style')
            })
        }else{
            Userinputs[1].style.border = '1px solid red'
            if(!addUserForm.querySelector('#user-password')){
                let err = errSpan()
                err.innerHTML = 'الرجاء إدخال الرقم السري'
                err.id = 'user-password'
                Userinputs[1].after(err)
            }
            Userinputs[1].addEventListener('input',(e)=>{
                if(addUserForm.querySelector('#user-password')){
                    addUserForm.querySelector('#user-password').remove()
                }
                e.target.removeAttribute('style')
            })
        }
    }
})


//delete user
let deletebtns = document.querySelectorAll(".users .data .delete")
let deleteUserForm = document.querySelector(".users .form-delete")
let cancleDeleteUser = document.querySelector(".users .form-delete .btns #cancle-btn")
let confirmDeleteUser = document.querySelector(".users .form-delete .btns #delete-btn")

let deletedUserId 
for (let i = 0; i < deletebtns.length; i++) {
    deletebtns[i].addEventListener('click',()=>{
        showForms(disable,deleteUserForm)
        deletedUserId = deletebtns[i].parentNode.id
    })
}

cancleDeleteUser.addEventListener('click',()=>{
    removeForms(disable,deleteUserForm)
})
confirmDeleteUser.addEventListener('click',()=>{
    const option ={
    method:'post',
    headers:{
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({deletedUserId})
    }
    fetch('/admin/delete-user',option)
    .then((res)=>{window.location.reload()})
    .catch(()=>{})
})


// edit on user
let editbtns = document.querySelectorAll(".users .data .edit")
let editUserForm = document.querySelector(".users .form-edit")
let editUserInputs = document.querySelectorAll('.users .form-edit input')
let editpowerOption = document.querySelectorAll('.users .form-edit select option')
let editpowerSelect = document.querySelector('.users .form-edit select')
let cancleEditBtn = document.querySelector('.users .form-edit .btns .cancle-btn')
let confirmEditBtn = document.querySelector('.users .form-edit .btns .confirm-edit-btn')


let editUserData 
let editUserId
for (let i = 0; i < editbtns.length; i++) {
    editbtns[i].addEventListener('click',(e)=>{
        showForms(disable,editUserForm)
        editUserData = e.target.parentNode.querySelectorAll('li')
        editUserId = e.target.parentNode.id
        editUserInputs[0].value = editUserData[0].id
        editUserInputs[1].value = editUserData[1].id
        if(i  === 0){
            editpowerSelect.setAttribute('disabled',true)
            editpowerSelect.classList.add('locked')
        }else{
            editpowerSelect.removeAttribute('disabled')
            editpowerSelect.classList.remove('locked')
        }
        editpowerOption.forEach((el)=>{
            if(editUserData[2].getAttribute('data-id') === el.value){
                el.selected = true
            }
        })
    })
}

cancleEditBtn.addEventListener('click',()=>{
    removeForms(disable,editUserForm)
    editUserForm.querySelectorAll('span').forEach(el => el.remove())
    editUserForm.querySelectorAll('input')[0].removeAttribute('style')
    editUserForm.querySelectorAll('input')[1].removeAttribute('style')
})


confirmEditBtn.addEventListener('click',()=>{
    let newUserData = {
        id: editUserId,
        username: editUserInputs[0].value,
        password: editUserInputs[1].value,
        power: editpowerSelect.options[editpowerSelect.selectedIndex].value
    }
    const option ={
    method:'post',
    headers:{
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(newUserData)
    }
    if(newUserData.username && newUserData.password){
        if(!editUserForm.querySelector('#exist-user-edit')){
            fetch('/admin/edit-user',option).then(res => res.json())
            .then((res)=> {
                if(res.result === 'done'){
                    window.location.reload()
                }else{
                    // user is exist
                    editUserInputs[0].style.border = '1px solid red'
                    let err = errSpan()
                    err.innerHTML = res.result
                    err.id = 'exist-user-edit'
                    editUserInputs[0].after(err)
                    editUserInputs[0].addEventListener('input',(e)=>{
                        if(editUserForm.querySelector('#exist-user-edit')){
                            editUserForm.querySelector('#exist-user-edit').remove()
                        }
                        e.target.removeAttribute('style')
                    })
                }
            })
            .catch(err => console.log(err))
        }
    }else{
        if(!editUserInputs[0].value){
            editUserInputs[0].style.border = '1px solid red'
            if(!editUserForm.querySelector('#edit-user-name')){
                let err = errSpan()
                err.innerHTML = 'الرجاء إدخال الاسم'
                err.id = 'edit-user-name'
                editUserInputs[0].after(err)
            }
            editUserInputs[0].addEventListener('input',(e)=>{
                if(editUserForm.querySelector('#edit-user-name')){
                    editUserForm.querySelector('#edit-user-name').remove()
                }
                e.target.removeAttribute('style')
            })
        }else{
            editUserInputs[1].style.border = '1px solid red'
            if(!editUserForm.querySelector('#edit-pass')){
                let err = errSpan()
                err.innerHTML = 'الرجاء إدخال الرقم السري'
                err.id = 'edit-pass'
                editUserInputs[1].after(err)
            }
            editUserInputs[1].addEventListener('input',(e)=>{
                if(editUserForm.querySelector('#edit-pass')){
                    editUserForm.querySelector('#edit-pass').remove()
                }
                e.target.removeAttribute('style')
            })
        }
    }
})



disable.addEventListener('click',()=>{
    removeForms(disable,addUserForm,deleteUserForm,editUserForm)
    addUserForm.querySelectorAll('span').forEach(el => el.remove())
    editUserForm.querySelectorAll('span').forEach(el => el.remove())
    addUserForm.querySelectorAll('input').forEach(input=>{
        input.removeAttribute('style')
        input.value = ''
    })
    editUserForm.querySelectorAll('input').forEach(input=>input.removeAttribute('style'))
})

const NEWUSERS = {
    search: document.querySelector('#users .bar form input'),
    data: document.querySelectorAll('#users .data-container .data')
}

//search in users
NEWUSERS.search.addEventListener('input',(e)=>{
    NEWUSERS.data.forEach(el=>{
        let name = el.querySelector('.username').innerText
        let email = el.querySelector('.password').innerText
        let type = el.querySelector('.power').innerText
        el.style.display = 'none'
        if(name.includes(e.target.value)|| email.includes(e.target.value) || type.includes(e.target.value)){
            el.style.display = 'flex'
        }
    })
})