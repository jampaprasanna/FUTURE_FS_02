const API = "http://localhost:3000/leads";

// Load leads
function loadLeads() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        let html = "";
        data.forEach(l => {
            html += `
            <div class="card">
                <h3>${l.name}</h3>
                <p>📞 ${l.phone}</p>
                <p>📧 ${l.email}</p>
                <p>📌 ${l.status}</p>
                <button onclick="deleteLead(${l.id})">Delete</button>
            </div>
            `;
        });
        document.getElementById("leadList").innerHTML = html;
    });
}

// Add lead
function addLead() {
    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            status: document.getElementById("status").value
        })
    })
    .then(() => {
        loadLeads();
        clearForm();
    });
}

// Delete lead
function deleteLead(id) {
    fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => loadLeads());
}

// Clear form
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
}

loadLeads();