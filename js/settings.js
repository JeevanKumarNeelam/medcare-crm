lucide.createIcons();

loadDepartments();
loadDoctors();

// Hospital Information

document
.getElementById("saveHospitalBtn")
.addEventListener("click",()=>{


const hospital = {

    name:
    document.getElementById(
    "hospitalName").value,

    phone:
    document.getElementById(
    "hospitalPhone").value,

    email:
    document.getElementById(
    "hospitalEmail").value,

    address:
    document.getElementById(
    "hospitalAddress").value

};

localStorage.setItem(
    "hospital",
    JSON.stringify(hospital)
);

alert(
"Hospital Details Saved"
);


});

// Department Management

document
.getElementById("addDepartmentBtn")
.addEventListener("click",()=>{


const departmentName =
document
.getElementById("departmentName")
.value;

if(!departmentName){

    alert(
    "Enter Department Name"
    );

    return;

}

const departments =
JSON.parse(
    localStorage.getItem(
    "departments")
) || [];

departments.push(
    departmentName
);

localStorage.setItem(
    "departments",
    JSON.stringify(
    departments)
);

document
.getElementById(
"departmentName")
.value = "";

loadDepartments();


});

// Load Departments

function loadDepartments(){


const departments =
JSON.parse(
    localStorage.getItem(
    "departments")
) || [];

const table =
document.getElementById(
"departmentTable");

const dropdown =
document.getElementById(
"doctorDepartment");

table.innerHTML = "";

dropdown.innerHTML =
"<option>Select Department</option>";

departments.forEach(
(dept,index)=>{

    table.innerHTML += `

    <tr>

        <td>${dept}</td>

        <td>

            <button
            onclick="deleteDepartment(${index})">
            Delete
            </button>

        </td>

    </tr>

    `;

    dropdown.innerHTML += `

    <option>${dept}</option>

    `;

});


}

// Delete Department

window.deleteDepartment =
function(index){


const departments =
JSON.parse(
    localStorage.getItem(
    "departments")
) || [];

departments.splice(index,1);

localStorage.setItem(
    "departments",
    JSON.stringify(
    departments)
);

loadDepartments();


};

// Add Doctor

document
.getElementById("addDoctorBtn")
.addEventListener("click",()=>{


const doctor = {

    name:
    document.getElementById(
    "doctorName").value,

    qualification:
    document.getElementById(
    "doctorQualification").value,

    department:
    document.getElementById(
    "doctorDepartment").value,

    fee:
    document.getElementById(
    "consultationFee").value

};

const doctors =
JSON.parse(
    localStorage.getItem(
    "doctors")
) || [];

doctors.push(doctor);

localStorage.setItem(
    "doctors",
    JSON.stringify(doctors)
);

alert(
"Doctor Added Successfully"
);

loadDoctors();


});

// Load Doctors

function loadDoctors(){


const doctors =
JSON.parse(
    localStorage.getItem(
    "doctors")
) || [];

const table =
document.getElementById(
"doctorTable");

table.innerHTML = "";

doctors.forEach(
(doctor,index)=>{

    table.innerHTML += `

    <tr>

        <td>${doctor.name}</td>

        <td>${doctor.department}</td>

        <td>${doctor.fee}</td>

        <td>

            <button
            onclick="deleteDoctor(${index})">
            Delete
            </button>

        </td>

    </tr>

    `;

});


}

// Delete Doctor

window.deleteDoctor =
function(index){


const doctors =
JSON.parse(
    localStorage.getItem(
    "doctors")
) || [];

doctors.splice(index,1);

localStorage.setItem(
    "doctors",
    JSON.stringify(doctors)
);

loadDoctors();


};
