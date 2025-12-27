const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const upperCheck = document.getElementById("upperCheck");
const lowerCheck = document.getElementById("lowerCheck");
const numberCheck = document.getElementById("numberCheck");
const symbolCheck = document.getElementById("symbolCheck");

const passwordBox = document.getElementById("passwordBox");
const copyButton = document.getElementById("copyButton");
const copyNotification = document.getElementById("copyNotification");

const strengthLabel = document.getElementById("strengthLabel");
const bar1 = document.getElementById("bar1");
const bar2 = document.getElementById("bar2");
const bar3 = document.getElementById("bar3");
const bar4 = document.getElementById("bar4");

const genButton = document.getElementById("genButton");

const caseObj = {
  upperCheck: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowerCheck: "abcdefghijklmnopqrstuvwxyz",
  numberCheck: "0123456789",
  symbolCheck: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
  updateStrength();
});

[upperCheck, lowerCheck, numberCheck, symbolCheck].forEach((i) =>
  i.addEventListener("change", updateStrength)
);

function updateStrength() {
  let count = 0;
  if (upperCheck.checked) count++;
  if (lowerCheck.checked) count++;
  if (numberCheck.checked) count++;
  if (symbolCheck.checked) count++;

  [bar1, bar2, bar3, bar4].forEach((bar) => (bar.className = "strength-bar"));

  if (count <= 1) {
    strengthLabel.textContent = "TOO WEAK!";
    bar1.classList.add("filled", "too-weak");
  } else if (count === 2) {
    strengthLabel.textContent = "WEAK";
    bar1.classList.add("filled", "weak");
    bar2.classList.add("filled", "weak");
  } else if (count === 3) {
    strengthLabel.textContent = "MEDIUM";
    bar1.classList.add("filled", "medium");
    bar2.classList.add("filled", "medium");
    bar3.classList.add("filled", "medium");
  } else {
    strengthLabel.textContent = "STRONG";
    bar1.classList.add("filled", "strong");
    bar2.classList.add("filled", "strong");
    bar3.classList.add("filled", "strong");
    bar4.classList.add("filled", "strong");
  }
}

genButton.addEventListener("click", () => {
  const length = lengthSlider.value;
  if (length === 0) {
    alert("Parol uzunligini tanlang!");
    return;
  }

  let chars = "";
  if (upperCheck.checked) chars += caseObj.upperCheck;
  if (lowerCheck.checked) chars += caseObj.lowerCheck;
  if (numberCheck.checked) chars += caseObj.numberCheck;
  if (symbolCheck.checked) chars += caseObj.symbolCheck;

  if (!chars) {
    alert("Kamida bitta belgi turini tanlang!");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  passwordBox.textContent = password;
  passwordBox.classList.remove("placeholder");
});

copyButton.addEventListener("click", () => {
  if (passwordBox.classList.contains("placeholder")) {
    alert("Avval parol yarating!");
    return;
  }

  navigator.clipboard.writeText(passwordBox.textContent);
  copyNotification.classList.add("show");
  setTimeout(() => copyNotification.classList.remove("show"), 2000);
});

updateStrength();
