const form = document.getElementById("reviewForm")
const list = document.getElementById("reviewList")
const authArea = document.getElementById("authArea")
const loginBtn = document.getElementById("loginBtn")
const reviewImage = document.getElementById("reviewImage")
const preview = document.getElementById("imagePreview")
const sortSelect = document.getElementById("sortReviews")

/* HEADER AUTH (UNCHANGED) */
if (localStorage.getItem("isLoggedIn") === "true") {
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
            location.href = "index.html"
        }
    }
}

/* IMAGE PREVIEW */
reviewImage.onchange = () => {
    if (reviewImage.files[0]) {
        preview.src = URL.createObjectURL(reviewImage.files[0])
        preview.style.display = "block"
    }
}

/* STARS */
function stars(n) {
    return "★★★★★☆☆☆☆☆".slice(5 - n, 10 - n)
}

let reviews = [
    { user: "Ronaldo", title: "Excellent Platform", text: "Very smooth experience.", rating: 5, time: new Date("2025-01-12"), photo: "https://picsum.photos/100?random=1" },
    { user: "Messi", title: "Professional", text: "Clean and reliable.", rating: 4, time: new Date("2025-01-11") },
    { user: "Neymar", title: "User Friendly", text: "Feels like social media.", rating: 5, time: new Date("2025-01-10"), photo: "https://picsum.photos/100?random=2" },

    { user: "Yamal", title: "Great Experience", text: "Easy to navigate and understand.", rating: 5, time: new Date("2025-01-09") },
    { user: "Giggs", title: "Solid Platform", text: "Everything works as expected.", rating: 4, time: new Date("2025-01-08"), photo: "https://picsum.photos/100?random=3" },
    { user: "Kane", title: "Very Useful", text: "Helped me find clients quickly.", rating: 5, time: new Date("2025-01-07") },
    { user: "Lahm", title: "Clean Interface", text: "Design is modern and clear.", rating: 4, time: new Date("2025-01-06") },
    { user: "Son", title: "Fast and Simple", text: "No confusion when using it.", rating: 5, time: new Date("2025-01-05"), photo: "https://picsum.photos/100?random=4" },
    { user: "Bruno", title: "Reliable Service", text: "Payments and listings work well.", rating: 4, time: new Date("2025-01-04") },
    { user: "IShowSpeed", title: "Fun to Use", text: "Feels fresh compared to others.", rating: 5, time: new Date("2025-01-03") },

    { user: "Messi", title: "Good Marketplace", text: "Nice balance between buyers and sellers.", rating: 4, time: new Date("2025-01-01"), photo: "https://picsum.photos/100?random=5" },
    { user: "Kane", title: "Effective", text: "Good exposure for freelancers.", rating: 5, time: new Date("2024-12-28"), photo: "https://picsum.photos/100?random=6" },
    { user: "Bruno", title: "Trustworthy", text: "Everything feels professional.", rating: 4, time: new Date("2024-12-25"), photo: "https://picsum.photos/100?random=7" },
    { user: "Ronaldo", title: "Efficient", text: "Job applications are simple.", rating: 5, time: new Date("2024-12-23"), photo: "https://picsum.photos/100?random=8" },
    { user: "Son", title: "Pleasant Experience", text: "Overall enjoyable to use.", rating: 5, time: new Date("2024-12-16"), photo: "https://picsum.photos/100?random=9" }
]




/* RENDER */
function renderReviews(data) {
    list.innerHTML = ""
    data.forEach(r => {
        list.innerHTML += `
            <div class="review-post">
                <div class="review-header">
                    <div class="avatar">${r.user.charAt(0)}</div>
                    <div>
                        <strong>${r.user}</strong><br>
                        <small>${r.time.toLocaleString()}</small>
                    </div>
                </div>
                <h3>${r.title}</h3>
                <p>${r.text}</p>
                ${r.image ? `<img src="${r.image}">` : ""}
                <div class="stars">${stars(r.rating)}</div>
            </div>
        `
    })
}

/* SORT */
function applySort() {
    let sorted = [...reviews]

    if (sortSelect.value === "high") sorted.sort((a,b)=>b.rating-a.rating)
    else if (sortSelect.value === "low") sorted.sort((a,b)=>a.rating-b.rating)
    else if (sortSelect.value === "oldest") sorted.sort((a,b)=>a.time-b.time)
    else sorted.sort((a,b)=>b.time-a.time)

    renderReviews(sorted)
}

sortSelect.onchange = applySort

/* SUBMIT */
form.onsubmit = e => {
    e.preventDefault()

    if (localStorage.getItem("isLoggedIn") !== "true") {
        alert("Please sign in to submit a review")
        return
    }

    if (!reviewTitle.value || !reviewText.value || !rating.value) {
        alert("All fields are required")
        return
    }

    reviews.unshift({
        user: localStorage.getItem("currentUser"),
        title: reviewTitle.value,
        text: reviewText.value,
        rating: Number(rating.value),
        time: new Date(),
        image: reviewImage.files[0] ? URL.createObjectURL(reviewImage.files[0]) : ""
    })

    form.reset()
    preview.style.display = "none"
    sortSelect.value = "latest"
    applySort()
}

/* INITIAL */
applySort()
