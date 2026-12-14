
function SettingErrSpan(){
    let element
    element = document.createElement('h5')
    element.style.color = 'red'
    element.style.display = 'block'
    element.style.fontSize = 'small'
    return element
}


// pkg type static
const PKGTYPE = {
    types: document.querySelectorAll('.widget.pkg-types .type-cont .li-type'),
    formDel: document.querySelector('.widget.pkg-types .form-delete'),
    formAdd: document.querySelector('.widget.pkg-types .form-add'),
    add: document.querySelector('.widget.pkg-types .add-type'),
    disable: document.querySelector('#setting .disabled'),
    reset: ()=>{
        removeActive([PKGTYPE.disable,PKGTYPE.formDel,PKGTYPE.formAdd])
        PKGTYPE.formAdd.querySelector('input').value = ''
    }
}


//add a new type
PKGTYPE.add.addEventListener('click',()=>{
    addActive([PKGTYPE.formAdd,PKGTYPE.disable])
    //cancle add
    PKGTYPE.formAdd.querySelector('.cancle').addEventListener('click',()=>{
    PKGTYPE.reset()
    })
    //confirm add
    PKGTYPE.formAdd.querySelector('.confirm').addEventListener('click',()=>{
        let input = PKGTYPE.formAdd.querySelector('input')
        let span = PKGTYPE.formAdd.querySelector('span')
        function resetInput(){
            let h5 = PKGTYPE.formAdd.querySelector('h5')
            removeActive([span])
            if(h5){
                h5.remove()
            }
            input.classList.remove('denger')
            input.removeAttribute('title')
        }
        input.addEventListener('input',()=>{
                resetInput()
            })
        if(!input.value){
            addActive([span])
            input.classList.add('denger')
            input.setAttribute('title','يجب ملء هذا الحقل')
        }else{
            const data = {
                type: input.value
            }
            myRequest(data,'/admin/pkg-types','POST').then((res)=>{
                if(res.result === 'done'){
                    window.location.reload()
                }else{
                    let errSpan = SettingErrSpan()
                    errSpan.innerText = res.result
                    addActive([errSpan])
                    input.after(errSpan)
                    input.classList.add('denger')
                }
            }).catch(err => console.log(err))
        }
    })
})


//edit and delete for each type
PKGTYPE.types.forEach((type)=>{
    type.addEventListener('click',(e)=>{
        let delet = type.querySelector('span.delete')
        let update = type.querySelector('span.edit')
        let selectedEl = type.querySelector('span.text').getAttribute('value')
        function reset(tp){
            tp.setAttribute('style',`transform: translateX(0);`)
            tp.removeAttribute('isClicked')
        }
        //show edit and delet
        PKGTYPE.types.forEach((el)=>{
            if(el !== type){
                reset(el)
            }
        })
        if(type.getAttribute('isClicked')){
            reset(type)
        }else{
            type.setAttribute('style','transform: translateX(-24%);')
            type.setAttribute('isClicked',true)
        }
        //delete
        delet.addEventListener('click',(childE)=>{
            childE.stopPropagation()
            addActive([PKGTYPE.formDel,PKGTYPE.disable])
            let confirm = PKGTYPE.formDel.querySelector('#confirm')
            let cancle = PKGTYPE.formDel.querySelector('#cancle')
            //cancle delete
            cancle.addEventListener('click',()=>{
                PKGTYPE.reset()
            })
            //confirm delete
            confirm.addEventListener('click',()=>{
                myRequest({data: selectedEl},'/admin/pkg-types','DELETE').then((res)=>{
                    window.location.reload()
                }).catch((err)=>{
                    console.log(err)
                })
            })
        })
        //update
        update.addEventListener('click',(childE)=>{
            childE.stopPropagation()
            reset(type)
            let form = type.querySelector('form.form-update')
            let input = form.querySelector('input')
            let confirm = form.querySelector('button.confirm')
            let cancle = form.querySelector('button.cancle')
            input.addEventListener('input',()=>{
                let empty = form.querySelector('h5.empty')
                let err = form.querySelector('h5.err')
                if(empty){
                    empty.remove()
                }
                if(err){
                    err.remove()
                }
                input.removeAttribute('style')
            })
            addActive([form])
            form.addEventListener('click',e => e.stopPropagation())
            input.focus()
            input.value = type.querySelector('span.text').innerText
            //cancle edit
            cancle.addEventListener('click',(e)=>{
                e.preventDefault()
                removeActive([form])
                let empty = form.querySelector('h5.empty')
                let err = form.querySelector('h5.err')
                if(empty){
                    empty.remove()
                }
                if(err){
                    err.remove()
                }
                input.removeAttribute('style')
            })
            // cofirm edit
            confirm.addEventListener('click',(e)=>{
                e.preventDefault()
                if(input.value){
                    const data = {
                        id: form.id,
                        type: input.value,
                        oldValue: type.querySelector('span.text').getAttribute('value')
                    }
                    myRequest(data,'/admin/pkg-types','PUT').then((res)=>{
                        window.location.reload()
                    }).catch(err => console.log(err))
                }else{
                    let errSpan = SettingErrSpan()
                    errSpan.classList.add('empty')
                    errSpan.innerText = 'يجب ملء الحقل'
                    input.after(errSpan)
                    input.style.borderColor = 'red'
                }
            })
        })
    })
})

