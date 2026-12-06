document.addEventListener("DOMContentLoaded", function () {
    // Mobile navigation toggle and active link highlight
    const navToggle = document.getElementById("navToggle");
    const navList = document.getElementById("navList");

    if (navToggle && navList) {
        navToggle.addEventListener("click", function () {
            navList.classList.toggle("open");
        });
    }

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav ul a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active-link");
        }
    });





    // Local fallback catalogue if data/catalogue.json cannot be fetched (e.g. file://)
    const fallbackCatalogue = [
        {
            id: 1,
            title: "spiderman one last swing",
            genre: "Action",
            year: 2025,
            duration: "2h 18m",
            description: "Our hero races across rooftops and portals to find his way back home.",
            image: "images/spiderman-one-last-swing.jpg",
            trailer: "https://www.youtube.com/embed/Tt5F0DQoWJA"
        },
        {
            id: 2,
            title: "avangers domsday",
            genre: "Action",
            year: 2026,
            duration: "2h 35m",
            description: "Earth's mightiest defenders unite for one final stand against doomsday.",
            image: "images/avangers-doomsday.jpeg",
            trailer: "https://www.youtube.com/embed/irVNGjRFZGk"
        },
        {
            id: 3,
            title: "Primetime",
            genre: "Action",
            year: 2026,
            duration: "1h 52m",
            description: "A crime thriller following a television host drawn into a dangerous undercover sting.",
            image: "images/Primetime.png",
            trailer: "https://www.youtube.com/embed/nuFQF7VFt5E"
        },
        {
            id: 4,
            title: "Tsotsi",
            genre: "Drama",
            year: 2005,
            duration: "1h 34m",
            description: "A young Johannesburg gang leader's life changes after he steals a car and discovers a baby in the back seat.",
            image: "images/Tsotsi.png",
            trailer: "https://www.youtube.com/embed/ATs7PCkeFWo"
        },
        {
            id: 5,
            title: "jansen huang the chinese spy",
            genre: "Documentary",
            year: 2024,
            duration: "1h 30m",
            description: "An investigative look into covert intelligence and undercover networks.",
            image: "images/Jamsen Huang the chinese spy.png",
            trailer: "https://www.youtube.com/embed/0LcOTn9XhuE"
        },
        {
            id: 6,
            title: "Theranos",
            genre: "Documentary",
            year: 2019,
            duration: "1h 59m",
            description: "The rise and collapse of Elizabeth Holmes and Theranos, the blood-testing startup that promised to revolutionize healthcare.",
            image: "images/elizabeth holmes_ Theranos.jpeg",
            trailer: "https://www.youtube.com/embed/kyjQgIexxIo"
        },
        {
            id: 7,
            title: "Cat Matlala: 9 Lives",
            genre: "Documentary",
            year: 2025,
            duration: "1h 40m",
            description: "Following the remarkable comeback story that captured everyone's attention.",
            image: "images/cat-matlala-9-lives.jpeg",
            trailer: "https://www.youtube.com/embed/L6w34kiQa2g?start=1011"
        },
        {
            id: 8,
            title: "Godzilla Minus One",
            genre: "Action",
            year: 2023,
            duration: "2h 4m",
            description: "In postwar Japan, a traumatized former pilot joins civilians to confront a massive, regenerating kaiju.",
            image: "images/godzilla minus one.png",
            trailer: "https://www.youtube.com/embed/rCXx8hx0PLs"
        },
        {
            id: 9,
            title: "Sarafina",
            genre: "Drama",
            year: 1992,
            duration: "1h 57m",
            description: "A young South African student finds courage through music and her teacher's guidance during the 1976 Soweto Uprising.",
            image: "images/sarafina.png",
            trailer: "https://www.youtube.com/embed/sILIdOSGeDM"
        },
        {
            id: 10,
            title: "Diary of a Wimpy Kid",
            genre: "Comedy",
            year: 2010,
            duration: "1h 34m",
            description: "Middle-schooler Greg Heffley tries to survive awkward friendships, bullies, and his family while chasing popularity.",
            image: "images/diary of a wimpy kid.png",
            trailer: "https://www.youtube.com/embed/GgyIWm5zxbI"
        },
        {
            id: 11,
            title: "12 Dates of Christmas",
            genre: "Romance",
            year: 2011,
            duration: "1h 30m",
            description: "Reliving Christmas Eve on a loop gives Kate a chance to mend her relationships and find unexpected love.",
            image: "images/12 dates of Christmas.png",
            trailer: "https://www.youtube.com/embed/AGFqDK6CT0U"
        },
        {
            id: 12,
            title: "Blood Diamond",
            genre: "Drama",
            year: 2006,
            duration: "2h 23m",
            description: "During Sierra Leone's civil war, a fisherman and a smuggler search for a rare diamond that could reunite a family.",
            image: "images/blood diamond.png",
            trailer: "https://www.youtube.com/embed/y2sZ0pwJkxc"
        }
    ];

    let catalogue = [];

    // Read and update saved titles (localStorage + window.name fallback for file://).
    function getWatchlist() {
        try {
            const raw = localStorage.getItem("streamaWatchlist");
            if (raw !== null) {
                const saved = JSON.parse(raw);
                if (Array.isArray(saved)) return saved;
            }
        } catch (e) {
            // Fall through to window.name
        }
        try {
            if (window.name && window.name.startsWith("streamaWatchlist:")) {
                const saved = JSON.parse(window.name.slice("streamaWatchlist:".length));
                if (Array.isArray(saved)) return saved;
            }
        } catch (e) {
            return [];
        }
        return [];
    }

    function saveWatchlist(list) {
        const json = JSON.stringify(list);
        try {
            localStorage.setItem("streamaWatchlist", json);
        } catch (e) {
            // Ignore storage errors on restricted file:// origins
        }
        try {
            window.name = "streamaWatchlist:" + json;
        } catch (e) {
            // Ignore
        }
    }

    function isInWatchlist(id) {
        return getWatchlist().includes(id);
    }

    function showFeedback(containerId, message, type) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const alert = document.createElement("div");
        alert.className = `alert alert-${type} alert-dismissible fade show`;
        alert.setAttribute("role", "alert");
        alert.append(message);

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.className = "btn-close";
        closeButton.setAttribute("data-bs-dismiss", "alert");
        closeButton.setAttribute("aria-label", "Close");
        alert.append(closeButton);
        container.replaceChildren(alert);
    }

    function toggleWatchlist(id) {
        const list = getWatchlist();
        const index = list.indexOf(id);

        if (index === -1) {
            list.push(id);
        } else {
            list.splice(index, 1);
        }
        saveWatchlist(list);
    }

    // Render catalogue cards and handle their buttons with one listener per grid.
    function renderCards(items, containerId, feedbackContainerId, emptyMessage) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (!items.length) {
            container.innerHTML = `<div class="col-12"><div class="alert alert-secondary mb-0">${emptyMessage || "No titles found."}</div></div>`;
            return;
        }

        container.innerHTML = items.map(function (movie) {
            const saved = isInWatchlist(movie.id);
            return `<div class="col-sm-6 col-md-4 col-lg-3">
                <div class="card movie-card h-100">
                    <img src="${movie.image}" class="movie-poster" alt="${movie.title}">
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <span class="badge bg-primary">${movie.genre}</span>
                            <small class="text-muted">${movie.year} • ${movie.duration}</small>
                        </div>
                        <h5 class="card-title text-capitalize">${movie.title}</h5>
                        <p class="card-text small text-muted flex-grow-1">${movie.description}</p>
                        <div class="d-grid gap-2 mt-2">
                            <a href="watch.html?id=${movie.id}" class="btn btn-primary btn-sm"><i class="fas fa-play"></i> Watch Trailer</a>
                            <button type="button" class="btn btn-outline-${saved ? "danger" : "secondary"} btn-sm" data-action="list" data-id="${movie.id}">${saved ? "Remove from My List" : "Add to My List"}</button>
                        </div>
                    </div>
                </div>
            </div>`;
        }).join("");

        container.onclick = function (event) {
            const button = event.target.closest("[data-action]");
            if (!button) return;
            const id = Number(button.dataset.id);
            if (button.dataset.action === "list") {
                toggleWatchlist(id, feedbackContainerId);
                refreshCurrentView();
            }
        };
    }

    // Page views (Home, Browse, Watchlist)
    function renderHome() {
        const trendingGrid = document.getElementById("trendingGrid");
        const newReleasesGrid = document.getElementById("newReleasesGrid");
        const recommendedGrid = document.getElementById("recommendedGrid");
        if (!trendingGrid && !newReleasesGrid && !recommendedGrid) return;

        if (trendingGrid) {
            renderCards(catalogue.slice(0, 4), "trendingGrid", "homeStatus");
        }
        if (newReleasesGrid) {
            const newest = catalogue.slice().sort(function (a, b) {
                return b.year - a.year;
            }).slice(0, 4);
            renderCards(newest, "newReleasesGrid", "homeStatus");
        }
        if (recommendedGrid) {
            renderCards(catalogue.slice(8, 12), "recommendedGrid", "homeStatus");
        }
    }

    function renderBrowse() {
        const grid = document.getElementById("catalogueGrid");
        if (!grid) return;

        const searchEl = document.getElementById("browseSearch");
        const genreEl = document.getElementById("genreFilter");
        const sortEl = document.getElementById("sortSelect");

        const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
        const genre = genreEl ? genreEl.value : "all";
        const sort = sortEl ? sortEl.value : "default";

        let filtered = catalogue.filter(function (m) {
            const matchesGenre = genre === "all" || m.genre === genre;
            const matchesSearch =
                !query ||
                m.title.toLowerCase().includes(query) ||
                m.description.toLowerCase().includes(query);
            return matchesGenre && matchesSearch;
        });

        if (sort === "title-asc") {
            filtered = filtered.slice().sort(function (a, b) {
                return a.title.localeCompare(b.title);
            });
        } else if (sort === "year-desc") {
            filtered = filtered.slice().sort(function (a, b) {
                return b.year - a.year;
            });
        }

        renderCards(filtered, "catalogueGrid", "browseAlert", "No matching titles found.");
    }

    function renderWatchlist() {
        const grid = document.getElementById("watchlistGrid");
        if (!grid) return;

        const searchEl = document.getElementById("watchlistSearch");
        const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
        const savedIds = getWatchlist();

        const items = catalogue.filter(function (m) {
            const inList = savedIds.indexOf(m.id) !== -1;
            const matchesSearch = !query || m.title.toLowerCase().includes(query);
            return inList && matchesSearch;
        });

        renderCards(
            items,
            "watchlistGrid",
            "watchlistAlert",
            "Your Watchlist is currently empty. Visit Browse to add titles!"
        );
    }

    function renderWatchPage() {
        const titleEl = document.getElementById("watchTitle");
        if (!titleEl || !catalogue.length) return;

        const params = new URLSearchParams(window.location.search);
        const requestedId = Number(params.get("id"));
        const item = catalogue.find(function (m) { return m.id === requestedId; }) || catalogue[0];

        document.title = item.title + " | Streama k'hona";
        titleEl.textContent = item.title;
        document.getElementById("watchGenre").textContent = item.genre;
        document.getElementById("watchMeta").textContent = item.year + " • " + item.duration;
        document.getElementById("watchDesc").textContent = item.description;

        const video = document.getElementById("watchTrailer");
        const frame = document.getElementById("watchTrailerFrame");
        const isYouTube = (item.trailer || "").includes("youtube.com/embed/");

        if (video) {
            video.classList.toggle("d-none", isYouTube);
            if (!isYouTube) {
                video.src = item.trailer;
                video.load();
            }
        }
        if (frame) {
            frame.classList.toggle("d-none", !isYouTube);
            frame.src = isYouTube ? item.trailer : "";
        }

        const watchBtn = document.getElementById("watchListBtn");
        if (watchBtn) {
            const updateBtn = function () {
                watchBtn.textContent = isInWatchlist(item.id) ? "Remove from My List" : "Add to My List";
            };
            watchBtn.onclick = function () {
                toggleWatchlist(item.id, "watchStatus");
                updateBtn();
            };
            updateBtn();
        }
    }

    function refreshCurrentView() {
        renderHome();
        renderBrowse();
        renderWatchlist();
        renderWatchPage();
    }

    
    const browseSearch = document.getElementById("browseSearch");
    const genreFilter = document.getElementById("genreFilter");
    const sortSelect = document.getElementById("sortSelect");
    const watchlistSearch = document.getElementById("watchlistSearch");

    if (browseSearch) browseSearch.addEventListener("input", renderBrowse);
    if (genreFilter) genreFilter.addEventListener("change", renderBrowse);
    if (sortSelect) sortSelect.addEventListener("change", renderBrowse);
    if (watchlistSearch) watchlistSearch.addEventListener("input", renderWatchlist);

    // Fallback for Catalogue JSON
    function loadCatalogue() {
        const statusEl = document.getElementById("fetchStatus");
        if (statusEl) {
            statusEl.innerHTML = '<div class="text-muted small">Loading catalogue...</div>';
        }

        fetch("data/catalogue.json")
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }
                return response.json();
            })
            .then(function (data) {
                catalogue = data;
                if (statusEl) {
                    statusEl.innerHTML = "";
                }
                refreshCurrentView();
            })
            .catch(function () {
                catalogue = fallbackCatalogue;
                if (statusEl) {
                    statusEl.innerHTML = "";
                }
                refreshCurrentView();
            });
    }

    loadCatalogue();

    // Review / sign-up form validation (review.html)
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim();
            const genre = document.getElementById("signupGenre").value.trim();
            const comment = document.getElementById("signupComment").value.trim();

            if (name.length < 2) {
                showFeedback("signupAlert", "Please enter a display name (at least 2 characters).", "danger");
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showFeedback("signupAlert", "Please enter a valid email address.", "danger");
                return;
            }
            if (!genre) {
                showFeedback("signupAlert", "Please select your favorite genre.", "danger");
                return;
            }
            if (comment.length < 5) {
                showFeedback("signupAlert", "Please write a short review (at least 5 characters).", "danger");
                return;
            }

            showFeedback(
                "signupAlert",
                "Demo submission received for " + name + " (" + genre + "). No real account was created.",
                "success"
            );
            signupForm.reset();
        });
    }
});
