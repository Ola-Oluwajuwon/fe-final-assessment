// DOM Elements
const form = document.getElementById("assessmentForm");
const submitBtn = document.getElementById("submitBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const successMessage = document.getElementById("successMessage");
const questions = document.querySelectorAll(".question");

// Total number of questions
const totalQuestions = 100;
let answeredQuestions = 0;

// Track answered questions
const answeredSet = new Set();

// Function to update progress
function updateProgress() {
  answeredQuestions = answeredSet.size;
  const percentage = (answeredQuestions / totalQuestions) * 100;

  // Update progress bar
  progressBar.style.width = percentage + "%";
  progressText.textContent = `${answeredQuestions}/${totalQuestions} Questions Answered`;

  // Enable submit button when all questions are answered
  if (answeredQuestions === totalQuestions) {
    submitBtn.disabled = false;
    submitBtn.style.cursor = "pointer";
  } else {
    submitBtn.disabled = true;
    submitBtn.style.cursor = "not-allowed";
  }
}

// Add event listeners to all radio buttons
for (let i = 1; i <= totalQuestions; i++) {
  const radioButtons = document.querySelectorAll(`input[name="q${i}"]`);

  radioButtons.forEach((radio) => {
    radio.addEventListener("change", function () {
      if (this.checked) {
        answeredSet.add(this.name);
        updateProgress();
      }
    });
  });
}

// Form submission handler
form.addEventListener("submit", function (e) {
  // Check if all questions are answered
  if (answeredQuestions < totalQuestions) {
    e.preventDefault();
    alert(
      `Please answer all questions. You have answered ${answeredQuestions} out of ${totalQuestions} questions.`
    );
    return;
  }

  // Show success message after form submission
  setTimeout(function () {
    form.style.display = "none";
    successMessage.classList.add("show");

    // Scroll to top to see success message
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 100);
});

// Add visual feedback for question completion
questions.forEach((question, index) => {
  const radioButtons = question.querySelectorAll('input[type="radio"]');

  radioButtons.forEach((radio) => {
    radio.addEventListener("change", function () {
      // Add completed class to question
      if (!question.classList.contains("completed")) {
        question.classList.add("completed");
      }
    });
  });
});

// Prevent accidental page refresh
window.addEventListener("beforeunload", function (e) {
  if (answeredQuestions > 0 && answeredQuestions < totalQuestions) {
    e.preventDefault();
    e.returnValue = "You have unsaved changes. Are you sure you want to leave?";
    return e.returnValue;
  }
});

// Add smooth scrolling for better UX
document.querySelectorAll(".question").forEach((question, index) => {
  question.style.animationDelay = `${index * 0.05}s`;
});

// Initialize progress on page load
updateProgress();

// Fixed progress bar on scroll
const progressContainer = document.querySelector(".progress-container");
const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
  const headerBottom = header.offsetTop + header.offsetHeight;

  if (window.pageYOffset > headerBottom) {
    progressContainer.classList.add("fixed");
  } else {
    progressContainer.classList.remove("fixed");
  }
});

// Optional: Add keyboard navigation
document.addEventListener("keydown", function (e) {
  // Press Enter on focused radio button to select
  if (e.key === "Enter" && document.activeElement.type === "radio") {
    document.activeElement.click();
  }
});

// Add aria-live region for screen readers
progressText.setAttribute("aria-live", "polite");
progressText.setAttribute("aria-atomic", "true");

// Console message for developers
console.log(
  "%c Frontend Development Final Assessment",
  "color: #667eea; font-size: 20px; font-weight: bold;"
);
console.log(
  "%c Good luck with your assessment! 🚀",
  "color: #764ba2; font-size: 14px;"
);
console.log(`Total Questions: ${totalQuestions}`);
