const noteEl = document.getElementById("note");
const statusEl = document.getElementById("status");

let currentContent = "";

// Load saved note from localStorage
window.addEventListener("DOMContentLoaded", () => {
  const savedNote = localStorage.getItem("noteContent");
  if (savedNote) {
    noteEl.innerHTML = savedNote;
  }
  currentContent = noteEl.innerHTML;
});

// Clear status when typing or focusing
noteEl.addEventListener("focus", () => {
  statusEl.classList.remove("active");
  statusEl.textContent = "";
});

// Detect blur and save changes
noteEl.addEventListener("blur", () => {
  const newContent = noteEl.innerHTML.trim();

  if (currentContent === newContent) return;

  currentContent = newContent;
  localStorage.setItem("noteContent", newContent);

  statusEl.textContent = "✅ Note saved successfully!";
  statusEl.classList.add("active");

  setTimeout(() => {
    statusEl.classList.remove("active");
  }, 2000);
});
