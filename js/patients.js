lucide.createIcons();

const modal =
document.getElementById("patientModal");

const closeModal =
document.getElementById("closeModal");

const patientTable =
document.getElementById("patientTable");

let selectedPatientIndex = null;

// Load Patients

function loadPatients(){


const patients =
JSON.parse(
    localStorage.getItem("patients")
) || [];

patientTable.innerHTML = "";

patients.forEach((patient,index)=>{

    patientTable.innerHTML += `

    <tr>

        <td>${patient.patientId}</td>

        <td>${patient.name}</td>

        <td>${patient.age}</td>

        <td>${patient.gender}</td>

        <td>${patient.mobile}</td>

        <td>${patient.date}</td>

        <td>

            <button class="view-btn"
            onclick="viewPatient(${index})">
            View
            </button>

            <button class="edit-btn"
            onclick="editPatient(${index})">
            Edit
            </button>

            <button class="print-btn"
            onclick="printPatient(${index})">
            Print
            </button>

        </td>

    </tr>

    `;

});


}

loadPatients();

// View Patient

window.viewPatient = function(index){

const patients =
JSON.parse(
    localStorage.getItem("patients")
) || [];

const patient =
patients[index];

document.getElementById(
"editPatientId").value =
patient.patientId;

document.getElementById(
"editName").value =
patient.name;

document.getElementById(
"editAge").value =
patient.age;

document.getElementById(
"editGender").value =
patient.gender;

document.getElementById(
"editMobile").value =
patient.mobile;

document.getElementById(
"editDoctor").value =
patient.doctor || "";

document.getElementById(
"editDepartment").value =
patient.department || "";

modal.style.display = "flex";


};

// Edit Patient

window.editPatient = function(index){


selectedPatientIndex = index;

viewPatient(index);


};

// Update Patient

document
.getElementById("updatePatientBtn")
.addEventListener("click",()=>{


const patients =
JSON.parse(
    localStorage.getItem("patients")
) || [];

patients[selectedPatientIndex] = {

    ...patients[selectedPatientIndex],

    name:
    document.getElementById(
    "editName").value,

    age:
    document.getElementById(
    "editAge").value,

    gender:
    document.getElementById(
    "editGender").value,

    mobile:
    document.getElementById(
    "editMobile").value,

    doctor:
    document.getElementById(
    "editDoctor").value,

    department:
    document.getElementById(
    "editDepartment").value

};

localStorage.setItem(
    "patients",
    JSON.stringify(patients)
);

alert(
"Patient Updated Successfully"
);

modal.style.display = "none";

loadPatients();


});

// Print OP

window.printPatient = function(index){


const patients =
JSON.parse(
    localStorage.getItem("patients")
) || [];

const patient =
patients[index];

const printWindow =
window.open("", "_blank");

printWindow.document.write(`

<html>

<head>

<title>OP Sheet</title>

<style>

body{
    font-family:Arial,sans-serif;
    padding:20px;
}

.header{
    border-bottom:2px solid #0F4C81;
    margin-bottom:20px;
    padding-bottom:10px;
}

.line{
    height:35px;
    border-bottom:1px dashed #ccc;
}

</style>

</head>

<body>

    <div class="header">

        <h1>ABC MULTISPECIALITY HOSPITAL</h1>

        <p>Patient ID:
        ${patient.patientId}</p>

        <p>Name:
        ${patient.name}</p>

        <p>Age:
        ${patient.age}</p>

        <p>Gender:
        ${patient.gender}</p>

        <p>Doctor:
        ${patient.doctor}</p>

    </div>

    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>

</body>

</html>

`);

printWindow.document.close();

printWindow.print();


};

// Search

document
.getElementById("searchBtn")
.addEventListener("click",()=>{


const search =
document
.getElementById("searchInput")
.value
.toLowerCase();

const rows =
patientTable.querySelectorAll("tr");

rows.forEach(row=>{

    row.style.display =
    row.innerText
    .toLowerCase()
    .includes(search)
    ? ""
    : "none";

});


});

// Close Modal

closeModal.addEventListener("click",()=>{

modal.style.display = "none";


});
