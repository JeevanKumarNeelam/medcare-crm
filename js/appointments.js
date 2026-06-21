lucide.createIcons();

const tokenField =
document.getElementById("tokenNo");

const appointmentTable =
document.getElementById("appointmentTable");

// Generate Token Number

function generateToken(){

    const appointments =
    JSON.parse(
        localStorage.getItem("appointments")
    ) || [];

    return "APT" +
    String(appointments.length + 1)
    .padStart(4,"0");

}

if(tokenField){
    tokenField.value =
    generateToken();
}

// Load Appointments

loadAppointments();

// Book Appointment

document
.querySelector(".save-btn")
.addEventListener("click",()=>{

    const appointment = {

        token:
        document.getElementById("tokenNo").value,

        patientName:
        document.getElementById("patientName").value,

        mobile:
        document.getElementById("mobileNumber").value,

        doctor:
        document.getElementById("doctor").value,

        date:
        document.getElementById("appointmentDate").value,

        time:
        document.getElementById("appointmentTime").value,

        type:
        document.getElementById("appointmentType").value,

        status:
        "Scheduled"

    };

    if(
        appointment.patientName === "" ||
        appointment.mobile === ""
    ){

        alert(
        "Please fill required fields"
        );

        return;

    }

    const appointments =
    JSON.parse(
        localStorage.getItem("appointments")
    ) || [];

    appointments.push(appointment);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    alert(
    "Appointment Booked Successfully"
    );

    location.reload();

});


// Load Appointment Table

function loadAppointments(){

    const appointments =
    JSON.parse(
        localStorage.getItem("appointments")
    ) || [];

    if(!appointmentTable){
        return;
    }

    appointmentTable.innerHTML = "";

    appointments.forEach((item,index)=>{

        appointmentTable.innerHTML += `

        <tr>

            <td>${item.token}</td>

            <td>${item.patientName}</td>

            <td>${item.mobile}</td>

            <td>${item.doctor}</td>

            <td>${item.date}</td>

            <td>${item.time}</td>

            <td>${item.type}</td>

            <td>${item.status}</td>

            <td>

                <button
                class="view-btn"
                onclick="completeAppointment(${index})">
                Complete
                </button>

                <button
                class="edit-btn"
                onclick="deleteAppointment(${index})">
                Delete
                </button>

            </td>

        </tr>

        `;

    });

}


// Complete Appointment

window.completeAppointment =
function(index){

    const appointments =
    JSON.parse(
        localStorage.getItem("appointments")
    ) || [];

    appointments[index].status =
    "Completed";

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    loadAppointments();

};


// Delete Appointment

window.deleteAppointment =
function(index){

    const confirmDelete =
    confirm(
    "Delete Appointment?"
    );

    if(!confirmDelete){
        return;
    }

    const appointments =
    JSON.parse(
        localStorage.getItem("appointments")
    ) || [];

    appointments.splice(index,1);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    loadAppointments();

};