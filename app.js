// app.js

document.addEventListener("DOMContentLoaded", () => {

    // Welcome Message
    console.log("Billing System Loaded");

    // Current Date
    const dateInput = document.getElementById("billDate");
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.value = today;
    }

    // Dashboard Counter Animation
    animateCounter("productCount", 150);
    animateCounter("customerCount", 95);
    animateCounter("billCount", 350);

});

// Counter Animation
function animateCounter(id, target) {

    const element = document.getElementById(id);

    if (!element) return;

    let count = 0;

    let speed = Math.ceil(target / 50);

    const timer = setInterval(() => {

        count += speed;

        if (count >= target) {
            count = target;
            clearInterval(timer);
        }

        element.innerHTML = count;

    }, 30);

}

// Logout
function logout() {

    if (confirm("Are you sure you want to Logout?")) {

        window.location.href = "index.html";

    }

}

// Search Table
function searchTable(inputId, tableId) {

    const input = document.getElementById(inputId);

    const filter = input.value.toUpperCase();

    const table = document.getElementById(tableId);

    const tr = table.getElementsByTagName("tr");

    for (let i = 0; i < tr.length; i++) {

        let found = false;

        const td = tr[i].getElementsByTagName("td");

        for (let j = 0; j < td.length; j++) {

            if (td[j]) {

                let txt = td[j].textContent || td[j].innerText;

                if (txt.toUpperCase().indexOf(filter) > -1) {

                    found = true;

                }

            }

        }

        tr[i].style.display = found ? "" : "none";

    }

}

// Show Time
function showClock() {

    const clock = document.getElementById("clock");

    if (!clock) return;

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

}

setInterval(showClock, 1000);

// Random Bill Number
function generateBillNumber() {

    return Math.floor(Math.random() * 9000) + 1000;

}

// Print Bill
function printBill() {

    window.print();

}

// Dark Mode
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

}

// Notification
function showMessage(message) {

    alert(message);

}