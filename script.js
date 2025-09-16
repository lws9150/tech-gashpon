const prizes = [
  "iPhone 15 Pro",
  "NVIDIA RTX 4090",
  "Sony PS5",
  "Apple Watch Ultra",
  "Nintendo Switch OLED",
  "AirPods Pro",
  "再接再厲，下次一定中！"
];

document.getElementById("drawBtn").addEventListener("click", () => {
  const result = prizes[Math.floor(Math.random() * prizes.length)];
  document.getElementById("result").innerText = "🎉 你抽中了：" + result;
});
