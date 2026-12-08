document.addEventListener("DOMContentLoaded", () => {
    const content = window.portfolioContent;
    const year = document.getElementById("year");
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.getElementById("nav-links");
    const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const toTop = document.getElementById("to-top");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const resumeViewLink = document.getElementById("resume-view-link");
    const resumeDownloadLink = document.getElementById("resume-download-link");
    const resumeSectionLink = document.getElementById("resume-section-link");
    const commandPalette = document.getElementById("command-palette");
    const commandSearch = document.getElementById("command-search");
    const commandList = document.getElementById("command-list");
    const commandClose = document.querySelector(".command-close");
    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    };

    const commands = [
        ["Go to About", "#about"],
        ["Go to Experience", "#experience"],
        ["Go to Projects", "#projects"],
        ["Go to Skills", "#skills"],
        ["Go to Education", "#education"],
        ["Go to Journey", "#journey"],
        ["Go to Contact", "#contact"],
        ["View Resume", "resume.html?v=resume-20261208-2"],
        ["Open GitHub", "https://github.com/jeevanmanojsai"],
        ["Open LinkedIn", "https://linkedin.com/in/jeevan-manoj-sai-2a6224338"]
    ];

    const renderCommands = (query = "") => {
        if (!commandList) return;
        const normalizedQuery = query.trim().toLowerCase();
        commandList.innerHTML = commands
            .filter(([label]) => label.toLowerCase().includes(normalizedQuery))
            .map(([label, target]) => `<button type="button" class="command-item" data-target="${target}"><span>${label}</span><kbd>Enter</kbd></button>`)
            .join("");
    };

    const closeCommandPalette = () => {
        if (!commandPalette) return;
        commandPalette.hidden = true;
        document.body.classList.remove("palette-open");
    };

    const openCommandPalette = () => {
        if (!commandPalette) return;
        commandPalette.hidden = false;
        document.body.classList.add("palette-open");
        renderCommands();
        commandSearch?.focus();
    };

    if (commandPalette && commandList) {
        renderCommands();
        commandSearch?.addEventListener("input", () => renderCommands(commandSearch.value));
        commandClose?.addEventListener("click", closeCommandPalette);
        commandPalette.addEventListener("click", (event) => {
            if (event.target === commandPalette) closeCommandPalette();
            const button = event.target instanceof Element ? event.target.closest(".command-item") : null;
            if (!button) return;
            const target = button.getAttribute("data-target");
            closeCommandPalette();
            if (!target) return;
            if (target.startsWith("#")) {
                document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
            } else {
                window.open(target, "_blank", "noopener,noreferrer");
            }
        });
        document.addEventListener("keydown", (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                openCommandPalette();
            }
            if (event.key === "Escape") closeCommandPalette();
        });
    }

    const renderList = (targetId, items, renderItem) => {
        const target = document.getElementById(targetId);
        if (!target) return;
        target.innerHTML = items.map(renderItem).join("");
    };

    if (content) {
        document.title = content.seo.title;

        const descriptionTag = document.querySelector('meta[name="description"]');
        if (descriptionTag) {
            descriptionTag.setAttribute("content", content.seo.description);
        }

        setText("hero-eyebrow", content.hero.eyebrow);
        setText("hero-title", content.hero.title);
        setText("hero-lead", content.hero.lead);
        setText("profile-title", content.profile.title);
        setText("profile-summary", content.profile.summary);
        setText("about-heading", content.about.heading);
        setText("about-paragraph-one", content.about.paragraphOne);
        setText("about-paragraph-two", content.about.paragraphTwo);
        setText("contact-heading", content.contact.heading);
        setText("contact-description", content.contact.description);

        if (resumeViewLink && content.resume?.path) {
            resumeViewLink.href = content.resume.viewPath || content.resume.path;
            resumeViewLink.textContent = content.resume.viewLabel || "View Resume";
        }

        if (resumeDownloadLink && content.resume?.path) {
            resumeDownloadLink.href = content.resume.path;
            resumeDownloadLink.textContent = content.resume.downloadLabel || "Download Resume";
        }
        if (resumeSectionLink && content.resume?.path) {
            resumeSectionLink.href = content.resume.viewPath || content.resume.path;
        }

        renderList("hero-points", content.hero.points, (item) =>
            `<li><span>${item.value}</span>${item.label}</li>`
        );

        renderList("metrics-grid", content.metrics, (item) =>
            `<article class="metric-card"><strong>${item.value}</strong><span>${item.label}</span></article>`
        );

        renderList("focus-list", content.about.highlights, (item) =>
            `<article><h3>${item.title}</h3><p>${item.description}</p></article>`
        );

        const renderProject = (project, index) =>
            `<article class="project-card${project.title === "TraceVix" ? " project-card-primary" : ""} reveal" data-categories="${project.categories.join("|")}">
                ${project.featured && project.image ? `<div class="project-visual">
                    <img src="${project.image}" alt="${project.imageAlt}" loading="${project.title === "TraceVix" ? "eager" : "lazy"}" decoding="async">
                    <span class="visual-label">INTERFACE PREVIEW</span>
                </div>` : ""}
                <div class="project-top">
                    <span class="project-tag">${String(index + 1).padStart(2, "0")} · ${project.tag}</span>
                    <i class="${project.icon}"></i>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <ul class="project-list">
                    ${project.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
                </ul>
                <div class="stack" aria-label="Technology stack">
                    ${project.stack.map((technology) => `<span>${technology}</span>`).join("")}
                </div>
                <div class="project-links">
                    ${project.links.map((link) => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>`).join("")}
                </div>
                <button class="project-detail-btn" type="button">View project details</button>
            </article>`;

        const featuredOrder = [
            "TraceVix",
            "Government Subsidy Disbursement Tracking System",
            "HostelFix — Smart College Hostel Management & Maintenance System",
            "Smart Agriculture Prediction System",
            "Patient Condition Classification & Drug Review NLP"
        ];
        const featuredProjects = content.projects
            .filter((project) => project.featured)
            .sort((left, right) => featuredOrder.indexOf(left.title) - featuredOrder.indexOf(right.title));
        const moreProjects = content.projects.filter((project) => !project.featured);
        renderList("featured-projects-grid", featuredProjects, renderProject);
        renderList("more-projects-grid", moreProjects, (project, index) => renderProject(project, featuredProjects.length + index));

        renderList("experience-grid", content.experience, (item, index) =>
            `<article class="experience-item reveal">
                <div class="experience-node">${String(index + 1).padStart(2, "0")}</div>
                <div class="experience-card">
                    <p class="experience-badge">${item.badge}</p>
                    <p class="experience-organization">${item.organization} · ${item.role}</p>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <ul class="project-list">${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
                    <div class="stack">${item.stack.map((technology) => `<span>${technology}</span>`).join("")}</div>
                    <a href="${item.link}" target="_blank" rel="noopener noreferrer">View Source Code</a>
                </div>
            </article>`
        );

        const filterOptions = ["ALL", "FULL STACK", "JAVA", "AI / ML", "DEVELOPER TOOLS"];
        renderList("project-filters", filterOptions, (filter, index) =>
            `<button class="filter-btn${index === 0 ? " active" : ""}" type="button" data-filter="${filter}">${filter}</button>`
        );

        document.querySelectorAll(".filter-btn").forEach((button) => {
            button.addEventListener("click", () => {
                document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
                button.classList.add("active");
                const filter = button.dataset.filter;
                document.querySelectorAll("#featured-projects-grid .project-card, #more-projects-grid .project-card").forEach((card) => {
                    const categories = (card.dataset.categories?.split("|") || []).map((category) => category.toUpperCase());
                    card.hidden = filter !== "ALL" && !categories.includes(filter);
                });
            });

            document.querySelectorAll(".project-detail-btn").forEach((button) => {
                button.addEventListener("click", () => {
                    const card = button.closest(".project-card");
                    if (!card) return;
                    const isOpen = card.classList.toggle("details-open");
                    button.textContent = isOpen ? "Hide project details" : "View project details";
                    if (isOpen && !card.querySelector(".project-detail")) {
                        const detail = document.createElement("p");
                        detail.className = "project-detail";
                        detail.textContent = "Overview, key features, technology stack, and source links are listed above for a concise recruiter-first view.";
                        card.appendChild(detail);
                    }
                });
            });
        });

        renderList("skills-grid", content.skills, (skill) =>
            `<article class="skill-card reveal"><h3>${skill.title}</h3><p>${skill.description}</p></article>`
        );

        renderList("journey-grid", content.journey, (item) =>
            `<article class="timeline-item reveal">
                <span class="timeline-year">${item.year}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </article>`
        );

        const schemaTag = document.getElementById("person-schema");
        if (schemaTag) {
            const schema = {
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Jeevan Manoj Sai",
                jobTitle: "Software Developer",
                email: "mailto:jeevanmanojsai14@gmail.com",
                telephone: "+91 9110739050",
                url: "https://github.com/jeevanmanojsai",
                sameAs: [
                    "https://github.com/jeevanmanojsai",
                    "https://linkedin.com/in/jeevan-manoj-sai-2a6224338"
                ],
                alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "Aditya University"
                },
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Surampalem",
                    addressRegion: "Andhra Pradesh",
                    addressCountry: "India"
                },
                description: content.seo.description
            };

            schemaTag.textContent = JSON.stringify(schema);
        }
    }

    if (contactForm && formStatus && content?.contact?.formEndpoint) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const formData = new FormData(contactForm);
            formData.append("_subject", content.contact.subject || "New portfolio message");
            formData.append("_captcha", "false");

            if (submitButton instanceof HTMLButtonElement) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }

            formStatus.textContent = "Sending your message...";
            formStatus.classList.remove("success", "error");

            try {
                const response = await fetch(content.contact.formEndpoint, {
                    method: "POST",
                    headers: {
                        Accept: "application/json"
                    },
                    body: formData
                });

                if (!response.ok) {
                    throw new Error("Form submission failed");
                }

                formStatus.textContent = "Message sent successfully. I will get it in my email.";
                formStatus.classList.add("success");
                contactForm.reset();
            } catch (error) {
                formStatus.textContent = "Message could not be sent right now. Please email me directly at jeevanmanojsai14@gmail.com.";
                formStatus.classList.add("error");
            } finally {
                if (submitButton instanceof HTMLButtonElement) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Send Message";
                }
            }
        });
    }

    const dynamicRevealItems = document.querySelectorAll(".reveal");

    if (year) {
        year.textContent = String(new Date().getFullYear());
    }

    const closeMenu = () => {
        if (!menuBtn || !navLinks) return;
        menuBtn.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
    };

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const expanded = menuBtn.getAttribute("aria-expanded") === "true";
            menuBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
            navLinks.classList.toggle("open");
        });

        navAnchors.forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (event) => {
            const target = event.target;
            if (!(target instanceof Node)) return;

            if (!navLinks.contains(target) && !menuBtn.contains(target)) {
                closeMenu();
            }
        });
    }

    const updateActiveLink = () => {
        const current = window.scrollY + 160;

        sections.forEach((section) => {
            const id = section.getAttribute("id");
            if (!id) return;

            const link = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (!link) return;

            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const isActive = current >= top && current < bottom;
            link.classList.toggle("active", isActive);
        });
    };

    const toggleToTop = () => {
        if (!toTop) return;
        toTop.classList.toggle("show", window.scrollY > 520);
    };

    if (toTop) {
        toTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.18,
            rootMargin: "0px 0px -40px 0px"
        });

        dynamicRevealItems.forEach((item) => observer.observe(item));
    } else {
        dynamicRevealItems.forEach((item) => item.classList.add("visible"));
    }

    window.addEventListener("scroll", () => {
        updateActiveLink();
        toggleToTop();
    }, { passive: true });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            closeMenu();
        }
    });

    updateActiveLink();
    toggleToTop();
});
