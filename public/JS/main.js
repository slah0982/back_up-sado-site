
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
function removeActive(data){
    data.forEach((el)=>{
        el.classList.remove('active')
    })
}

function toggleActive(...arr){
    arr.forEach((el)=>{
        el.classList.toggle('active')
    })
}

function addActive(arr){
    arr.forEach((el)=>{
        el.classList.add('active')
    })
}

function navSwitching(nav,body){
    nav.forEach((el , index) => {
        el.onclick = () => {
            removeActive(nav)
            removeActive(body)
            el.classList.add("active");
            body[index].classList.add("active");
        }
    });
}

const errConMsg = 'حدث خطأ في الاتصال الرجاء التحقق من الاتصال'


// switching dark and light mode
const MODE = {
    mode: document.querySelectorAll('header .mode'),
    dark: document.querySelector('header .mode#dark'),
    light: document.querySelector('header .mode#light'),
    body: document.querySelector('body')
}

MODE.mode.forEach((el)=>{
    el.addEventListener('click',()=>{
        removeActive(MODE.mode)
        MODE.body.classList.toggle('dark-mode')
        
        if(MODE.body.classList.contains('dark-mode')){
            MODE.light.classList.add('active')
        }else{
            MODE.dark.classList.add('active')
        }
    })
})

// mobile screen header
const HEADER = {
    header: document.querySelector('header'),
    humMenu: document.querySelector('header .hum-menu'),
    humOverlay: document.querySelector('header .hum-menu .hum-overlay'),
    humSpans: document.querySelectorAll('header .hum-menu span'),
    nav: document.querySelector('header nav'),
    accounts: document.querySelector('header .accounts'),
    mobileNav: []
}

HEADER.mobileNav = [HEADER.nav,HEADER.accounts]
HEADER.mobileNav.forEach(el=>{
    el.addEventListener('click',(e)=>{
        e.stopPropagation()
    })
})


HEADER.humOverlay.addEventListener('click',(e)=>{
    e.stopPropagation()
    toggleActive(HEADER.accounts,HEADER.humMenu,HEADER.nav,...HEADER.humSpans)
})

document.onclick = (e)=>{
    if(e.target !== HEADER.header){
        removeActive([HEADER.accounts,HEADER.humMenu,HEADER.nav,...HEADER.humSpans])
    }
}


// switching between diffrent slides in landing part
const LANDING = {
    points: document.querySelectorAll('.landing .points i'),
    slides: document.querySelectorAll('.landing .slide'),
    slData: document.querySelectorAll('.landing .slide.sl-data'),
    rightArr: []
}

LANDING.slides.forEach((el,i)=>{
    LANDING.rightArr.push(i*100)
})

LANDING.slData.forEach((el,i)=>{
    el.setAttribute('style',`right: ${100 + (i+1)*100}%`)
})

let cont = 1
//swiching when click
LANDING.points.forEach((point , index) => {
    point.onclick = () => {
        removeActive(LANDING.points)
        
        point.classList.add("active");
        
        LANDING.slides.forEach((slide,i)=>{
            slide.setAttribute('style',`right:${LANDING.rightArr[i] - LANDING.rightArr[index]}%`)
        })
        cont = index
    }
});

// auto sliding
let revers = LANDING.slides.length -2
setInterval(()=>{
    if(cont < LANDING.slides.length){
        LANDING.slides.forEach((slide,i)=>{
            slide.setAttribute('style',`right:${LANDING.rightArr[i] - LANDING.rightArr[cont]}%`)
        })
        removeActive(LANDING.points)
        
        LANDING.points[cont].classList.add('active')
        cont++
    }else if(revers > -1){
        
        LANDING.slides.forEach((slide,i)=>{
            slide.setAttribute('style',`right:${LANDING.rightArr[i] - LANDING.rightArr[revers]}%`)
        })
        removeActive(LANDING.points)
        LANDING.points[revers].classList.add('active')
        revers--
    }
    else{
        cont = 1
        revers = LANDING.slides.length -2
    }
},10000)


// service part
const SERVICES = {
    btn: document.querySelectorAll('.services .card button'),
    form: document.querySelector('.services .form'),
    inputs: document.querySelectorAll('.services .form .input'),
    requiredInputs: document.querySelectorAll('.services .form .required input'),
    requiredMass: document.querySelectorAll('.services .form .required span'),
    disable: document.querySelector('.services .disable'),
    confirm: document.querySelector('.services .form button'),
    data: {
        type:null
    },
    endMessage: document.querySelector('.services .end-message'),
    inputReset: ()=>{
        SERVICES.requiredInputs.forEach((el,i)=>{
            el.style.borderColor = 'var(--main-color)'
            SERVICES.requiredMass[i].style.display = 'none'
        })
    }
}

// show services form
SERVICES.btn.forEach((btn)=>{
    btn.addEventListener('click',()=>{
        SERVICES.form.querySelector('h2').innerHTML = btn.parentElement.querySelector('h2').innerText
        SERVICES.data.type = btn.parentElement.getAttribute('type')
        SERVICES.form.classList.add('active')
        SERVICES.disable.classList.add('active')
        // prevent scrolling
        let left = document.documentElement.scrollLeft
        let top = document.documentElement.scrollTop
        window.onscroll = ()=>{
            window.scrollTo(left,top)
        }
    })
})

