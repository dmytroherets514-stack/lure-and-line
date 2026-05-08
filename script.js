// OPEN LOGIN
document.getElementById("loginBtn").onclick = () => {
  document.getElementById("loginPopup").classList.add("active");
};

// CLOSE LOGIN
document.getElementById("closeLogin").onclick = () => {
  document.getElementById("loginPopup").classList.remove("active");
};

// LOGIN BUTTON
document.getElementById("submitLogin").onclick = () => {

  const name = document.getElementById("name").value;
  const pass = document.getElementById("password").value;

  const message = document.getElementById("loginMessage");

  if (name === "" || pass === "") {

    message.textContent = "Please fill in all fields";
    message.style.color = "red";

  } else {

    message.textContent = "Login successful!";
    message.style.color = "green";

    setTimeout(() => {
      document.getElementById("loginPopup").classList.remove("active");
    }, 1000);
  }
};