// Mobile Menu
export function setupMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    toggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// Menu Filtering
export function setupMenuFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".menu-item");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            const category = button.dataset.filter;

            buttons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            items.forEach(item => {
                const itemCategory = item.dataset.category;

                if (category === "all" || category === itemCategory) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }
            });

        });
    });
}

// Gallery Lightbox
export function setupGallery() {
    const images = document.querySelectorAll(".gallery-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const closeButton = document.getElementById("close-lightbox");

    images.forEach(image => {
        image.addEventListener("click", () => {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightbox.classList.add("show");
        });
    });

    function closeLightbox() {
        lightbox.classList.remove("show");
        lightboxImage.src = "";
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });
}