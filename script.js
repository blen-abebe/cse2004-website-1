const themeBtn = document.getElementById("themeBtn");
const faqBtn = document.getElementById("faqBtn");
const faqPanel = document.getElementById("faqPanel");

// Theme toggle interaction
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeBtn.setAttribute("aria-pressed", String(isLight));
});

// Show/hide FAQ interaction
faqBtn.addEventListener("click", () => {
  const isHidden = faqPanel.classList.contains("hidden");
  faqPanel.classList.toggle("hidden");

  faqBtn.textContent = isHidden ? "Hide FAQ" : "Show FAQ";
  faqBtn.setAttribute("aria-expanded", String(isHidden));
});
