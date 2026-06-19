lucide.createIcons();

// Save Patient

document
.querySelector(".save-btn")
.addEventListener("click", () => {

    alert("Patient Saved Successfully");

});

// Generate OP

document
.querySelector(".generate-btn")
.addEventListener("click", () => {

    const opNumber =
    "OP" + Math.floor(Math.random() * 100000);

    alert("OP Generated : " + opNumber);

});

// Print OP

document
.querySelector(".print-btn")
.addEventListener("click", () => {

    window.print();

});