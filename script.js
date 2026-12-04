// الموعد: 13 مارس 2027، الساعة 7 مساءً بتوقيت القاهرة
const weddingDate = new Date("2027-03-13T19:00:00+02:00").getTime();
const $ = id => document.getElementById(id);
const fields = { days: $("days"), hours: $("hours"), minutes: $("minutes"), seconds: $("seconds") };
const pad = n => String(n).padStart(2, "0");

function updateCountdown() {
  const left = weddingDate - Date.now();
  if (left <= 0) {
    document.querySelector(".timer-title").textContent = "النهارده يوم فرحتنا!";
    Object.values(fields).forEach(el => el.textContent = "00");
    document.querySelector(".timer-foot").textContent = "ربنا يتمم فرحتنا على خير ❤️";
    return;
  }
  const total = Math.floor(left / 1000);
  fields.days.textContent = Math.floor(total / 86400);
  fields.hours.textContent = pad(Math.floor((total % 86400) / 3600));
  fields.minutes.textContent = pad(Math.floor((total % 3600) / 60));
  fields.seconds.textContent = pad(total % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// الموسيقى: ضع ملف الأغنية باسم music.mp3 بجانب index.html
const audio = $("weddingAudio");
const toggle = $("musicToggle");
const icon = $("playIcon");
const card = document.querySelector(".music-card");
const status = $("musicStatus");

audio.addEventListener("canplay", () => {
  toggle.disabled = false;
  status.textContent = "اضغطوا تشغيل واسمعوا أغنيتكم ❤️";
});
audio.addEventListener("error", () => {
  toggle.disabled = true;
  status.textContent = "ضيفوا ملف music.mp3 لتشغيل الأغنية";
});
toggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      icon.textContent = "Ⅱ";
      toggle.setAttribute("aria-label", "إيقاف الأغنية");
      card.classList.add("playing");
      status.textContent = "بتبدأ حكايتنا على نغمتها…";
    } catch {
      status.textContent = "تعذر تشغيل الأغنية، تأكد من ملف الموسيقى";
    }
  } else {
    audio.pause();
    icon.textContent = "▶";
    toggle.setAttribute("aria-label", "تشغيل الأغنية");
    card.classList.remove("playing");
    status.textContent = "الأغنية متوقفة مؤقتًا";
  }
});
audio.addEventListener("ended", () => {
  icon.textContent = "▶";
  card.classList.remove("playing");
});