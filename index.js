document.addEventListener("DOMContentLoaded", () => {

    /* ================= HEADER AUTH ================= */

    const authArea = document.getElementById("authArea")
    const loginBtn = document.getElementById("loginBtn")

    // HERO sign in button
    const heroAuthBtn = document.querySelector(".hero-actions .btn-outline")

    if (localStorage.getItem("isLoggedIn") === "true") {
        const user = localStorage.getItem("currentUser")

        /* ---- HEADER ---- */
        if (loginBtn) loginBtn.style.display = "none"

        if (authArea) {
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

        /* ---- HERO SECTION ---- */
        if (heroAuthBtn) {
            heroAuthBtn.remove()
        }
    }

    /* ================= SCROLL REVEAL ================= */

    const reveals = document.querySelectorAll(".reveal")

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight
        const triggerPoint = 100

        reveals.forEach(el => {
            if (el.getBoundingClientRect().top < windowHeight - triggerPoint) {
                el.classList.add("active")
            }
        })
    }

    window.addEventListener("scroll", revealOnScroll)
    revealOnScroll()

    /* ================= SMOOTH SCROLL ================= */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", e => {
            const target = document.querySelector(anchor.getAttribute("href"))
            if (target) {
                e.preventDefault()
                target.scrollIntoView({ behavior: "smooth" })
            }
        })
    })

})
