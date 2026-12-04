/* Real section anchors remain usable when scripting is disabled. */
(() => {
  const nav = document.querySelector(".cv-nav");
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map((link) =>
    document.getElementById(link.hash.slice(1)),
  );

  function select(hash) {
    const target = document.getElementById(hash.slice(1));
    const selected = sections.indexOf(target?.closest(".cv-panel"));
    if (selected === -1) return;
    sections.forEach((section, i) => {
      section.hidden = i !== selected;
      if (i === selected) links[i].setAttribute("aria-current", "location");
      else links[i].removeAttribute("aria-current");
    });
  }

  // Reveal the destination before native anchor scrolling measures its position.
  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    select(link.hash);
    if (nav.contains(link)) {
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    }
  });
  window.addEventListener("hashchange", () =>
    select(location.hash || links[0].hash),
  );
  document.body.classList.add("cv-enhanced");
  const oldSections = {
    "#research": "#publications",
    "#projects": "#software",
    "#updates-preview": "#updates",
  };
  const destination = oldSections[location.hash];
  if (destination) history.replaceState(null, "", destination);
  select(links[0].hash);
  if (location.hash) select(location.hash);
})();
