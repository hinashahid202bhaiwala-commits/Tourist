const modal = document.getElementById("modal");
const authBtn = document.getElementById("authBtn");
const closeBtn = document.getElementById("closeBtn");
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

function openModal() {
  modal.classList.add("show");
}

function closeModal() {
  modal.classList.remove("show");
  message.textContent = "";
}

function showTab(tab) {
  message.textContent = "";

  if (tab === "login") {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
  } else {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
  }
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

function getUsers() {
  const saved = localStorage.getItem("users");

  if (saved) {
    return JSON.parse(saved);
  }

  return [];
}

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPass").value;

  const users = getUsers();

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      showMessage("This email is already registered. Please login.", "error");
      return;
    }
  }

  users.push({ name: name, email: email, password: password });
  localStorage.setItem("users", JSON.stringify(users));

  signupForm.reset();
  showTab("login");
  showMessage("Account created! Now please login.", "success");
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPass").value;

  const users = getUsers();
  let foundUser = null;

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      foundUser = users[i];
    }
  }

  if (foundUser === null) {
    showMessage("Wrong email or password.", "error");
    return;
  }

  localStorage.setItem("loggedInUser", foundUser.name);
  loginForm.reset();
  closeModal();
  updateButton();
});

function logout() {
  localStorage.removeItem("loggedInUser");
  updateButton();
}

function updateButton() {
  const name = localStorage.getItem("loggedInUser");

  if (name) {
    authBtn.textContent = "Hi, " + name + " (Logout)";
  } else {
    authBtn.textContent = "Login / Sign Up";
  }
}

authBtn.addEventListener("click", function () {
  if (localStorage.getItem("loggedInUser")) {
    logout();
  } else {
    showTab("login");
    openModal();
  }
});

closeBtn.addEventListener("click", closeModal);

loginTab.addEventListener("click", function () {
  showTab("login");
});

signupTab.addEventListener("click", function () {
  showTab("signup");
});

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

updateButton();