//hide services form
SERVICES.disable.addEventListener('click',()=>{
    removeActive([SERVICES.form,SERVICES.disable,SERVICES.endMessage])
    SERVICES.inputReset()
    SERVICES.inputs.forEach((el)=>{
        el.value = ''
        SERVICES.endMessage.innerHTML = ''
        window.onscroll = ()=>{}
    })
})

//confirm and get ready to post
SERVICES.confirm.addEventListener('click', async(ev)=>{
    ev.preventDefault()
    SERVICES.inputReset()
    let notEmpty = false
    //check for empty inputs
    for (let i = 0; i < SERVICES.requiredInputs.length; i++) {
        if(!SERVICES.requiredInputs[i].value){
            SERVICES.requiredInputs[i].style.borderColor = 'red'
            SERVICES.requiredMass[i].style.display = 'block'
            notEmpty = false
            break
        }else{
            notEmpty = true
        }
    }
    // post form if there is no empty inputs
    if(notEmpty){
        SERVICES.inputs.forEach((input)=>{
            SERVICES.data[input.name] = input.value
        })
        const option ={
        method:'post',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(SERVICES.data)
        }
        try{
            let result = await fetch('/emails',option)
            result = await result.json()
            let text = document.createTextNode(result.result)
            SERVICES.endMessage.style.color = '#777'
            SERVICES.endMessage.appendChild(text)
        }catch(err){
            SERVICES.endMessage.style.color = 'red'
            SERVICES.endMessage.appendChild(document.createTextNode(errConMsg))
        }finally{
            removeActive([SERVICES.form])
            SERVICES.endMessage.classList.add('active')
            SERVICES.disable.classList.add('active')
            setTimeout(()=> {
                if(SERVICES.endMessage.innerHTML){
                    SERVICES.disable.click()
                }
            } ,3000)
        }
    }
})

// switching between diffrent pkg in packages part
let pkgHeader = document.querySelectorAll(".packages ul.pkg-header li");
let pkgContan = document.querySelectorAll(".packages .container");

pkgHeader.forEach((el , index) => {
    el.onclick = () => {
        pkgHeader.forEach((element) =>{
            element.classList.remove("active");
        });
        el.classList.add("active");
        pkgContan.forEach((element) =>{
            element.classList.remove("active");
        });
        pkgContan[index].classList.add("active");
    }
});


//location nav switching
let locNav = document.querySelectorAll(".location ul li")
let locCont = document.querySelectorAll(".location .container")
navSwitching(locNav,locCont)



//footer
let date = new Date()
let year = date.getFullYear()
let copyRights = document.querySelector('footer #copy-rights')
copyRights.innerText = `جميع الحقوق محفوظة لـ شركة سادو © ${year} `

let footerLocSwich = document.querySelectorAll('footer .col .locationSwitch')

footerLocSwich.forEach(foterLink =>{
    foterLink.addEventListener('click',()=>{
        removeActive(locNav)
        removeActive(locCont)
        locNav.forEach((el,i)=>{
            if(el.classList.contains(foterLink.id)){
                el.classList.add('active')
                locCont[i].classList.add('active')
            }
        })
    })
})


const CONTACTUS = {
    confirm: document.querySelector('#contact-us form button'),
    inputs: document.querySelectorAll('#contact-us form .input'),
    required: document.querySelectorAll('#contact-us form .required .input'),
    disable: document.querySelector('#contact-us .disable'),
    endMessage: document.querySelector('#contact-us .end-message'),
}

CONTACTUS.confirm.addEventListener('click',async (e)=>{
    let chickRadio = document.querySelectorAll('#contact-us form input[name="type"]')
    let radioValue
    let valuescont = 0
    chickRadio.forEach((el)=>{
        if(el.checked){
            radioValue = el.value
        }
    })
    let values = []
    CONTACTUS.required.forEach((el)=>{
        if(el.value){
            values.push(el.value)
            cont++
        }
    })
    if(radioValue){
        values.push(radioValue)
        cont++
    }
    if(values.length === 4){
        const data = {}
        data.type = radioValue
        CONTACTUS.inputs.forEach((el)=>{
            data[el.name] = el.value
        })
        let text = document.createElement('span')
        try{
            let res = await myRequest(data,'/emails','POST')
            text.innerText = res.result
            text.style.color = '#777'
        }catch(err){
            text.innerText = errConMsg
            text.style.color = 'red'
        }finally{
            CONTACTUS.endMessage.appendChild(text)
            addActive([CONTACTUS.disable,CONTACTUS.endMessage])
            setTimeout(()=> {
                removeActive([CONTACTUS.disable,CONTACTUS.endMessage])
                text.innerText = ''
                CONTACTUS.inputs.forEach(el => el.value = '')
            } ,3000)
        }
        CONTACTUS.disable.addEventListener('click',()=>{
            removeActive([CONTACTUS.disable,CONTACTUS.endMessage])
            text.innerText = ''
            CONTACTUS.inputs.forEach(el => el.value = '')
        })
    }
})