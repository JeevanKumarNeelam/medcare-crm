// Initialize Lucide Icons
lucide.createIcons();

let currentPatient = null;

// Auto Generate Patient ID

const patientIdInput =
document.getElementById("patientId");

const storedPatients =
JSON.parse(localStorage.getItem("patients")) || [];

patientIdInput.value =
"PAT" +
String(storedPatients.length + 1).padStart(5,"0");

// Buttons

const generateBtn =
document.querySelector(".generate-btn");

const printBtn =
document.querySelector(".print-btn");

const saveBtn =
document.querySelector(".save-btn");

// Generate OP

generateBtn.addEventListener("click", () => {


try {

    const inputs =
    document.querySelectorAll("input");

    const selects =
    document.querySelectorAll("select");

    const textarea =
    document.querySelector("textarea");

    currentPatient = {

        patientId:
        inputs[0].value,

        name:
        inputs[1].value.trim(),

        age:
        inputs[2].value.trim(),

        gender:
        selects[0].value,

        mobile:
        inputs[3].value.trim(),

        doctor:
        selects[1].value,

        department:
        selects[2].value,

        address:
        textarea.value.trim(),

        date:
        new Date().toLocaleDateString()

    };

    if(
        currentPatient.name === "" ||
        currentPatient.age === "" ||
        currentPatient.mobile === ""
    ){

        alert(
        "Please fill Patient Name, Age and Mobile Number"
        );

        return;
    }

    let patients =
    JSON.parse(
        localStorage.getItem("patients")
    ) || [];

    patients.push(currentPatient);

    localStorage.setItem(
        "patients",
        JSON.stringify(patients)
    );

    alert(
        "OP Generated Successfully\n\nPatient ID : "
        + currentPatient.patientId
    );

    console.log(currentPatient);

} catch(error){

    console.error(error);

    alert(
    "Error generating OP. Check console."
    );

}


});

// Save Patient

saveBtn.addEventListener("click", () => {


alert(
"Use Generate OP Button"
);


});

// Print OP

printBtn.addEventListener("click", () => {


if(!currentPatient){

    alert(
    "Please Generate OP First"
    );

    return;
}

const printWindow =
window.open(
    "",
    "_blank",
    "width=900,height=1200"
);

printWindow.document.write(`

<!DOCTYPE html>

<html>

<head>

<title>OP Sheet</title>

<style>

body{
    font-family:Arial,sans-serif;
    margin:0;
    padding:25px;
    background:#fff;
}

.header{
    border-bottom:3px solid #0F4C81;
    padding-bottom:15px;
    margin-bottom:20px;
}

.hospital-name{
    font-size:28px;
    font-weight:bold;
    color:#0F4C81;
}

.info{
    margin-top:20px;
}

.info p{
    margin:8px 0;
    font-size:14px;
}

.prescription{
    margin-top:30px;
}

.line{
    height:35px;
    border-bottom:1px dashed #ccc;
}

</style>

</head>

<body>

    <div class="header">

        <div class="hospital-name">
            ABC MULTISPECIALITY HOSPITAL
        </div>

        <p>Hospital Address</p>

        <p>Phone: +91 9876543210</p>

    </div>

    <div class="info">

        <p><strong>Patient ID:</strong>
        ${currentPatient.patientId}</p>

        <p><strong>Name:</strong>
        ${currentPatient.name}</p>

        <p><strong>Age:</strong>
        ${currentPatient.age}</p>

        <p><strong>Gender:</strong>
        ${currentPatient.gender}</p>

        <p><strong>Mobile:</strong>
        ${currentPatient.mobile}</p>

        <p><strong>Doctor:</strong>
        ${currentPatient.doctor}</p>

        <p><strong>Department:</strong>
        ${currentPatient.department}</p>

    </div>

    <div class="prescription">

        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>
        <div class="line"></div>

    </div>

</body>

</html>

`);

printWindow.document.close();

setTimeout(() => {

    printWindow.focus();

    printWindow.print();

}, 500);


});
