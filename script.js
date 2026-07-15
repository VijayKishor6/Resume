/* =========================================================
   Vijay Kishor G P — Portfolio
   Small, dependency-free interactions.
   ========================================================= */

/* ---- Fill in your profile links here ----------------------
   Replace the empty strings below with your real URLs.
   Any link left blank will simply be hidden. */
const LINKS = {
  github:   "",   // e.g. "https://github.com/your-username"
  linkedin: ""    // e.g. "https://www.linkedin.com/in/your-handle"
};

document.querySelectorAll("a[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) {
    a.href = url;
  } else {
    a.style.display = "none"; // hide until a URL is provided
  }
});

/* ---- Scroll reveal (fades sections in as they enter view) ---- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
