const searchForm = document.querySelector("#site-search-form");

if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const searchInput = document.querySelector("#site-search");
        const query = searchInput.value.trim().toLowerCase();

        if (!query) {
            searchInput.focus();
            return;
        }

        const destinations = [
            { page: "projects.html", terms: ["project", "subclub", "mqtt", "android", "list", "app"] },
            { page: "resume.html", terms: ["resume", "experience", "work", "job"] },
            { page: "certifications.html", terms: ["cert", "certification", "comptia", "a+"] },
            { page: "skills.html", terms: ["skill", "skills", "python", "django", "flask", "network", "programming", "it"] },
            { page: "index.html", terms: ["about", "biography", "education", "home", "stephen"] }
        ];

        const match = destinations.find((destination) =>
            destination.terms.some((term) => query.includes(term))
        );

        window.location.href = match ? match.page : "index.html";
    });
}
