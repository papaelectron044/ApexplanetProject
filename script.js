let appointments = [];

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function addAppointment() {
    let name = document.getElementById("name").value;
    let service = document.getElementById("service").value;
    let time = document.getElementById("time").value;

    if (name === "" || service === "" || time === "") {
        alert("Please fill all fields");
        return;
    }

    let obj = { name, service, time };
    appointments.push(obj);
    displayAppointments();

    document.getElementById("name").value = "";
    document.getElementById("service").value = "";
    document.getElementById("time").value = "";
}

function displayAppointments() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    appointments.forEach((item, index) => {
        list.innerHTML += `
            <div class="appointment card">
                <div>
                    <b>${item.name}</b><br>
                    ${item.service} - ${item.time}
                </div>
                <button class="delete" onclick="deleteAppointment(${index})">X</button>
            </div>
        `;
    });
}

function deleteAppointment(index) {
    appointments.splice(index, 1);
    displayAppointments();
}