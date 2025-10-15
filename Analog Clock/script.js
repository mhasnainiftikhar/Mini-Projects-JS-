const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

function updateClock() {
  const now = new Date();

  const hr = now.getHours() % 12;
  const min = now.getMinutes();
  const sec = now.getSeconds();

  const hrDeg = (hr + min / 60) * 30;
  const minDeg = (min + sec / 60) * 6;
  const secDeg = sec * 6;

  hourHand.style.transform = `translateX(-50%) rotate(${hrDeg}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
  secondHand.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
}

setInterval(updateClock, 1000);
updateClock();
