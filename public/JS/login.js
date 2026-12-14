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


let passwordInput = document.querySelector('.password .input')
let passwordEye = document.querySelector('.password i.fa-eye')

passwordEye.addEventListener('click',()=>{
    
    passwordEye.classList.toggle("fa-eye-slash")
    if(passwordEye.classList.contains("fa-eye-slash")){
        passwordInput.setAttribute('type','text')
    }else{
        passwordInput.setAttribute('type','password')
    }
})


let inputs = document.querySelectorAll('input')
let subnet = document.querySelector('button.confirm')
let errMsgLogIn = document.querySelectorAll('.err-msg')

subnet.addEventListener('click',async()=>{
    const data = {
        username: inputs[0].value,
        password: inputs[1].value
    }
    //to non display when writing
    inputs.forEach((el,i) =>{
        el.addEventListener('input',()=>{
            if(errMsgLogIn[i].classList.contains('active')){
                errMsgLogIn[i].classList.remove('active')
                el.style.borderColor = '#eeeeee9f'
            }
        })
    })
    if(data.username && data.password){
        try{
            let res = await myRequest(data,'/admin/login','POST')
            if(res === 0){
                errMsgLogIn[0].classList.add('active')
                inputs[0].style.borderColor = 'red'
            }else if(res === 1){
                errMsgLogIn[1].classList.add('active')
                inputs[1].style.borderColor = 'red'
            }else{
                window.location.reload()
            }
        }catch(err){
            console.log(err)
        }
    }
})