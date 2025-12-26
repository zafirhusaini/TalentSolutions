function goBack() {
    window.location.href = "services.html"
}

const job = JSON.parse(localStorage.getItem("selectedJob"))

/* DISPLAY JOB */
document.getElementById("jobTitle").innerText = job.title
document.getElementById("jobCategory").innerText = job.category
document.getElementById("jobPrice").innerText = job.price

/* PRICE */
const fee = job.price * 0.1
document.getElementById("serviceCharge").innerText = fee.toFixed(2)
document.getElementById("totalPrice").innerText = (job.price + fee).toFixed(2)

/* PAYMENT */
document.querySelector(".pay-btn").onclick = () => {
    alert("Payment successful")
    localStorage.removeItem("selectedJob")
    window.location.href = "services.html"
}
