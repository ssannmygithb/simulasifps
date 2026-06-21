const slider = document.getElementById("sliderWaktu");
const teksDt = document.getElementById("teksDt");
const teksFps = document.getElementById("teksFps");
const canvas = document.getElementById("layarGame");
const ctx = canvas.getContext("2d");

// Setup Fisika Objek
let radius = 15;
let posX = canvas.width / 2;
let posY = canvas.height / 2;
let velX = 400; // Kecepatan pixel per detik
let velY = 300;

let waktuTerakhirRender = performance.now();

function drawGrid() {
  ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function mesinVisual(waktuSekarang) {
  // 1. Menerjemahkan Slider (0-100) menjadi nilai matematika Delta Time
  // Jika 0 = 0.250s (4 FPS). Jika 100 = 0.016s (~60 FPS)
  let persentase = parseInt(slider.value) / 100;
  let dtMatematika = 0.25 - persentase * (0.25 - 0.016);

  let fps = Math.round(1 / dtMatematika);

  // Update UI Angka
  teksDt.innerText = dtMatematika.toFixed(3) + " s";
  teksFps.innerText = fps;

  let selisihWaktu = (waktuSekarang - waktuTerakhirRender) / 1000;

  // Render hanya ketika waktu yang berlalu sudah melewati delta time buatan kita
  if (selisihWaktu >= dtMatematika) {
    // Efek Jejak Cahaya (Motion Trail)
    // Alih-alih menghapus layar sepenuhnya, kita timpa dengan warna hitam transparan
    ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawGrid();

    // Kalkulasi Posisi Fisika berdasarkan Delta Time
    let nextX = posX + velX * dtMatematika;
    let nextY = posY + velY * dtMatematika;

    // Logika Memantul (Collision Detection) yang akurat
    if (nextX > canvas.width - radius) {
      posX = canvas.width - radius;
      velX *= -1;
    } else if (nextX < radius) {
      posX = radius;
      velX *= -1;
    } else {
      posX = nextX;
    }

    if (nextY > canvas.height - radius) {
      posY = canvas.height - radius;
      velY *= -1;
    } else if (nextY < radius) {
      posY = radius;
      velY *= -1;
    } else {
      posY = nextY;
    }

    // Menggambar Bola Energi
    ctx.beginPath();
    ctx.arc(posX, posY, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#00f3ff";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#0066ff";
    ctx.fill();
    ctx.closePath();

    waktuTerakhirRender = waktuSekarang;
  }

  requestAnimationFrame(mesinVisual);
}

// Inisialisasi layar hitam pertama kali
ctx.fillStyle = "#000";
ctx.fillRect(0, 0, canvas.width, canvas.height);
drawGrid();

// Jalankan Loop
requestAnimationFrame(mesinVisual);
