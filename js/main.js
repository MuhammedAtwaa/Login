const loginEmail = document.getElementById("email");
const loginPass = document.getElementById("password");
const loignForm = document.getElementById("loignForm");
const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.querySelector(".errorMsg");

loignForm.addEventListener("submit" , (e)=>{  
    e.preventDefault();
    login()
})

function login(){

let user = isUserExist(loginEmail.value , loginPass.value)
if (user){
    localStorage.setItem("loggedUser" , JSON.stringify(user))
    window.location = 'welcome.html'

} else {
    errorMsg.classList.remove("d-none")
errorMsg.textContent = 'Invalid email or password'
}
}

function isUserExist(email , password){
    let users = JSON.parse(localStorage.getItem("users"))
    let isUser = users.find((user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password);

    console.log(isUser);
    return isUser;
    

}