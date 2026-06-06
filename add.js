import { auth , createUserWithEmailAndPassword } from "./firebaseconfigf.js";

let email = document.querySelector("#email");
let password = document.querySelector("#password");
let registerForm = document.querySelector("#register-form");


let validateForm = () => {
    if(email.value.length < 1 || password.value.length < 1){
        return false
    }
    return true
}


let createUser = async () => {
     try {
        if(!validateForm()){
            console.log("user account cannot be created");
            return
        }
        await createUserWithEmailAndPassword(auth, email.value, password.value)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log("success")
                console.log("userCredential =>", user);
            });

     } catch (error) {
        console.log(error);
     }
}

registerForm.addEventListener("submit",(e) => {
    e.preventDefault()
    createUser()
    email.value = ""
    password.value = ""
})