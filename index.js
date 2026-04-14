let textarea = document.getElementById("text");
let count = document.getElementById("count");

textarea.addEventListener("input", function() {
  let length = textarea.value.length;
  count.innerText = "Length: " + length;

  if (length > 50) {
    count.innerText = "Maximum length is 50";
    count.classList.add("error");
  } else {
    count.classList.remove("error");
  }
});

function saveText() {
  localStorage.setItem("savedText", textarea.value);
  alert("Saved!");
}

function resetText() {
  textarea.value = "";
  count.innerText = "Length: 0";
}

function loadText() {
  let data = localStorage.getItem("savedText");
  if (data) {
    textarea.value = data;
    count.innerText = "Length: " + data.length;
  }
}
