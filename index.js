const display = document.getElementById("display");
const fileInput = document.getElementById("fileInput");
const viewFileBtn = document.getElementById("viewFileBtn");

let password = "";
let specialMessage = "";
let isPasswordSet = false;
let storedFile = null;

// Ensure keyboard focus
window.onload = () => {
  display.setAttribute("tabindex", "0");
  display.focus();
};

function appendToDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  const input = display.value;

  // STEP 1: Set password + message
  if (!isPasswordSet) {
    if (!input) {
      alert("Enter a password first.");
      return;
    }

    password = input;
    specialMessage = prompt("Enter your special message:");

    if (!specialMessage) {
      alert("Message cannot be empty.");
      return;
    }

    isPasswordSet = true;
    display.value = "";
    alert("Password and message saved.");

    // Enable file upload
    fileInput.style.display = "inline-block";
    fileInput.onchange = (e) => {
      storedFile = e.target.files[0];
      alert(`File "${storedFile.name}" stored successfully.`);
      fileInput.style.display = "none";
    };
    return;
  }

  // STEP 2: Unlock message
  if (input === password) {
    display.value = specialMessage;

    // Show file if exists
    if (storedFile) {
      viewFileBtn.style.display = "inline-block";
      viewFileBtn.onclick = () => {
        const url = URL.createObjectURL(storedFile);
        window.open(url, "_blank");
      };
    }
    return;
  }

  // STEP 3: Normal calculation
  try {
    display.value = eval(input);
  } catch {
    display.value = "Error";
  }
}

/* ⌨️ Keyboard support */
window.addEventListener("keydown", (event) => {
  const key = event.key;

  if (key >= "0" && key <= "9") {
    appendToDisplay(key);
    return;
  }

  if ("+-*/.".includes(key)) {
    appendToDisplay(key);
    return;
  }

  if (key === "Enter") {
    event.preventDefault();
    calculate();
    return;
  }

  if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
    return;
  }

  if (key === "Escape") {
    clearDisplay();
    return;
  }
});
