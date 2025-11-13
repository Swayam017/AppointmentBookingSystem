document.getElementById("bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        service: document.getElementById("service").value
    };

    const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    alert(await res.text());
    loadAppointments();
});

async function loadAppointments() {
    const res = await fetch("/api/appointments");
    const appointments = await res.json();

    const tbody = document.querySelector("#appointmentTable tbody");
    tbody.innerHTML = "";

    appointments.forEach(a => {
        tbody.innerHTML += `
        <tr>
            <td>${a.name}</td>
            <td>${a.email}</td>
            <td>${a.date}</td>
            <td>${a.time}</td>
            <td>${a.service}</td>
        </tr>`;
    });
}

loadAppointments();
