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

        opNo:
            "OP" +
            String(storedPatients.length + 1)
            .padStart(5,"0"),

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

printBtn.addEventListener("click", () => {

    if (!currentPatient) {
        alert("Please Generate OP First");
        return;
    }

    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
<!DOCTYPE html>
<html>
<head>
<title>OP Sheet - ${currentPatient.patientId}</title>
<style>

@page{
    size:A4;
    margin:0;
}

*{
    box-sizing:border-box;
}

body{
    margin:0;
    padding:0;
    font-family:Arial, Helvetica, sans-serif;
    color:#1a1a1a;
    -webkit-print-color-adjust:exact;
    print-color-adjust:exact;
    color-adjust:exact;
}

.hospital-bar,
.bottom-bar{
    -webkit-print-color-adjust:exact;
    print-color-adjust:exact;
    color-adjust:exact;
}

.sheet{
    width:210mm;
    height:297mm;
    display:flex;
    flex-direction:column;
}

.header{
    display:flex;
    align-items:flex-start;
    gap:18px;
    padding:34px 42px 16px 42px;
}

.header .logo{
    flex-shrink:0;
    margin-top:2px;
}

.header .doc-info h1{
    margin:0 0 6px 0;
    font-size:28px;
    font-weight:800;
    letter-spacing:0.3px;
}

.header .doc-info p{
    margin:2px 0;
    font-size:13px;
    color:#2b2b2b;
}

.hospital-bar{
    background:#2bc4b6;
    color:#ffffff;
    text-align:center;
    padding:9px 0;
    font-size:14px;
    font-weight:500;
    letter-spacing:0.3px;
}

.patient-info{
    padding:22px 42px 6px 42px;
}

.patient-info .row{
    display:flex;
    justify-content:space-between;
    font-size:14px;
    margin-bottom:18px;
}

.patient-info .field{
    display:flex;
    align-items:baseline;
    gap:6px;
}

.patient-info .field .label{
    font-weight:700;
    white-space:nowrap;
}

.patient-info .field .value{
    border-bottom:1px solid #8a8a8a;
    padding:0 4px 2px 4px;
    min-width:80px;
}

.patient-info .row2 .field.name .value{
    min-width:280px;
}

.rx-area{
    flex:1;
    padding:0 42px;
}

.footer{
    padding:0 42px 26px 42px;
    display:flex;
    justify-content:flex-end;
}

.signature{
    text-align:center;
    width:220px;
}

.signature .sign-line{
    border-top:1px solid #1a1a1a;
    margin-bottom:6px;
}

.signature .doc-name{
    font-weight:700;
    font-size:14px;
    margin:0;
}

.signature .sig-label{
    font-size:11px;
    color:#555555;
    font-style:italic;
    margin:2px 0;
}

.signature .regd{
    font-size:11px;
    color:#555555;
    margin:2px 0 0 0;
}

.bottom-bar{
    background:#2bc4b6;
    height:16px;
    width:100%;
}

</style>
</head>
<body>

<div class="sheet">

    <div class="header">
        <div class="logo">
            <svg width="58" height="58" viewBox="0 0 24 24" fill="none">
                <line x1="12" y1="4" x2="12" y2="20" stroke="#1a1a1a" stroke-width="1.4"/>
                <path d="M12 6 C 8 4, 4 5, 3 8 C 6 8.3, 9 7.3, 12 8 Z" fill="#1a1a1a"/>
                <path d="M12 6 C 16 4, 20 5, 21 8 C 18 8.3, 15 7.3, 12 8 Z" fill="#1a1a1a"/>
                <path d="M12 8 C 8 9, 8 11, 12 12 C 16 13, 16 15, 12 16 C 8 17, 8 19, 12 20" fill="none" stroke="#1a1a1a" stroke-width="1.3"/>
                <path d="M9.3 20 L14.7 20 L13 22 L11 22 Z" fill="#1a1a1a"/>
            </svg>
        </div>
        <div class="doc-info">
            <h1>Dr. Mukesh Varma</h1>
            <p>MBBS, MS (Orthopedic)</p>
            <p>Consultant Orthopedic Surgeon</p>
        </div>
    </div>

    <div class="hospital-bar">Mukesh Hospital, Khammam, Telangana - 507209</div>

    <div class="patient-info">
        <div class="row row1">
            <div class="field"><span class="label">Patient ID:</span><span class="value">${currentPatient.patientId}</span></div>
            <div class="field"><span class="label">OP NO:</span><span class="value">${currentPatient.opNo}</span></div>
            <div class="field"><span class="label">Date:</span><span class="value">${currentPatient.date}</span></div>
        </div>
        <div class="row row2">
            <div class="field name"><span class="label">Patient Name:</span><span class="value">${currentPatient.name}</span></div>
            <div class="field"><span class="label">Age/Sex:</span><span class="value">${currentPatient.age} / ${currentPatient.gender}</span></div>
        </div>
    </div>

    <div class="rx-area"></div>

    <div class="footer">
        <div class="signature">
            <div class="sign-line"></div>
            <p class="doc-name">Dr. Mukesh Varma</p>
            <p class="sig-label">(Signature)</p>
            <p class="regd">Regd No: 99889</p>
        </div>
    </div>

    <div class="bottom-bar"></div>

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