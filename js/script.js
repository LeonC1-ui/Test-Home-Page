// ===== Mobile Navigation =====
(function initNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
})();

// ===== Trainingsplan =====
(function initPlan() {
  const body = document.getElementById("planBody");
  if (!body) return;

  const days = [
    "Montag",
    "Dienstag",
    "Mittwoch",
    "Donnerstag",
    "Freitag",
    "Samstag",
    "Sonntag",
  ];

  const courses = [
    "Anfänger Boxen",
    "Technik & Footwork",
    "Sparring",
    "Kraft & Kondition",
    "Bag Work",
    "Fortgeschrittene",
    "Cardio Boxing",
  ];

  const SESSION_MINUTES = 90; // 1:30 h

  // Startzeit von 14:00 bis spätestens 20:30, damit die Einheit bis 22:00 endet.
  const EARLIEST_START = 14 * 60; // 14:00 in Minuten
  const LATEST_START = 22 * 60 - SESSION_MINUTES; // 20:30 in Minuten
  const STEP = 15; // Startzeiten im 15-Minuten-Raster

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function formatMinutes(totalMin) {
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return `${pad(h)}:${pad(m)}`;
  }

  function randomStart() {
    const steps = Math.floor((LATEST_START - EARLIEST_START) / STEP) + 1;
    const rnd = Math.floor(Math.random() * steps);
    return EARLIEST_START + rnd * STEP;
  }

  function buildPlan() {
    body.innerHTML = "";
    days.forEach((day, i) => {
      const start = randomStart();
      const end = start + SESSION_MINUTES;
      const course = courses[i % courses.length];

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="day-cell">${day}</td>
        <td class="time-cell">${formatMinutes(start)}</td>
        <td class="time-cell">${formatMinutes(end)}</td>
        <td><span class="badge">1:30 h</span></td>
        <td>${course}</td>
      `;
      body.appendChild(tr);
    });
  }

  const shuffleBtn = document.getElementById("shuffleBtn");
  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", buildPlan);
  }

  buildPlan();
})();

// ===== Ausrüstungs-Checkliste =====
(function initGear() {
  const checks = document.querySelectorAll(".gear-check");
  if (!checks.length) return;

  const status = document.getElementById("gearStatus");
  const progress = document.getElementById("gearProgress");
  const total = checks.length;

  function update() {
    let done = 0;
    checks.forEach((chk) => {
      const card = chk.closest(".gear-card");
      if (chk.checked) {
        done++;
        card && card.classList.add("checked");
      } else {
        card && card.classList.remove("checked");
      }
    });

    if (status) status.textContent = `${done} von ${total} eingepackt`;
    if (progress) progress.style.width = `${(done / total) * 100}%`;
  }

  checks.forEach((chk) => chk.addEventListener("change", update));
  update();
})();
