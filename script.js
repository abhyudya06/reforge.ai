document.getElementById("readinessForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // 1️⃣ Collect inputs
  const sleep = Number(document.getElementById("sleep").value);
  const soreness = Number(document.getElementById("soreness").value);
  const workouts = Number(document.getElementById("workouts").value);
  const stress = Number(document.getElementById("stress").value);

  // 2️⃣ Injury Risk Logic
  let risk = "Low";
  let message = "Your body looks ready. Train normally.";

  if (sleep < 6 && soreness > 7) {
    risk = "High";
    message = "Low sleep and high soreness detected. Prioritize recovery.";
  } 
  else if (workouts > 5 || stress > 7) {
    risk = "Medium";
    message = "You may be overloading. Reduce intensity today.";
  }

  // 3️⃣ ✅ READINESS SCORE LOGIC (ADD THIS)
  let score = 100;

  // Sleep impact
  if (sleep < 6) score -= 20;
  else if (sleep < 7) score -= 10;

  // Soreness impact
  score -= soreness * 2;

  // Workout load impact
  if (workouts > 5) score -= 15;

  // Stress impact
  score -= stress * 1.5;

  // Keep score between 0–100
  score = Math.max(0, Math.min(100, Math.round(score)));

  // 4️⃣ Save everything
  localStorage.setItem("risk", risk);
  localStorage.setItem("message", message);
  localStorage.setItem("score", score);

  // 5️⃣ Go to dashboard
  window.location.href = "dashboard.html";
});
