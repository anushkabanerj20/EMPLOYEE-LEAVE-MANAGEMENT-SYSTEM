function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "emp@test.com" && password === "1234") {
    localStorage.setItem("employeeId", "EMP001");
    window.location.href = "employee.html";
  } 
  else if (email === "mgr@test.com" && password === "1234") {
    localStorage.setItem("employeeId", "MGR001");
    window.location.href = "manager.html";
  } 
  else {
    alert("Invalid credentials");
  }
}
