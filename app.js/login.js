const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
    loginForm.classList.add("active");
    registerForm.classList.remove("active");

});
registerTab.addEventListener("click", () => {
    loginTab.classList.remove("active");
    registerTab.classList.add("active");
    loginForm.classList.remove("active");
    registerForm.classList.add("active");

});

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;

    if (password !== confirm) {
        alert("Please Confirm Your Password");
        return;
    }
    const user = {username, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Thank you Sucessfully Register");
    registerForm.reset();
});


loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;


    const storeUser = JSON.parse(localStorage.getItem("user"));

    if 
    (
        storeUser && 
        storeUser.email === email && 
        storeUser.password === password
    ){
        alert("login Successfully");
        window.location.href = "index.html";
    } else {
        alert("Invalid email or password");
    }
    loginForm.reset();
    
});


