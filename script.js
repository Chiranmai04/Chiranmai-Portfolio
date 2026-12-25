const $ = (s) => document.querySelector(s),
  R = document.documentElement;
try {
  if (localStorage.theme == "light") R.className = "light";
} catch (e) {}
$("#theme").onclick = () => {
  R.classList.toggle("light");
  try {
    localStorage.theme = R.className;
  } catch (e) {}
};
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = () => $("nav").classList.remove("open");
const roles = [
  "Python Developer",
  "Data Science Enthusiast",
  "AI & ML Enthusiast",
  "Full Stack Developer",
  "Problem Solver",
];
let i = 0;
if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
  setInterval(() => ($("#rot").textContent = roles[++i % roles.length]), 2500);
$("#filters").onclick = (e) => {
  const f = e.target.dataset.f;
  if (!f) return;
  document
    .querySelectorAll("[data-cat]")
    .forEach((x) => (x.hidden = f != "all" && x.dataset.cat != f));
  document
    .querySelectorAll("[data-f]")
    .forEach((b) => b.classList.toggle("p", b == e.target));
};
fetch("https://api.github.com/users/Chiranmai04/repos?sort=pushed&per_page=20")
  .then((r) => {
    if (!r.ok) throw 0;
    return r.json();
  })
  .then((d) => {
    const box = $("#repos");
    box.textContent = "";
    d.filter((r) => !r.fork)
      .slice(0, 6)
      .forEach((r) => {
        const a = document.createElement("a");
        a.className = "c";
        a.href = r.html_url;
        a.textContent =
          r.name +
          (r.language ? " (" + r.language + ")" : "") +
          ", updated " +
          new Date(r.pushed_at).toLocaleDateString("en-IN");
        box.append(a);
      });
    if (!box.children.length) throw 0;
  })
  .catch(
    () =>
      ($("#repos").textContent =
        "Repositories can’t be loaded right now. Use the profile link below."),
  );
$("form").onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target,
    s = $("#status"),
    btn = f.querySelector("button");
  btn.disabled = true;
  s.textContent = "Sending…";
  try {
    const r = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(f)),
    });
    if (!r.ok) throw 0;
    f.reset();
    s.textContent = "Message sent. Thank you.";
  } catch (x) {
    s.textContent = "Message not sent. Please email me directly.";
  }
  btn.disabled = false;
};

// ===== Animations =====
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -60px 0px" },
  );
  document.querySelectorAll("main > section:not(#home)").forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
  const title = $("#rot");
  new MutationObserver(() =>
    title.animate([{ opacity: 0 }, { opacity: 1 }], 500),
  ).observe(title, { childList: true });
}