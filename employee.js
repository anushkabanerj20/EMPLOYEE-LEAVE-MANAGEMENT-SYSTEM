// Load and display only this employee's leave requests
window.onload = function () {
  displayLeaveBalance();
  displayMyLeaves();
};

function applyLeave() {
  const type = document.getElementById("leaveType").value;
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  if (!type || !start || !end) {
    alert("Please fill all fields");
    return;
  }

  const employeeId = localStorage.getItem("employeeId");

  if (!employeeId) {
    alert("Employee not logged in");
    window.location.href = "index.html";
    return;
  }

  // Get existing leave requests
  let leaveRequests = JSON.parse(localStorage.getItem("leaveRequests")) || [];

  // Add new leave request
  leaveRequests.push({
    employeeId: employeeId,
    type: type,
    start: start,
    end: end,
    status: "Pending"
  });

  // Save back to localStorage
  localStorage.setItem("leaveRequests", JSON.stringify(leaveRequests));

  alert("Leave request submitted successfully!");

  // Clear form
  document.getElementById("leaveType").value = "";
  document.getElementById("startDate").value = "";
  document.getElementById("endDate").value = "";

  // Refresh leave list
  displayMyLeaves();
}

function displayMyLeaves() {
  const employeeId = localStorage.getItem("employeeId");
  const leaveRequests = JSON.parse(localStorage.getItem("leaveRequests")) || [];
  const container = document.getElementById("leaveStatus");

  if (!container) return;

  container.innerHTML = "";

  const myLeaves = leaveRequests.filter(
    leave => leave.employeeId === employeeId
  );

  if (myLeaves.length === 0) {
    container.innerHTML = "<p>No leave requests submitted yet.</p>";
    return;
  }

  myLeaves.forEach(leave => {
    const p = document.createElement("p");
    p.innerHTML = `
      <strong>${leave.type}</strong>
      (${leave.start} → ${leave.end}) :
      <span>${leave.status}</span>
    `;
    container.appendChild(p);
  });
}

function logout() {
  localStorage.removeItem("employeeId");
  window.location.href = "index.html";
}

function displayLeaveBalance() {
  const employeeId = localStorage.getItem("employeeId");
  const balances = JSON.parse(localStorage.getItem("leaveBalances")) || {};
  const balance = balances[employeeId];

  if (!balance) return;

  document.getElementById("vacationBalance").innerText = balance.vacation;
  document.getElementById("sickBalance").innerText = balance.sick;
}
