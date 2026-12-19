const searchForm = document.querySelector("#site-search-form");

if (searchForm) {
    const searchInput = document.querySelector("#site-search");

    searchInput.addEventListener("blur", () => {
        if (!searchInput.value.trim()) {
            searchInput.setCustomValidity("Enter a word to search.");
            searchInput.reportValidity();
        }
    });

    searchInput.addEventListener("input", () => searchInput.setCustomValidity(""));

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const query = searchInput.value.trim().toLowerCase();

        if (!query) {
            searchInput.setCustomValidity("Enter a word to search.");
            searchInput.reportValidity();
            searchInput.focus();
            return;
        }

        searchInput.setCustomValidity("");

        const destinations = [
            { page: "projects.html", terms: ["project", "subclub", "mqtt", "android", "list", "app"] },
            { page: "resume.html", terms: ["resume", "experience", "work", "job", "history"] },
            { page: "certifications.html", terms: ["cert", "certification", "comptia", "a+"] },
            { page: "skills.html", terms: ["skill", "skills", "python", "django", "flask", "network", "programming", "it", "database", "sql", "web"] },
            { page: "index.html", terms: ["about", "biography", "education", "home", "stephen", "coursework", "gpa"] }
        ];

        const match = destinations.find((destination) =>
            destination.terms.some((term) => query.includes(term))
        );

        const target = match ? match.page : "index.html";
        alert("Search submitted! Redirecting to " + target);
        window.location.href = target;
    });
}
