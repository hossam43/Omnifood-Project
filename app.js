import { ob } from "./intersectionObserver.js";

///////////////////////////////////////////////////////////
// Set current year in the footer
const yearEl = document.querySelector(".year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

///////////////////////////////////////////////////////////
// Mobile navigation: toggle .nav-open on .header

const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");

btnNavEl.addEventListener("click", () => {
  const open = headerEl.classList.toggle("nav-open");
  btnNavEl.setAttribute("aria-expanded", String(open));
});

/////////////////////////////////////////
// Stick navigation

const sectionHeroEl = document.querySelector(".hero-section");
const obs = new IntersectionObserver(
  function (entries) {
    const [ent] = entries;
    document.body.classList.toggle("sticky", !ent.isIntersecting);
  },
  {
    root: null,
    threshold: 0,
    rootMargin: "-80px",
  }
);
obs.observe(sectionHeroEl);
/////////////////////////////////////////

// Reveal sections on scroll (options are matched by index, so order matters)
const allSections = document.querySelectorAll(".section");
const allSteps = document.querySelectorAll(".step");
const oneElement = document.querySelector(".testimonials-container");
const allNodes = [allSections, allSteps, oneElement];
const optionsList = [
  {
    root: null,
    threshold: 0.15,
  },
  {
    root: null,
    threshold: 0.2,
  },
  {
    root: null,
    threshold: 0.2,
  },
];
ob(allNodes, "element--hidden", optionsList);

// Smooth scrolling for every in-page link (nav, buttons, footer)
// One delegated listener on the document instead of one per link.
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;

  const href = link.getAttribute("href").trim();
  e.preventDefault();

  if (href === "#") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  // Close the mobile navigation after choosing a link
  headerEl.classList.remove("nav-open");
  btnNavEl.setAttribute("aria-expanded", "false");
});