//cancle 
PKGTYPE.disable.addEventListener('click',()=>{
    PKGTYPE.reset()
})

// contact widget
const CONTACTWIDGET = {
    form: document.querySelectorAll('.widget.contact ul.cont li form'),
    genralForms: document.querySelectorAll('.widget.contact ul.cont li form.general'),
    phoneForms: document.querySelectorAll('.widget.contact ul.cont li form.phone-numbers'),
    addNum: document.querySelector('.widget.contact ul.cont .add'),
    disable: document.querySelector('#setting .disabled'),
    addPhoneNum: document.querySelector('.widget.contact ul.cont .add-num'),
    phoneInput: document.querySelector('.widget.contact ul.cont .add-num input'),
    reset: ()=>{
        let err = document.querySelector('.widget.contact ul.cont .add-num .err')
        if(err){
            err.remove()
        }
        document.querySelector('.widget.contact ul.cont .add-num input').removeAttribute('style')
    }
}

//show add number
CONTACTWIDGET.addNum.addEventListener('click',()=>{
    addActive([CONTACTWIDGET.addPhoneNum,CONTACTWIDGET.disable])
})

//cancle
CONTACTWIDGET.addPhoneNum.querySelector('.cancle').addEventListener('click',(e)=>{
    e.preventDefault()
    removeActive([CONTACTWIDGET.addPhoneNum,CONTACTWIDGET.disable])
    CONTACTWIDGET.reset()
    CONTACTWIDGET.phoneInput.value = ''
})
CONTACTWIDGET.disable.addEventListener('click',()=>{
    removeActive([CONTACTWIDGET.addPhoneNum,CONTACTWIDGET.disable])
    CONTACTWIDGET.reset()
    CONTACTWIDGET.phoneInput.value = ''
})

//confirm add
CONTACTWIDGET.addPhoneNum.querySelector('.confirm').addEventListener('click',(e)=>{
    let input = CONTACTWIDGET.addPhoneNum.querySelector('input')
    input.addEventListener('input',()=> {
        input.removeAttribute('style')
        CONTACTWIDGET.reset()
    })
    if(input.value){
        let data = {
            number: input.value
        }
        myRequest(data,'/admin/add-phone-num','POST').then(res =>{
            if(res.result === 'done'){
                window.location.reload()
            }else{
                let errSpan = SettingErrSpan()
                errSpan.innerText = res.result
                input.after(errSpan)
                errSpan.style.width = '100%'
                errSpan.classList.add('err')
                input.style.borderColor = 'red'
                input.style.color = 'red'
            }
        }).catch(err => console.log(err))
    }
})

// confirm edit contants
CONTACTWIDGET.form.forEach(el=>{
    let input = el.querySelector('input')
    let confirm = el.querySelector('.confirm')
    confirm.style.display = 'none'
    let data = {}
    input.addEventListener('input',()=>{
        confirm.style.display = 'inline'
    })
    input.addEventListener('focusout',()=>{
        setTimeout(()=>{
            confirm.style.display = 'none'
        },1000)
    })
    confirm.addEventListener('click',()=>{
        if(input.name === 'phoneNums'){
            data = {
                name: input.name,
                number: input.value,
                id: input.id,
                index: input.getAttribute('index')
            }
            myRequest(data,'/admin/edit-phone-nums','PUT').then(res =>{
                window.location.reload()
            }).catch(err => console.log(err))
        }else{
            if(input.value){
                data = {
                    name: input.name,
                    newValue: input.value,
                    oldValue: input.getAttribute('data-old'),
                }
                myRequest(data,'/admin/edit-contact','POST').then(res =>{
                    window.location.reload()
                }).catch(err => console.log(err))
            }
        }
    })
})
