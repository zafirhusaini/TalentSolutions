document.addEventListener("DOMContentLoaded", () => {

    const authArea = document.getElementById("authArea")
    const loginBtn = document.getElementById("loginBtn")

    if (localStorage.getItem("isLoggedIn") === "true" && authArea) {
        const user = localStorage.getItem("currentUser")

        if (loginBtn) loginBtn.style.display = "none"

        authArea.innerHTML = `
            <div class="profile" id="profile">
                <div class="avatar">${user.charAt(0).toUpperCase()}</div>
                <span>${user}</span>
            </div>
        `

        document.getElementById("profile").onclick = () => {
            if (confirm("Logout from TalentSolutions?")) {
                localStorage.removeItem("isLoggedIn")
                localStorage.removeItem("currentUser")
                window.location.href = "index.html"
            }
        }
    }

})
