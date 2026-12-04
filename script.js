// موعد الفرح بتوقيت القاهرة (UTC+2 في 13 مارس 2027)
const weddingDate = new Date("2027-03-13T19:00:00+02:00").getTime();

const elements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

const pad = value => String(value).padStart(2, "0");

function updateCountdown() {
  const remaining = weddingDate - Date.now();

  if (remaining <= 0) {
    document.querySelector(".countdown-heading").textContent = "النهارده يوم فرحتنا! ❤️";
    Object.values(elements).forEach(element => element.textContent = "00");
    document.querySelector(".live-note").textContent = "أجمل يوم… ربنا يتمم فرحتنا على خير";
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  elements.days.textContent = days;
  elements.hours.textContent = pad(hours);
  elements.minutes.textContent = pad(minutes);
  elements.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);