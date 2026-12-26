/* ---------- Settings you can change ---------- */

// Paste your Paystack (or similar) payment page link between the quotes.
// The "Give monthly by card" button appears on the Donate page once it is filled in.
const PAYMENT_LINK = "";

// Fill in a title to show a special school project on the Donate page.
// Empty the title again to hide it.
const PROJECT = {
  title: "",  // for example "Desks for our JSS 1 classroom"
  text: "",   // one or two sentences on what is needed and what it costs
};

/* ---------- You should not need to change anything below ---------- */

const $ = (s) => document.querySelector(s);

// Mobile menu
const menu = $(".menu"), nav = $(".nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
});

// Home page slides
const hero = $(".hero");
if (hero) {
  const slides = [...hero.querySelectorAll(".slide")], dots = [...hero.querySelectorAll(".dots button")];
  let now = 0, startX = 0;
  const show = (n) => {
    now = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("on", i === now));
    dots.forEach((d, i) => i === now ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
  };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timer = still ? 0 : setInterval(() => {
    if (!hero.matches(":hover") && !hero.contains(document.activeElement)) show(now + 1);
  }, 8000);
  // Any use of the controls stops the automatic change
  const go = (n) => { clearInterval(timer); show(n); };
  $(".prev").addEventListener("click", () => go(now - 1));
  $(".next").addEventListener("click", () => go(now + 1));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  hero.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    const moved = e.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 50) go(now + (moved < 0 ? 1 : -1));
  });
}

// Copy account number
const copy = $("#copy");
if (copy) copy.addEventListener("click", async () => {
  const label = copy.textContent;
  try { await navigator.clipboard.writeText("2782024325"); copy.textContent = "Account number copied"; }
  catch { copy.textContent = "Press and hold the number to copy it"; }
  setTimeout(() => { copy.textContent = label; }, 2500);
});

// Optional blocks on the Donate page
if (PAYMENT_LINK && $("#online")) { $("#online a").href = PAYMENT_LINK; $("#online").hidden = false; }
if (PROJECT.title && $("#project")) {
  $("#project h2").textContent = PROJECT.title;
  $("#project p").textContent = PROJECT.text;
  $("#project").hidden = false;
}
