const username = document.querySelector("#username")

const password = document.querySelector("#password")

const confirm_password = document.querySelector("#confirm_password")

const notification_auth = document.querySelector(".notification_auth")


const submit = document.querySelector("#submit")


// let login = document.querySelector("#loginbut")

let all_accounts = []

function call_accounts() {
    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/Accounts", {
        method: "GET",

    })
        .then((res) => res.json())
        .then((data) => { all_accounts = data, console.log(all_accounts) })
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

    const isDuplicate = all_accounts.some(
        (acc) => acc.username === username.value
    )

    if (
        isDuplicate ||
        password.value.length == 0 ||
        username.value.length == 0 ||
        password.value != confirm_password.value
    ) {
        notification_auth.style.display = "flex"

        if (isDuplicate) {
            text.textContent = "!!! Username already exists"
        } else {
            text.textContent = "!!! Some thing is wrong"
        }

        submit.disabled = true
        setTimeout(function () {
            notification_auth.style.display = "none"
            submit.disabled = false
        }, 2000)

        return 
    }

    fetch("https://68b33375c28940c9e69e683e.mockapi.io/api_poorix/v1/Accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: username.value,
            password: password.value,
        }),
    })
        .then((res) => res.json())
        .then((data) => {
            localStorage.setItem("username", username.value)
            localStorage.setItem("password", password.value)
            window.location.href = "../index.html"
        })
})