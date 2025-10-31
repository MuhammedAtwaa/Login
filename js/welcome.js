const userName = document.getElementById("userName");
const signOut = document.querySelector("#signOut");

let user = JSON.parse(localStorage.getItem("loggedUser"));

userName.textContent = `welcome ${user.name}`;

signOut.addEventListener("click" , ()=> {
    localStorage.removeItem("loggedUser");
    window.location = 'index.html'
})