// Theme switcher
const themeBtn = document.getElementById("themeBtn");
themeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

const chartText = "#64748b";
const chartGrid = "rgba(100,116,139,.16)";
Chart.defaults.font.family = "'DM Sans', Arial, sans-serif";
Chart.defaults.color = chartText;

const percentageCanvas = document.getElementById("percentageChart");
if (percentageCanvas) new Chart(percentageCanvas, {
  type: "bar",
  data: {
    labels: ["10th SSC", "12th HSC", "BSC"],
    datasets: [{ label: "Percentage", data: [66.83, 60.80, 65.07],
      backgroundColor: ["#557fba", "#299b95", "#dc786d"], borderRadius: 8, maxBarThickness: 58 }]
  },
  options: { responsive: true, maintainAspectRatio: true, plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, max: 100, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
});

const cgpaCanvas = document.getElementById("cgpaChart");
if (cgpaCanvas) new Chart(cgpaCanvas, {
  type: "bar",
  data: { labels: ["MCA Semester 1", "MCA Semester 2"], datasets: [{ label: "CGPA", data: [8.35, 8.52],
    backgroundColor: ["#557fba", "#299b95"], borderRadius: 8, maxBarThickness: 65 }] },
  options: { responsive: true, scales: { y: { beginAtZero: true, max: 10, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
});

// Counts use the eight uploaded certificate documents, not the unverified items listed in the old portfolio.
const categoryCanvas = document.getElementById("certificateCategoryChart");
if (categoryCanvas) new Chart(categoryCanvas, {
  type: "doughnut",
  data: { labels: ["Technical training / assessment", "Participation / competition"],
    datasets: [{ data: [6, 5], backgroundColor: ["#55299b", "#5ae3c5"], borderWidth: 3, borderColor: "#ffffff" }] },
  options: { responsive: true, cutout: "62%", plugins: { legend: { position: "bottom", labels: { padding: 16, usePointStyle: true } } } }
});

const timelineCanvas = document.getElementById("certificateTimelineChart");
if (timelineCanvas) new Chart(timelineCanvas, {
  type: "bar",
  data: { labels: [ "2025", "2026"], datasets: [{ label: "Uploaded certificates", data: [2,4],
    backgroundColor: ["#299fa5", "#2077a5"], borderRadius: 8, maxBarThickness: 55 }] },
  options: { responsive: true, plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
});

const edaCanvas = document.getElementById("edaModuleChart");
if (edaCanvas) new Chart(edaCanvas, {
  type: "bar",
  data: { labels: ["M001", "M002", "M003", "M004", "M005"], datasets: [
    { label: "Module score (%)", data: [60, 70, 60, 90, 70], backgroundColor: ["#8bb9b3", "#65a99f", "#8bb9b3", "#c3911f", "#65a99f"], borderRadius: 7, maxBarThickness: 62 }
  ] },
  options: { responsive: true, plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.raw}% (${[12,14,12,18,14][ctx.dataIndex]} / 20 marks)` } } },
    scales: { y: { beginAtZero: true, max: 100, ticks: { callback: value => value + "%" }, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
});

// Classic chart colors
const classic = {
  percentageChart: ["#1b2a41", "#7a1f2b", "#a8842c"],
  cgpaChart: ["#1b2a41", "#7a1f2b"],
  certificateCategoryChart: ["#7a1f2b", "#a8842c"],
  certificateTimelineChart: ["#1b2a41", "#7a1f2b"]
};
Object.values(Chart.instances).forEach(chart => {
  const colors = classic[chart.canvas.id];
  if (colors) {
    chart.data.datasets[0].backgroundColor = colors;
    chart.update();
  }
});