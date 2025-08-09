// Brightness slider
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("brightness");
  if (slider) {
    slider.addEventListener("input", () => {
      document.body.style.filter = `brightness(${slider.value}%)`;
    });
  }

  // Click-grow animation
  document.querySelectorAll(".method-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.target.style.transform = "scale(1.2)";
      setTimeout(() => {
        e.target.style.transform = "scale(1)";
      }, 200);
    });
  });
});
