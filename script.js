"use strict";

const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear().toString();
}

/* BibTeX toggles and copy buttons */
document.querySelectorAll(".bib-toggle").forEach((button) => {
    button.addEventListener("click", () => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        const open = panel.hasAttribute("hidden");
        panel.toggleAttribute("hidden", !open);
        button.setAttribute("aria-expanded", String(open));
    });
});

document.querySelectorAll(".copy-bib").forEach((button) => {
    button.addEventListener("click", async () => {
        const text = button.parentElement.querySelector("code").textContent;
        try {
            await navigator.clipboard.writeText(text);
            button.textContent = "Copied";
        } catch (error) {
            button.textContent = "Select and copy";
        }
        setTimeout(() => { button.textContent = "Copy"; }, 1800);
    });
});

/* Highlight the current section in the top navigation */
const links = document.querySelectorAll(".sections a");
if ("IntersectionObserver" in window && links.length) {
    const byId = new Map([...links].map((a) => [a.getAttribute("href").slice(1), a]));
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                links.forEach((a) => a.classList.remove("active"));
                const link = byId.get(entry.target.id);
                if (link) link.classList.add("active");
            }
        });
    }, { rootMargin: "-20% 0px -70% 0px" });
    byId.forEach((_, id) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
}
