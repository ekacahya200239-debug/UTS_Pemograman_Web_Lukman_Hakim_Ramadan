document.addEventListener("DOMContentLoaded", () => {
    // 1. FITUR DARK / LIGHT MODE
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem("portfolio-theme") || "light";
    setTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = htmlElement.getAttribute("data-bs-theme");
            const newTheme = currentTheme === "light" ? "dark" : "light";
            setTheme(newTheme);
        });
    }

    function setTheme(theme) {
        htmlElement.setAttribute("data-bs-theme", theme);
        localStorage.setItem("portfolio-theme", theme);
        if (themeIcon) {
            themeIcon.className = theme === "dark" ? "bi bi-sun-fill text-warning" : "bi bi-moon-stars-fill";
        }
    }

    // 2. FITUR FILTER KATEGORI PROYEK (Halaman projects.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => {
                b.classList.remove("btn-brand", "active");
                b.classList.add("btn-outline-secondary");
            });
            btn.classList.remove("btn-outline-secondary");
            btn.classList.add("btn-brand", "active");

            const filterValue = btn.getAttribute("data-filter");

            projectItems.forEach((item) => {
                const itemCategory = item.getAttribute("data-category");
                if (filterValue === "all" || filterValue === itemCategory) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    // 3. FITUR MODAL DETAIL PROYEK & TAUTAN DINAMIS (Halaman projects.html)
    const detailButtons = document.querySelectorAll(".btn-detail-proyek");
    detailButtons.forEach((button) => {
        button.addEventListener("click", () => {
            document.getElementById("modalProjectTitle").textContent = button.getAttribute("data-title");
            document.getElementById("modalProjectCategory").textContent = button.getAttribute("data-category-label");
            document.getElementById("modalProjectTech").textContent = button.getAttribute("data-tech");
            document.getElementById("modalProjectDesc").textContent = button.getAttribute("data-desc");

            const projectLink = button.getAttribute("data-link");
            const modalLinkBtn = document.getElementById("modalProjectLink");
            if (modalLinkBtn) {
                if (projectLink) {
                    modalLinkBtn.href = projectLink;
                    modalLinkBtn.style.display = "inline-block";
                } else {
                    modalLinkBtn.style.display = "none";
                }
            }
        });
    });

    // 4. FITUR VALIDASI FORM KONTAK (Halaman contact.html)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nama = document.getElementById("inputNama").value.trim();
            const email = document.getElementById("inputEmail").value.trim();
            const pesan = document.getElementById("inputPesan").value.trim();
            const alertBox = document.getElementById("formAlert");

            if (!nama || !email || !pesan) {
                alertBox.innerHTML = `<div class="alert alert-danger">Harap lengkapi semua kolom sebelum mengirim pesan.</div>`;
                return;
            }

            alertBox.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    <strong>Terima kasih, ${nama}!</strong> Pesan Anda telah berhasil dicatat.
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>`;
            contactForm.reset();
        });
    }
});