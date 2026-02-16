function showAlert() {
  alert("Thank you for visiting!");
}
function toggleSection() {
  const section = document.getElementById("mySection");

  if (section.style.display === "none") {
    section.style.display = "block";
  } else {
    section.style.display = "none";
  }
}
