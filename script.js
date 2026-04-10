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
    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    };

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
            resumeViewLink.href = content.resume.path;
            resumeViewLink.textContent = content.resume.viewLabel || "View Resume";
        }

        if (resumeDownloadLink && content.resume?.path) {
            resumeDownloadLink.href = content.resume.path;
            resumeDownloadLink.textContent = content.resume.downloadLabel || "Download Resume";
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

        renderList("projects-grid", content.projects, (project) =>
            `<article class="project-card reveal">
                <div class="project-top">
                    <span class="project-tag">${project.tag}</span>
                    <i class="${project.icon}"></i>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <ul class="project-list">
                    ${project.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
                </ul>
                <p class="stack">${project.stack}</p>
                <a href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkLabel || "Open GitHub"}</a>
            </article>`
        );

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
                name: "Bara Jeevan Manoj Sai",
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
