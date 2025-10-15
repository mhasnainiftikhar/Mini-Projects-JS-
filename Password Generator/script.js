let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let special = document.getElementById("special");
let numbers = document.getElementById("numbers");
let button = document.getElementById("createBtn");
let copyIcon = document.getElementById("copyicon");

// ✅ Show initial slider value
sliderValue.textContent = inputSlider.value;

// ✅ Update slider value dynamically
inputSlider.addEventListener("input", () => {
  sliderValue.textContent = inputSlider.value;
});

// ✅ Character sets
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const allNumbers = "0123456789";
const allSymbols = "~!@#$%^&*";

// ✅ Generate Password Function
function generatePassword() {
  let genPassword = "";
  let allChars = "";

  allChars += lowercase.checked ? lowerChars : "";
  allChars += uppercase.checked ? upperChars : "";
  allChars += numbers.checked ? allNumbers : "";
  allChars += special.checked ? allSymbols : "";

  if (allChars.length === 0) {
    return "";
  }

  for (let i = 0; i < inputSlider.value; i++) {
    genPassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
  }

  return genPassword;
}

// ✅ Generate Button Action
button.addEventListener("click", () => {
  passBox.value = generatePassword();
  copyIcon.innerText = "content_copy";
  copyIcon.title = "Copy Password";
});

// ✅ Copy to Clipboard
copyIcon.addEventListener("click", () => {
  if (passBox.value.length > 0) {
    navigator.clipboard.writeText(passBox.value);
    copyIcon.innerText = "check";
    copyIcon.title = "Password Copied!";

    setTimeout(() => {
      copyIcon.innerText = "content_copy";
      copyIcon.title = "Copy Password";
    }, 1500);
  }
});
