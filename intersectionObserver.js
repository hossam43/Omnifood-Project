/**
 * Reveal-on-scroll helper.
 *
 * @param {Array<NodeList|Element>} allNodeLists  groups of elements to reveal
 * @param {string} classToRemove                  class that hides an element until it is in view
 * @param {IntersectionObserverInit[]} optionsList one options object per group (same order)
 */
export const ob = function (allNodeLists, classToRemove, optionsList) {
  // Users who prefer reduced motion see everything immediately
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const IntersectionObserverCB = (entries, observer) => {
    // Several elements can enter the viewport in the same frame,
    // so handle every entry (not just the first one).
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove(classToRemove);
      observer.unobserve(entry.target);
    });
  };

  allNodeLists.forEach((nodes, index) => {
    if (!nodes) return;
    const elementObserver = new IntersectionObserver(
      IntersectionObserverCB,
      optionsList[index]
    );
    const elements = nodes instanceof Element ? [nodes] : [...nodes];
    elements.forEach((node) => {
      node.classList.add(classToRemove);
      elementObserver.observe(node);
    });
  });
};
