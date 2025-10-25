// Load saved records when page opens
document.addEventListener("DOMContentLoaded", loadRecords);

document.getElementById("stockForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const record = {
    date: document.getElementById("date").value,
    itemName: document.getElementById("itemName").value,
    quantity: document.getElementById("quantity").value,
    type: document.getElementById("transactionType").value,
    jobName: document.getElementById("jobName").value,
    jobNumber: document.getElementById("jobNumber").value,
    notes: document.getElementById("notes").value
  };

  addRecordToTable(record);
  saveRecord(record);
  document.getElementById("stockForm").reset();
});

// Add record to the table visually
function addRecordToTable(record) {
  const table = document.getElementById("summaryTable").querySelector("tbody");
  const newRow = table.insertRow();

  newRow.insertCell(0).textContent = record.date;
  newRow.insertCell(1).textContent = record.itemName;
  newRow.insertCell(2).textContent = record.quantity;
  newRow.insertCell(3).textContent = record.type;
  newRow.insertCell(4).textContent = record.jobName;
  newRow.insertCell(5).textContent = record.jobNumber;
  newRow.insertCell(6).textContent = record.notes;
}

// Save new record to localStorage
function saveRecord(record) {
  const records = JSON.parse(localStorage.getItem("stockRecords")) || [];
  records.push(record);
  localStorage.setItem("stockRecords", JSON.stringify(records));
}

// Load saved records when the page starts
function loadRecords() {
  const records = JSON.parse(localStorage.getItem("stockRecords")) || [];
  records.forEach(addRecordToTable);
}
