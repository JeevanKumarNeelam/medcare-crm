// Initialize Lucide Icons
lucide.createIcons();

// Welcome Message
const currentHour = new Date().getHours();
const dashboardTitle = document.querySelector(".topbar h2");

if (dashboardTitle) {
    if (currentHour < 12) {
        dashboardTitle.textContent = "Good Morning";
    } else if (currentHour < 17) {
        dashboardTitle.textContent = "Good Afternoon";
    } else {
        dashboardTitle.textContent = "Good Evening";
    }
}

// Quick Action Buttons

const actionButtons = document.querySelectorAll(".action-grid button");

actionButtons.forEach(button => {

    button.addEventListener("click", () => {

        const text = button.textContent.trim();

        if (text.includes("Consult")) {
            window.location.href = "consult.html";
        }

        if (text.includes("Appointment")) {
            window.location.href = "appointments.html";
        }

        if (text.includes("Search")) {
            window.location.href = "patients.html";
        }

    });

});

// Active Menu Highlight

const currentPage =
window.location.pathname.split("/").pop();

document.querySelectorAll(".menu a").forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {
        link.parentElement.classList.add("active");
    }

});

// Logout Button

const logoutBtn =
document.querySelector(".logout a");

if(logoutBtn){

    logoutBtn.addEventListener("click", function(){

        const confirmLogout =
        confirm("Are you sure you want to logout?");

        if(!confirmLogout){
            event.preventDefault();
        }

    });

}