document.addEventListener("DOMContentLoaded", () => {
  const flashDiv = document.getElementById("flash");
  if (!flashDiv) return;

  flashDiv.addEventListener("click", () => {
    flashDiv.style.display = "none";
  });
});
