let employees = ["Agha", "Ali", "Sara", "Zara", "Usman", "Hina", "Omar"];

let checkBtn = document.getElementById("checkBtn");

checkBtn.onclick = function() {
    let name = document.getElementById("employeeName").value.trim();
    let found = false;

    for (let i = 0; i < employees.length; i++) {
        if (employees[i].toLowerCase() === name.toLowerCase()) {
            found = true;
            break;
        }
    }

    let result = document.getElementById("result");
    if (found) {
        result.innerText = "✅ Present in today’s attendance list";
        result.style.color = "green";
    } else {
        result.innerText = "❌ Absent today";
        result.style.color = "red";
    }
}
