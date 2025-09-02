document.getElementById("covidForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Collect all symptom checkboxes
  const symptoms = document.querySelectorAll("#covidForm input[type='checkbox']");
  let count = 0;

  symptoms.forEach(symptom => {
    if (symptom.checked) count++;
  });

  const result = document.getElementById("result");
  result.className = ""; // reset classes

  // Show risk level
  if (count === 0) {
    result.textContent = "✅ No symptoms detected. You seem safe!";
    result.classList.add("result-safe");
  } else if (count <= 2) {
    result.textContent = "⚠️ Mild symptoms detected. Monitor your health.";
    result.classList.add("result-medium");
  } else {
    result.textContent = "🚨 Multiple symptoms detected! Please consult a doctor.";
    result.classList.add("result-high");
  }

  // Animate result
  setTimeout(() => {
    result.classList.add("show");
  }, 100);
});
