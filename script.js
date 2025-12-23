// ============================
// DATA TANAMAN
// ============================
const plants = {
  stroberi: {
    name: "Stroberi",
    soilMin: 60,
    soilMax: 80,
    lightMin: 300,
    lightMax: 600,
  },
  bawang: {
    name: "Bawang Merah",
    soilMin: 50,
    soilMax: 70,
    lightMin: 200,
    lightMax: 500,
  },
};

// ============================
// SIMULASI DATA SENSOR
// (nanti diganti data ESP32)
// ============================
let soilMoisture = 45; // %
let lightValue = 280; // nilai LDR

// ============================
// UPDATE DATA SENSOR KE UI
// ============================
function updateSensorDisplay() {
  document.getElementById("soilValue").innerText = soilMoisture + "%";
  document.getElementById("lightValue").innerText = lightValue;

  updateStatus();
}

// ============================
// UPDATE STATUS SESUAI TANAMAN
// ============================
function updateStatus() {
  const selectedPlant = document.getElementById("plantSelect").value;
  const plant = plants[selectedPlant];

  // ---------- STATUS KELEMBAPAN ----------
  let soilStatus = "";
  if (soilMoisture < plant.soilMin) {
    soilStatus = "❌ Terlalu Kering";
  } else if (soilMoisture > plant.soilMax) {
    soilStatus = "⚠️ Terlalu Basah";
  } else {
    soilStatus = "✅ Ideal";
  }

  // ---------- STATUS CAHAYA ----------
  let lightStatus = "";
  if (lightValue < plant.lightMin) {
    lightStatus = "🌙 Cahaya Kurang";
  } else if (lightValue > plant.lightMax) {
    lightStatus = "☀️ Cahaya Berlebih";
  } else {
    lightStatus = "🌤️ Cahaya Ideal";
  }

  document.getElementById("soilStatus").innerText = soilStatus;
  document.getElementById("lightStatus").innerText = lightStatus;

  // ---------- INFO KEBUTUHAN TANAMAN ----------
  document.getElementById("plantName").innerText = "Tanaman: " + plant.name;

  document.getElementById(
    "soilNeed"
  ).innerText = `Kelembaban Ideal: ${plant.soilMin}% – ${plant.soilMax}%`;

  document.getElementById(
    "lightNeed"
  ).innerText = `Cahaya Ideal: ${plant.lightMin} – ${plant.lightMax}`;
}

// ============================
// SAAT PILIH TANAMAN
// ============================
function updatePlant() {
  updateStatus();
}

// ============================
// SIMULASI UPDATE REALTIME
// (biar kelihatan hidup)
// ============================
setInterval(() => {
  soilMoisture = Math.floor(Math.random() * 40) + 40; // 40–80
  lightValue = Math.floor(Math.random() * 600) + 100; // 100–700
  updateSensorDisplay();
}, 3000);

// Jalankan pertama kali
updateSensorDisplay();
