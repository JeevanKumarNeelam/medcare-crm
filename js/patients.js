lucide.createIcons();

const modal =
document.getElementById("patientModal");

const closeModal =
document.getElementById("closeModal");

document
.querySelectorAll(".view-btn")
.forEach(btn => {

    btn.addEventListener("click", () => {

        modal.style.display = "flex";

    });

});

closeModal.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.style.display = "none";

    }

});

document
.querySelectorAll(".print-btn")
.forEach(btn => {

    btn.addEventListener("click", () => {

        window.print();

    });

});

document
.getElementById("searchBtn")
.addEventListener("click", () => {

    const searchValue =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    const rows =
    document.querySelectorAll("#patientTable tr");

    rows.forEach(row => {

        const text =
        row.innerText.toLowerCase();

        row.style.display =
        text.includes(searchValue)
        ? ""
        : "none";

    });

});