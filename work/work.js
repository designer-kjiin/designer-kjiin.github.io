(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slides = [...document.querySelectorAll(".wslide")].filter(el => !el.classList.contains("blank"));

  /* scroll reveal */
  if (reduced || !("IntersectionObserver" in window)) {
    slides.forEach(el => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    slides.forEach(el => io.observe(el));
  }

  /* lightbox */
  const lb = document.getElementById("lb");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  let idx = 0;

  function show(i){
    idx = (i + slides.length) % slides.length;
    const fig = slides[idx];
    const img = fig.querySelector("img");
    lbImg.src = img.getAttribute("data-full") || img.src;
    lbImg.alt = img.alt || "";
    const num = fig.dataset.no || "";
    const total = String(slides.length).padStart(2, "0");
    lbCap.textContent = (num ? num + " / " + total + " · " : "") + (img.alt || "");
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function close(){
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }
  slides.forEach((fig, i) => fig.addEventListener("click", () => show(i)));
  lb.querySelector(".x").addEventListener("click", close);
  lb.querySelector(".p").addEventListener("click", e => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector(".n").addEventListener("click", e => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  window.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });
})();
