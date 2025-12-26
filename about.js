document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       HEADER AUTH (STANDARD – DO NOT MODIFY)
    ===================================================== */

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

    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const reveals = document.querySelectorAll(".reveal")

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight
        reveals.forEach(el => {
            if (el.getBoundingClientRect().top < windowHeight - 120) {
                el.classList.add("active")
            }
        })
    }

    window.addEventListener("scroll", revealOnScroll)
    revealOnScroll()

    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", e => {
            const target = document.querySelector(anchor.getAttribute("href"))
            if (target) {
                e.preventDefault()
                target.scrollIntoView({ behavior: "smooth" })
            }
        })
    })

    /* =====================================================
       WHO WE ARE – FLIP CARD (FIXED)
    ===================================================== */

    document.querySelectorAll(".flip-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation()

            const flipBox = btn.closest(".flip-box")
            if (!flipBox) return

            flipBox.classList.toggle("flipped")
        })
    })

    /* Optional: click back side to close */
    document.querySelectorAll(".flip-back").forEach(back => {
        back.addEventListener("click", e => {
            e.stopPropagation()
            const flipBox = back.closest(".flip-box")
            if (flipBox) flipBox.classList.remove("flipped")
        })
    })

    /* =====================================================
       ORGANISATION CHART – FLIP CARD
    ===================================================== */

    document.querySelectorAll(".org-card").forEach(card => {
        card.addEventListener("click", e => {

            if (
                e.target.closest(".contact-icons") ||
                e.target.tagName === "A" ||
                e.target.classList.contains("toggle")
            ) return

            card.classList.toggle("active")
        })
    })

    document.querySelectorAll(".org-card .toggle").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation()
            const card = btn.closest(".org-card")
            if (card) card.classList.toggle("active")
        })
    })

    /* =====================================================
       MODAL (OPTIONAL)
    ===================================================== */

    const modal = document.getElementById("roleModal")
    const modalTitle = document.getElementById("modalTitle")
    const closeBtn = document.querySelector(".close")

    document.querySelectorAll(".open-modal").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation()
            const card = btn.closest(".org-card")
            if (!card || !modal) return

            modalTitle.textContent = card.dataset.role || "Role Information"
            modal.style.display = "block"
        })
    })

    if (modal && closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none"
        window.onclick = e => {
            if (e.target === modal) modal.style.display = "none"
        }
    }

})
