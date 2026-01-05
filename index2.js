const display = document.getElementById("display");
const fileInput = document.getElementById("fileInput");
const viewFileBtn = document.getElementById("viewFileBtn");

let messagePassword = null;
let specialMessage = "";
let filePassword = null;
let storedFile = null;

function calculate() {
  const input = display.value;

  // First-time special message password
  if (!messagePassword) {
    messagePassword = input;
    specialMessage = prompt("Enter your special message:");
    display.value = "";
    alert("Password and message stored!");
    return;
  }

  // Second password for file
  if (!filePassword && input !== messagePassword) {
    filePassword = input;
    alert("Password for file feature stored! Now select a file to upload.");
    fileInput.style.display = "inline-block";
    fileInput.onchange = (e) => {
      storedFile = e.target.files[0];
      alert(`File "${storedFile.name}" stored successfully!`);
      display.value = "";
      fileInput.style.display = "none";
    };
    return;
  }

  // Unlock special message
  if (input === messagePassword) {
    display.value = specialMessage;
    return;
  }

  // Unlock stored file
  if (input === filePassword) {
    if (storedFile) {
      display.value = `File stored: ${storedFile.name}`;
      viewFileBtn.style.display = "inline-block";
      viewFileBtn.onclick = () => {
        const url = URL.createObjectURL(storedFile);
        window.open(url, "_blank");
      };
    } else {
      display.value = "No file stored yet!";
    }
    return;
  }

  // Normal calculation
  try {
    display.value = eval(input);
  } catch (err) {
    display.value = "Error";
  }
}

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}
