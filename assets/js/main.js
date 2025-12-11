// // Hamburger Menu
// const hamburgerBtn = document.getElementById("hamburgerBtn");
// const sidebar = document.getElementById("sidebar");
//
// hamburgerBtn.addEventListener("click", () => {
//     sidebar.classList.toggle("active");
// });

// Dark Mode
document.addEventListener("DOMContentLoaded", () => {
    const darkSwitch = document.getElementById("darkSwitch");
    const savedMode = localStorage.getItem("darkMode");

    if (savedMode === "enabled") {
        document.body.classList.add("dark-mode");
    }

    darkSwitch.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.setItem("darkMode", "disabled");
        }
    });
});

// Members Chart
new Chart(document.getElementById("membersChart"), {
    type: "line",
    data: {
        labels: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"],
        datasets: [{
            label: "تعداد اعضا",
            data: [40, 55, 60, 75, 90, 120],
            borderColor: "#0d6efd",
            backgroundColor: "rgba(13,110,253,0.2)",
            borderWidth: 3,
            tension: 0.3
        }]
    }
});

// Income Chart
new Chart(document.getElementById("incomeChart"), {
    type: "bar",
    data: {
        labels: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور"],
        datasets: [{
            label: "درآمد (میلیون تومان)",
            data: [20, 25, 30, 35, 42, 45],
            backgroundColor: "#0d6efd",
            borderWidth: 1
        }]
    }
});
