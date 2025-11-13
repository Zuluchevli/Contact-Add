import { deta } from "./api.js";

export function register_user(user) {
    let deta1 = JSON.parse(localStorage.getItem("user") || [])

    deta1.push(user)
    localStorage.setItem("user", JSON.stringify(deta1))
    alert("user is registerd")

    window.location.href = "login.html"
    // console.log(deta1);

}

export function login_user(email, password) {
    let deta1 = JSON.parse(localStorage.getItem("user") || [])
    // console.log(deta1);

    for (let i = 0; i < deta1.length; i++) {
        let u = deta1[i]
        if (u.email == email && u.password == password) {
            alert("login successful")

            sessionStorage.setItem("Current_user", JSON.stringify(email))
            window.location.href = "contect.html"
            return
        }
    }
    alert("user not found......")
}

export function addContect(contact) {
    let contects = JSON.parse(localStorage.getItem("contect") || [])
    contects.push(contact)

    localStorage.setItem("contect", JSON.stringify(contects))
    alert("contect Added.....")
    window.location.href = "show-contect.html"


}