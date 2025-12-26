const title = document.getElementById("title")
const username = document.getElementById("username")
const email = document.getElementById("email")
const phone = document.getElementById("phone")
const password = document.getElementById("password")
const actionBtn = document.getElementById("actionBtn")
const toggle = document.getElementById("toggle")

let isRegister = false

if (!localStorage.getItem("users")) {
    const users = [
        { username: "Ronaldo", password: "12345678" },
        { username: "Messi", password: "12345678" },
        { username: "Yamal", password: "12345678" },
        { username: "Neymar", password: "12345678" },
        { username: "Giggs", password: "12345678" },
        { username: "Kane", password: "12345678" },
        { username: "Lahm", password: "12345678" },
        { username: "Son", password: "12345678" },
        { username: "Bruno", password: "12345678" },
        { username: "IShowSpeed", password: "12345678" }
    ]
    localStorage.setItem("users", JSON.stringify(users))
}

toggle.onclick = function () {
    isRegister = !isRegister

    if (isRegister) {
        title.innerHTML = "Register"
        email.classList.remove("hidden")
        phone.classList.remove("hidden")
        actionBtn.innerHTML = "Register"
        toggle.innerHTML = "Login"
        toggle.parentElement.firstChild.textContent = "Already have an account? "
    } else {
        title.innerHTML = "Login"
        email.classList.add("hidden")
        phone.classList.add("hidden")
        actionBtn.innerHTML = "Login"
        toggle.innerHTML = "Register"
        toggle.parentElement.firstChild.textContent = "Don’t have an account? "
    }

    username.value = ""
    email.value = ""
    phone.value = ""
    password.value = ""
}

actionBtn.onclick = function () {
    if (username.value === "" || password.value === "" || (isRegister && (email.value === "" || phone.value === ""))) {
        alert("Please fill in all fields")
        return
    }

    const users = JSON.parse(localStorage.getItem("users"))

    if (isRegister) {
        const exists = users.find(u => u.username === username.value)

        if (exists) {
            alert("Username already exists")
            return
        }

        users.push({
            username: username.value,
            password: password.value,
            email: email.value,
            phone: phone.value
        })

        localStorage.setItem("users", JSON.stringify(users))
        alert("Registration successful. Please login to continue.")
        isRegister = false
        title.innerHTML = "Login"
        email.classList.add("hidden")
        phone.classList.add("hidden")
        actionBtn.innerHTML = "Login"
        toggle.innerHTML = "Register"
        toggle.parentElement.firstChild.textContent = "Don’t have an account? "
        username.value = ""
        password.value = ""
    } else {
        const user = users.find(
            u => u.username === username.value && u.password === password.value
        )

        if (user) {
            localStorage.setItem("isLoggedIn", "true")
            localStorage.setItem("currentUser", user.username)
            alert("Login successful")
            window.location.href = "index.html"
        } else {
            alert("Invalid username or password")
        }
    }
}

const authArea = document.getElementById("authArea")

if (localStorage.getItem("isLoggedIn") === "true") {
    const user = localStorage.getItem("currentUser")
    authArea.innerHTML = `
        <div class="profile" id="profile">
            <div class="avatar">${user.charAt(0).toUpperCase()}</div>
            <span>${user}</span>
        </div>
    `

    document.getElementById("profile").onclick = function () {
        if (confirm("Logout from TalentSolutions?")) {
            localStorage.removeItem("isLoggedIn")
            localStorage.removeItem("currentUser")
            window.location.href = "index.html"
        }
    }
}
