import { addContect, login_user, register_user } from "./api/api(handle).js"


const login = document.getElementById("loginForm")
const register = document.getElementById("register_form")
const contactForm = document.getElementById("contect_form")


if (register) {
    register.addEventListener("submit", (e) => {
        e.preventDefault()

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let c_password = document.getElementById("c_password").value;

        if (!name || !email || !password || !c_password) {
            alert("please fill all filds")
            return;
        }
        if (password !== c_password) {
            alert("Password do not Match.")
            return;
        }

        const user = { name, email, password, c_password }
        console.log(user);

        register_user(user)

    })
}

if (login) {
    login.addEventListener("submit", (e) => {
        e.preventDefault()

        let email = document.getElementById("email").value
        let password = document.getElementById("password").value

        if (!email || !password) {
            alert("fill all fields")
            return;
        }

        login_user(email, password)
    })
}

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault()

        let curr_user = JSON.parse(sessionStorage.getItem("Current_user") || "null");
        if (!curr_user) {
            alert("You must be logged-In");
            window.location.href = "login.html";
            return;
        }

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;

        if (!name || !email || !phone) {
            alert("please fill name , email and phone");
            return;
        }

        let contactObj = { curr_user, name, email, phone }

        addContect(contactObj)
})
}