document.addEventListener("DOMContentLoaded", () => {
    // 1. FITUR DARK / LIGHT MODE
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    setTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = htmlElement.getAttribute("data-bs-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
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

    // 2. TRANSISI HALUS SAAT BERPINDAH HALAMAN (Page Transition)
    window.addEventListener("pageshow", () => {
        document.body.classList.remove("page-exit");
    });

    const internalLinks = document.querySelectorAll('a[href$=".html"]');
    internalLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            if (
                e.ctrlKey ||
                e.metaKey ||
                e.shiftKey ||
                link.getAttribute("target") === "_blank"
            ) {
                return;
            }
            const targetUrl = link.getAttribute("href");
            if (targetUrl && !targetUrl.startsWith("http") && !targetUrl.startsWith("#")) {
                e.preventDefault();
                document.body.classList.add("page-exit");
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 240);
            }
        });
    });

    // 3. EFEK 3D TILT & SOROTAN KURSOR PADA KARTU BENTO
    const interactiveCards = document.querySelectorAll(".bento-card:not(.modal-content)");
    interactiveCards.forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -3.5;
            const rotateY = ((x - centerX) / centerX) * 3.5;

            card.style.transition = "border-color 0.3s ease, box-shadow 0.3s ease";
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease";
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        });
    });

    // 4. ANIMASI KETIK OTOMATIS (Halaman index.html)
    const typingElement = document.getElementById("typingText");
    if (typingElement) {
        const roles = [
            "Web Developer & UI Enthusiast",
            "Database & SQL Designer",
            "Informatics Engineering Student",
            "Desktop & OOP Programmer"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeLoop() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 45 : 85;

            if (!isDeleting && charIndex === currentRole.length) {
                speed = 1800;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 350;
            }

            setTimeout(typeLoop, speed);
        }
        typeLoop();
    }

    // 5. ANIMASI SCROLL REVEAL & PROGRESS BAR CV
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach((el) => revealObserver.observe(el));

    const progressBars = document.querySelectorAll(".progress-bar");
    if (progressBars.length > 0) {
        progressBars.forEach((bar) => {
            const targetWidth = bar.style.width;
            bar.dataset.targetWidth = targetWidth;
            bar.style.width = "0%";
        });

        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    setTimeout(() => {
                        bar.style.width = bar.dataset.targetWidth;
                    }, 150);
                    progressObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.2 });

        progressBars.forEach((bar) => progressObserver.observe(bar));
    }

    // 6. FITUR FILTER KATEGORI PROYEK DENGAN TRANSISI HALUS (Halaman projects.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectItems = document.querySelectorAll(".project-item");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => {
                b.classList.remove("btn-aurora", "active");
                b.classList.add("btn-glass");
            });
            btn.classList.remove("btn-glass");
            btn.classList.add("btn-aurora", "active");

            const filterValue = btn.getAttribute("data-filter");

            projectItems.forEach((item) => {
                const itemCategory = item.getAttribute("data-category");
                const isMatch = filterValue === "all" || filterValue === itemCategory;

                if (isMatch) {
                    item.style.display = "block";
                    requestAnimationFrame(() => {
                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";
                    });
                } else {
                    item.style.opacity = "0";
                    item.style.transform = "scale(0.92)";
                    setTimeout(() => {
                        if (item.style.opacity === "0") {
                            item.style.display = "none";
                        }
                    }, 280);
                }
            });
        });
    });

    // 7. FITUR MODAL DETAIL PROYEK & TAUTAN DINAMIS (Halaman projects.html)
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

    // 8. FITUR VALIDASI FORM KONTAK (Halaman contact.html)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const nama = document.getElementById("inputNama").value.trim();
            const email = document.getElementById("inputEmail").value.trim();
            const pesan = document.getElementById("inputPesan").value.trim();
            const alertBox = document.getElementById("formAlert");

            if (!nama || !email || !pesan) {
                alertBox.innerHTML = `<div class="alert alert-danger rounded-3">Harap lengkapi semua kolom sebelum mengirim pesan.</div>`;
                return;
            }

            alertBox.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show rounded-3" role="alert">
                    <strong>Terima kasih, ${nama}!</strong> Pesan Anda telah berhasil dicatat.
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>`;
            contactForm.reset();
        });
    }
});