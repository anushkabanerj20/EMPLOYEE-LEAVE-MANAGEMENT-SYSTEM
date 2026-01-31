window.onload = function () {
  loadLeaves();
};

function loadLeaves() {
  const leaveRequests = JSON.parse(localStorage.getItem("leaveRequests")) || [];
  const table = document.getElementById("leaveTable");

  table.innerHTML = "";

  leaveRequests.forEach((leave, index) => {
    table.innerHTML += `
      <tr>
        <td>${leave.employeeId}</td>
        <td>${leave.type}</td>
        <td>${leave.start}</td>
        <td>${leave.end}</td>
        <td><strong>${leave.status}</strong></td>
        <td>
          <button class="action-btn approve"
            onclick="updateStatus(${index}, 'Approved')">
            Approve
          </button>
          <button class="action-btn reject"
            onclick="updateStatus(${index}, 'Rejected')">
            Reject
          </button>
        </td>
      </tr>
    `;
  });
}

function updateStatus(index, status) {
  let leaveRequests = JSON.parse(localStorage.getItem("leaveRequests"));
  let leaveBalances = JSON.parse(localStorage.getItem("leaveBalances"));

  const leave = leaveRequests[index];

  if (status === "Approved" && leave.status !== "Approved") {
    const empId = leave.employeeId;
    const days =
      (new Date(leave.end) - new Date(leave.start)) / (1000 * 60 * 60 * 24) + 1;

    if (leave.type === "Vacation") {
      leaveBalances[empId].vacation -= days;
    } else if (leave.type === "Sick") {
      leaveBalances[empId].sick -= days;
    }
  }

  leave.status = status;

  localStorage.setItem("leaveRequests", JSON.stringify(leaveRequests));
  localStorage.setItem("leaveBalances", JSON.stringify(leaveBalances));

  loadLeaves();
}

function logout() {
  // OPTIONAL but clean
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
