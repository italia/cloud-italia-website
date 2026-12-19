import { slugify } from "./slugify";

export const initFilters = () => {
  const container = document.querySelector("#filter-container") as HTMLElement;
  const sections = document.querySelectorAll(".filter-section");

  if (!container) return;

  const slugForAll = slugify(container.dataset.labelForAll || "");

  const buttons = container.querySelectorAll("button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const labelSpan = btn.querySelector(".chip-label");
      if (!labelSpan) return;

      const filterSlug = slugify(labelSpan.textContent);

      sections.forEach((section) => {
        const sectionTopic = section.getAttribute("data-topic");
        const desktopView = section.querySelector(".content-desktop");
        const mobileView = section.querySelector(".content-mobile");

        if (filterSlug === slugForAll) {
          desktopView?.classList.add("d-none", "d-lg-block");
          desktopView?.classList.remove("d-block");

          mobileView?.classList.add("d-block", "d-lg-none");
          mobileView?.classList.remove("d-none");

          section.classList.remove("d-none");
          section.classList.add("d-block");
        } else if (sectionTopic === filterSlug) {
          desktopView?.classList.remove("d-none", "d-lg-block");
          desktopView?.classList.add("d-block");

          mobileView?.classList.remove("d-block", "d-lg-none");
          mobileView?.classList.add("d-none");

          section.classList.remove("d-none");
          section.classList.add("d-block");
        } else {
          section.classList.add("d-none");
          section.classList.remove("d-block");
        }
      });

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  const defaultBtn = Array.from(buttons).find(
    (b) =>
      slugify(b.querySelector(".chip-label")?.textContent || "") === slugForAll,
  );

  if (defaultBtn) {
    defaultBtn.click();
  }
};
