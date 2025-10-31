const signUpForm = document.getElementById("signUpForm");
const inputs = document.querySelectorAll("input");
const nameInputElement = document.getElementById("name");
const emailInputElement = document.getElementById("email");
const passInputElement = document.getElementById("password");
const buttonLoginElement = document.getElementById("buttonLogin");

let users = []
if(localStorage.getItem("users")) {
    users = JSON.parse(localStorage.getItem("users"))
}

signUpForm.addEventListener("submit" , (e)=>{
    e.preventDefault()
    signup()
})

function signup(){
    if(validateInput(inputs)){
        if(isEmailExist(emailInputElement.value)){
            let span = emailInputElement.nextElementSibling
            span.textContent = "email alrady exist"           
        } else {
             let user = {
                name: nameInputElement.value,
                email: emailInputElement.value,
                password: passInputElement.value,
            }
            users.push(user)
            localStorage.setItem("users" , JSON.stringify(users))
            window.location = "index.html"
        }
    }
}


function validateInput(inputs){
    
    const regex = {
        name: /^[A-Za-z\s,\.]{3,30}$/,
        email: /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/,
        password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
    }

    const message = {
        name: "Name must be at least 3 letters long (letters only).",
        email: "Please enter a valid email address (e.g. user@example.com).",
        password: "Password must contain upper, lower, number, special character, and be at least 6 chars.",
    }

    let validate = true;

    inputs.forEach((input) =>{
    
        let span = input.nextElementSibling
        span.textContent = "";
        input.classList.remove("is-invalid");
        if(input.value.trim() === '' ){

            input.classList.add("is-invalid");
            span.textContent = `${input.id} is required`;
            validate = false;
        } else if (!regex[input.id].test(input.value)){
            input.classList.add("is-invalid");
            span.textContent = `${message[input.id]}`;
            validate = false;
        }
    })
    return validate;
}


function isEmailExist(email){
    let isExist = users.find((user)=>
        user.email.toLowerCase() === email.toLowerCase())
    return isExist;
}