const username = document.querySelector("#username")

const password = document.querySelector("#password")

const submit = document.querySelector("#submit")
const text = document.querySelector("#text")
const notification_auth = document.querySelector(".notification_auth")


let all_accounts = []

function call_accounts() {
    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/Accounts", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => { all_accounts = data })
        .catch(error => {
            notification_auth.style.display = "flex"
            text.textContent = "field to connection"
            submit.disabled = true
            setTimeout(function () {
                notification_auth.style.display = "none"
                submit.disabled = false
                window.location.reload()
            }, 5000)
        })
}

call_accounts()


submit.addEventListener("click", (e) => {
    e.preventDefault()
    for (i in all_accounts) {
        if (username.value === all_accounts[i].username && password.value === all_accounts[i].password) {
            localStorage.setItem("username", all_accounts[i].username)
            localStorage.setItem("password", all_accounts[i].password)
            window.location.href = "../index.html"
        } else {
            notification_auth.style.display = "flex"
            text.textContent = "!!! Some thing is wrong"
            submit.disabled = true
            setTimeout(function () {
                notification_auth.style.display = "none"
                submit.disabled = false
            }, 2000)
            
        }
    }
})




