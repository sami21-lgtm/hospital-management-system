
let patients = [
    { id: "P-1001", name: "Rahim Ali", age: 45, gender: "Male", department: "Cardiology", status: "Admitted" },
    { id: "P-1002", name: "Sultana Begum", age: 29, gender: "Female", department: "ICU", status: "Admitted" },
    { id: "P-1003", name: "Farhan Ahmed", age: 12, gender: "Male", department: "Pediatrics", status: "Admitted" }
];

let totalBeds = 20;


const patientForm = document.getElementById('patient-form');
const patientTableBody = document.getElementById('patient-table-body');
const totalPatientsEl = document.getElementById('total-patients');
const availableBedsEl = document.getElementById('available-beds');


function renderTable() {
    patientTableBody.innerHTML = '';
    
    patients.forEach((patient) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${patient.id}</strong></td>
            <td>${patient.name}</td>
            <td>${patient.age}</td>
            <td>${patient.gender}</td>
            <td>${patient.department}</td>
            <td><span class="status-badge status-admitted">${patient.status}</span></td>
            <td>
                <button class="btn-discharge" onclick="dischargePatient('${patient.id}')" title="Discharge Patient">
                    <i class="fa-solid fa-circle-xmark"></i>
                </button>
            </td>
        `;
        patientTableBody.appendChild(row);
    });

   
    totalPatientsEl.textContent = patients.length;
    availableBedsEl.textContent = totalBeds - patients.length;
}


patientForm.addEventListener('submit', function(e) {
    e.preventDefault();

   
    if (patients.length >= totalBeds) {
        alert("Sorry, no hospital beds available right now!");
        return;
    }

    const name = document.getElementById('pName').value;
    const age = document.getElementById('pAge').value;
    const gender = document.getElementById('pGender').value;
    const department = document.getElementById('pDepartment').value;
    
    const newId = `P-${Math.floor(1000 + Math.random() * 9000)}`;

    const newPatient = {
        id: newId,
        name: name,
        age: age,
        gender: gender,
        department: department,
        status: "Admitted"
    };

    patients.push(newPatient);
    renderTable();

  
    patientForm.reset();
});


function dischargePatient(id) {
    if (confirm("Are you sure you want to discharge this patient?")) {
        patients = patients.filter(patient => patient.id !== id);
        renderTable();
    }
}


document.addEventListener("DOMContentLoaded", renderTable);
