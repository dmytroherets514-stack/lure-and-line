// LOGIN POPUP

const loginBtn =
  document.getElementById("loginBtn");

const loginPopup =
  document.getElementById("loginPopup");

const closeLogin =
  document.getElementById("closeLogin");

// OPEN

loginBtn.onclick = () => {

  loginPopup.classList.add("active");

};

// CLOSE

closeLogin.onclick = () => {

  loginPopup.classList.remove("active");

};

// LOGIN VALIDATION

document
.getElementById("submitLogin")
.onclick = () => {

  const name =
    document.getElementById("name")
    .value.trim();

  const password =
    document.getElementById("password")
    .value.trim();

  const dob =
    document.getElementById("dob")
    .value;

  const message =
    document.getElementById("loginMessage");

  // EMPTY CHECK

  if (!name || !password || !dob) {

    message.style.color = "red";

    message.innerText =
      "❌ Please fill in all fields";

    return;
  }

  // SUCCESS

  message.style.color = "green";

  message.innerText =
    `✅ Account confirmed! Welcome ${name}`;

};