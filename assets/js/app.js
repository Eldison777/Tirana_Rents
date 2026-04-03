document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("modal");
    const inquiryForm = document.getElementById("inquiry-form");
    const modalStatus = document.getElementById("modal-status");
    const openModalTriggers = document.querySelectorAll("[data-open-modal]");
    const closeModalTrigger = document.querySelector("[data-close-modal]");
    const searchForm = document.getElementById("search-form");
    const areaSelect = document.getElementById("area");
    const budgetInput = document.getElementById("budget");
    const cards = Array.from(document.querySelectorAll(".card"));
    const emptyState = document.getElementById("empty-state");
    const resetFiltersLink = document.getElementById("reset-filters");
    const neighItems = document.querySelectorAll(".neigh-item");
    const neighImages = document.querySelectorAll(".neigh-img");

    const openModal = () => {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    openModalTriggers.forEach((trigger) => {
        trigger.addEventListener("click", openModal);
        trigger.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openModal();
            }
        });
    });

    if (closeModalTrigger) {
        closeModalTrigger.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });

    const filterListings = () => {
        const selectedArea = areaSelect.value.trim().toLowerCase();
        const budgetValue = budgetInput.value.trim();
        const maxBudget = budgetValue ? Number(budgetValue) : null;
        let visibleCount = 0;

        cards.forEach((card) => {
            const area = card.dataset.area;
            const price = Number(card.dataset.price);
            const matchesArea = !selectedArea || area === selectedArea;
            const matchesBudget = maxBudget === null || (!Number.isNaN(maxBudget) && price <= maxBudget);
            const shouldShow = matchesArea && matchesBudget;

            card.classList.toggle("hidden", !shouldShow);
            if (shouldShow) {
                visibleCount += 1;
            }
        });

        emptyState.hidden = visibleCount !== 0;
    };

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        filterListings();
        document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
    });

    resetFiltersLink.addEventListener("click", (event) => {
        event.preventDefault();
        searchForm.reset();
        filterListings();
        document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
    });

    const activateNeighborhood = (item) => {
        neighItems.forEach((entry) => entry.classList.remove("active"));
        neighImages.forEach((image) => image.classList.remove("active"));

        item.classList.add("active");
        const targetImage = document.getElementById(item.dataset.img);
        if (targetImage) {
            targetImage.classList.add("active");
        }
    };

    neighItems.forEach((item) => {
        item.addEventListener("mouseenter", () => activateNeighborhood(item));
        item.addEventListener("focus", () => activateNeighborhood(item));
        item.addEventListener("click", () => activateNeighborhood(item));
    });

    inquiryForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!inquiryForm.reportValidity()) {
            return;
        }

        const formData = new FormData(inquiryForm);
        const fullName = String(formData.get("fullName") || "").trim();

        modalStatus.textContent = `Inquiry received, ${fullName}. We will contact you shortly.`;
        inquiryForm.reset();

        window.setTimeout(() => {
            closeModal();
            modalStatus.textContent = "";
        }, 1600);
    });

    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

        revealElements.forEach((element) => observer.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("visible"));
    }

    filterListings();
});
