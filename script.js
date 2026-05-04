function getTargetDate() {
  const now = new Date();
  let target = new Date("April 20, 2026 08:00:00");

  if (target.getTime() < now.getTime()) {
    target.setFullYear(now.getFullYear() + 1);
  }

  return target.getTime();
}

let target = getTargetDate();

function animate(el, value) {
  if (el.innerText != value) {
    el.style.transform = "translateY(-6px)";
    el.style.opacity = "0";

    setTimeout(() => {
      el.innerText = value;
      el.style.transform = "translateY(0)";
      el.style.opacity = "1";
    }, 150);
  }
}

setInterval(() => {
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    target = getTargetDate();
    return;
  }

  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const m = Math.floor((diff % (1000*60*60)) / (1000*60));
  const s = Math.floor((diff % (1000*60)) / 1000);

  animate(document.getElementById("days"), d);
  animate(document.getElementById("hours"), h);
  animate(document.getElementById("minutes"), m);
  animate(document.getElementById("seconds"), s);

}, 1000);