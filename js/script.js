// DOM Elements
const form = document.getElementById("assessmentForm");
const submitBtn = document.getElementById("submitBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const successModal = document.getElementById("successModal");
const questions = document.querySelectorAll(".question");

// Total number of questions
const totalQuestions = 100;
let answeredQuestions = 0;

// Track answered questions
const answeredSet = new Set();

// Answer Key (from answer-key.json)
const answerKey = {
  1: "b",
  2: "b",
  3: "a",
  4: "c",
  5: "b",
  6: "b",
  7: "b",
  8: "b",
  9: "b",
  10: "b",
  11: "a",
  12: "a",
  13: "c",
  14: "b",
  15: "d",
  16: "a",
  17: "b",
  18: "a",
  19: "b",
  20: "b",
  21: "a",
  22: "b",
  23: "a",
  24: "b",
  25: "b",
  26: "b",
  27: "a",
  28: "b",
  29: "b",
  30: "b",
  31: "b",
  32: "b",
  33: "b",
  34: "b",
  35: "b",
  36: "b",
  37: "b",
  38: "b",
  39: "b",
  40: "b",
  41: "a",
  42: "b",
  43: "b",
  44: "b",
  45: "b",
  46: "b",
  47: "b",
  48: "b",
  49: "a",
  50: "b",
  51: "a",
  52: "b",
  53: "b",
  54: "b",
  55: "b",
  56: "b",
  57: "b",
  58: "b",
  59: "a",
  60: "b",
  61: "b",
  62: "b",
  63: "b",
  64: "b",
  65: "b",
  66: "b",
  67: "a",
  68: "b",
  69: "b",
  70: "b",
  71: "a",
  72: "b",
  73: "b",
  74: "b",
  75: "b",
  76: "b",
  77: "b",
  78: "b",
  79: "b",
  80: "b",
  81: "b",
  82: "b",
  83: "b",
  84: "b",
  85: "b",
  86: "b",
  87: "b",
  88: "b",
  89: "b",
  90: "b",
  91: "b",
  92: "b",
  93: "b",
  94: "b",
  95: "b",
  96: "b",
  97: "b",
  98: "b",
  99: "b",
  100: "b",
};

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

// Function to calculate score and mark answers
function markAssessment() {
  let score = 0;
  const results = [];

  for (let i = 1; i <= totalQuestions; i++) {
    const selectedAnswer = document.querySelector(
      `input[name="q${i}"]:checked`
    );
    const studentAnswer = selectedAnswer
      ? selectedAnswer.value
      : "not answered";
    const correctAnswer = answerKey[i];
    const isCorrect = studentAnswer === correctAnswer;

    if (isCorrect) score++;

    results.push({
      question: i,
      studentAnswer: studentAnswer,
      correctAnswer: correctAnswer,
      isCorrect: isCorrect,
      mark: isCorrect ? "✓" : "✗",
    });
  }

  return { score, results };
}

// Function to show success modal
function showSuccessModal() {
  successModal.classList.add("show");

  // Scroll to top
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Function to submit results to Formspree
async function submitToFormspree(score, results) {
  const formData = new FormData();

  // Add score summary
  formData.append("score", `${score}/${totalQuestions}`);
  formData.append(
    "percentage",
    `${((score / totalQuestions) * 100).toFixed(1)}%`
  );

  // Add detailed results
  let detailedResults = `Assessment Results:\n\n`;
  detailedResults += `Score: ${score}/${totalQuestions} (${(
    (score / totalQuestions) *
    100
  ).toFixed(1)}%)\n\n`;
  detailedResults += `Detailed Answer Key:\n`;
  detailedResults += `${"=".repeat(50)}\n\n`;

  results.forEach((result) => {
    detailedResults += `Question ${result.question}: ${result.mark}\n`;
    detailedResults += `  Student Answer: ${result.studentAnswer.toUpperCase()}\n`;
    detailedResults += `  Correct Answer: ${result.correctAnswer.toUpperCase()}\n`;
    detailedResults += `  Status: ${
      result.isCorrect ? "CORRECT ✓" : "INCORRECT ✗"
    }\n\n`;
  });

  formData.append("detailed_results", detailedResults);
  formData.append("submission_date", new Date().toLocaleString());

  try {
    const response = await fetch("https://formspree.io/f/mdkbpkar", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      console.log("Results submitted successfully!");
      return true;
    } else {
      console.error("Submission failed");
      return false;
    }
  } catch (error) {
    console.error("Error submitting results:", error);
    return false;
  }
}

// Form submission handler
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  // Check if all questions are answered
  if (answeredQuestions < totalQuestions) {
    alert(
      `Please answer all questions. You have answered ${answeredQuestions} out of ${totalQuestions} questions.`
    );
    return;
  }

  // Mark the assessment
  const { score, results } = markAssessment();

  // Submit to Formspree
  const submitted = await submitToFormspree(score, results);

  // Hide the form
  form.style.display = "none";

  // Show success modal
  showSuccessModal();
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

// Modal button event listener
document.getElementById("closeModalBtn").addEventListener("click", function () {
  successModal.classList.remove("show");
});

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
