const writingTab = document.querySelector("#home-writing-tab");

if (writingTab) {
    const nowTab = document.querySelector("#home-now-tab");
    const links = document.querySelector("#home-writing-links");
    const writing = document.querySelector("#home-writing");
    const now = document.querySelector("#home-now");
    const panels = writing.parentElement;

    now.inert = true;
    now.setAttribute("aria-hidden", "true");
    panels.classList.add("home-panels-ready");
    writingTab.disabled = false;
    nowTab.hidden = false;

    function selectSection(showNow) {
        panels.classList.toggle("show-now", showNow);
        writingTab.setAttribute("aria-pressed", String(!showNow));
        nowTab.setAttribute("aria-pressed", String(showNow));
        links.hidden = showNow;
        writing.inert = showNow;
        now.inert = !showNow;
        writing.setAttribute("aria-hidden", String(showNow));
        now.setAttribute("aria-hidden", String(!showNow));
    }

    writingTab.addEventListener("click", () => selectSection(false));
    nowTab.addEventListener("click", () => selectSection(true));

    const writingToggle = document.querySelector("#home-writing-toggle");
    if (writingToggle) {
        const morePosts = document.querySelector("#home-more-posts");
        writingToggle.addEventListener("click", () => {
            const expanded = morePosts.hasAttribute("inert");
            morePosts.toggleAttribute("inert", !expanded);
            morePosts.setAttribute("aria-hidden", String(!expanded));
            writingToggle.setAttribute("aria-expanded", String(expanded));
            writingToggle.textContent = expanded ? "show less" : "view all";
        });

        morePosts.hidden = false;
        document.querySelector("#home-writing-archive").hidden = true;
        writingToggle.hidden = false;
    }

    const nowHelp = document.querySelector("#home-now-help");
    const tooltip = nowHelp.querySelector('[role="tooltip"]');
    nowHelp.querySelector("abbr").addEventListener("pointermove", (event) => {
        const helpRect = nowHelp.getBoundingClientRect();
        const panelRect = panels.getBoundingClientRect();
        const left = Math.max(panelRect.left, Math.min(event.clientX, panelRect.right - tooltip.offsetWidth));
        const top = Math.max(panelRect.top, event.clientY - tooltip.offsetHeight);
        tooltip.style.left = `${left - helpRect.left}px`;
        tooltip.style.top = `${top - helpRect.top}px`;
        tooltip.style.bottom = "auto";
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") nowHelp.classList.add("dismissed");
    });
    nowHelp.addEventListener("mouseenter", () => nowHelp.classList.remove("dismissed"));
    nowHelp.addEventListener("focusin", () => {
        nowHelp.classList.remove("dismissed");
        tooltip.removeAttribute("style");
    });
}
