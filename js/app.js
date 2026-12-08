const VALID_USERNAME = "designcodewithAV";
const VALID_PASSWORD = "12345";

const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const usernamePiece = document.getElementById("username-piece");
const passwordPiece = document.getElementById("password-piece");
const loginButton = document.getElementById("login-btn");
const toast = document.getElementById("toast");
const resetButton = document.getElementById("reset-btn");

let usernameCorrect = false;
let passwordCorrect = false;
let toastTimer;

function showMessage(message, type = "error") {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.className = `toast show ${type === "success" ? "success" : ""}`;
  toastTimer = window.setTimeout(() => {
    toast.className = "toast";
  }, 2400);
}

function validatePiece(input, piece, expected) {
  const isCorrect = input.value === expected;
  piece.classList.toggle("wrong", input.value.length > 0 && !isCorrect);
  piece.classList.toggle("fixed", isCorrect);
  return isCorrect;
}

usernameInput.addEventListener("input", () => {
  usernameCorrect = validatePiece(usernameInput, usernamePiece, VALID_USERNAME);
  if (usernameCorrect) {
    usernamePiece.classList.remove("wrong");
    document.getElementById("username-slot").classList.add("filled");
  } else {
    document.getElementById("username-slot").classList.remove("filled");
  }
});

passwordInput.addEventListener("input", () => {
  passwordCorrect = validatePiece(passwordInput, passwordPiece, VALID_PASSWORD);
  if (passwordCorrect) {
    passwordPiece.classList.remove("wrong");
    document.getElementById("password-slot").classList.add("filled");
  } else {
    document.getElementById("password-slot").classList.remove("filled");
  }
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!usernameCorrect || !passwordCorrect) {
    showMessage("Wrong password please");
    if (!usernameCorrect) usernamePiece.classList.add("wrong");
    if (!passwordCorrect) passwordPiece.classList.add("wrong");
    return;
  }

  loginButton.classList.add("fixed");
  loginButton.disabled = true;
  showMessage("Login Successful", "success");
});

resetButton.addEventListener("click", () => {
  form.reset();
  usernameCorrect = false;
  passwordCorrect = false;
  usernamePiece.classList.remove("fixed", "wrong");
  passwordPiece.classList.remove("fixed", "wrong");
  loginButton.classList.remove("fixed");
  loginButton.disabled = false;
  document.querySelectorAll(".slot").forEach(slot => slot.classList.remove("filled"));
  toast.className = "toast";
  window.clearTimeout(toastTimer);
});
