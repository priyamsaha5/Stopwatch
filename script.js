const $ = id => document.getElementById(id);
let running = false, start = 0, saved = 0, frame, count = 0, lastLap = 0;

const elapsed = () => saved + (running ? performance.now() - start : 0);
const pad = n => String(n).padStart(2, "0");
function parts(ms) {
  const cs = Math.floor(ms / 10);
  return [pad(Math.floor(cs / 6000)) + ":" + pad(Math.floor(cs / 100) % 60), "." + pad(cs % 100)];
}
function draw() {
  const [main, cs] = parts(elapsed());
  $("time").innerHTML = `${main}<small>${cs}</small>`;
  if (running) frame = requestAnimationFrame(draw);
}
function buttons() {
  $("toggle").textContent = running ? "Pause" : saved ? "Resume" : "Start";
  $("toggle").classList.toggle("running", running);
  $("side").textContent = running || !saved ? "Lap" : "Reset";
  $("side").disabled = !running && !saved;
}
$("toggle").onclick = () => {
  if (running) { saved = elapsed(); running = false; cancelAnimationFrame(frame); }
  else { start = performance.now(); running = true; }
  buttons(); draw();
};
$("side").onclick = () => {
  if (running) {
    const now = elapsed();
    const li = document.createElement("li");
    li.innerHTML = `<span>Lap ${++count}</span><span>${parts(now - lastLap).join("")}</span><span>${parts(now).join("")}</span>`;
    $("laps").prepend(li);
    lastLap = now;
  } else {
    saved = count = lastLap = 0;
    $("laps").innerHTML = "";
    buttons(); draw();
  }
};
