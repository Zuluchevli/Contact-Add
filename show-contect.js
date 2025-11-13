let table = document.getElementById("tbl")

function RenderContect() {
    let currUser = JSON.parse(sessionStorage.getItem("Current_user"))
    let contect = JSON.parse(localStorage.getItem("contect"))

    // if(table) table.innerHTML = "";
    // if(currUser){
    //     if(table) table.innerHTML = `<tr><td colspan="3">You are not logged in.</td></tr>`;
    //     return;
    // }

    for (let i = 0; i < contect.length; i++) {
        let deta = contect[i]

        if (currUser == deta.curr_user) {
            let tr = document.createElement("tr")
            let obj = Object.values(deta)

            for (let j = 0; j < obj.length; j++) {
                let td = document.createElement("td")
                td.textContent = obj[j]
                tr.appendChild(td)
            }
            table.appendChild(tr)
        }
    }
}
RenderContect()