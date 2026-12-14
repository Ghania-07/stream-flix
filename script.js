// Edit these movie records to customize the catalog. Poster paths must match
// the filenames in images/ exactly.
const movies = [
    {
        id: "avengers-endgame",
        title: "Avengers: Endgame",
        year: 2019,
        rating: "8.4",
        runtime: "3h 01m",
        type: "Movie",
        genres: ["Action", "Sci-Fi", "Adventure"],
        categories: ["Trending Now", "Blockbuster Action", "Sci-Fi & Adventure"],
        description: "After Thanos wipes out half of all life, the surviving Avengers risk one last mission through time to recover the Infinity Stones, bring everyone back, and face the Mad Titan again.",
        poster: "images/Avengers_ Endgame (2019) 1440 x 2880 wallpaper.jpg",
        trailer: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    },
    {
        id: "spider-man-no-way-home",
        title: "Spider-Man: No Way Home",
        year: 2021,
        rating: "8.2",
        runtime: "2h 28m",
        type: "Movie",
        genres: ["Action", "Sci-Fi", "Adventure"],
        categories: ["Trending Now", "Blockbuster Action", "Sci-Fi & Adventure"],
        description: "With his identity exposed, Peter Parker asks Doctor Strange to make the world forget he is Spider-Man. When the spell fractures reality, visitors from other universes arrive—and Peter must protect them all.",
        poster: "images/Spider-Man_ No Way Home (2021) – Epic Marvel Superhero Movie _ Must-Watch Action Adventure.jpg",
        trailer: "https://googleapis.com"
    },
    {
        id: "john-wick-chapter-4",
        title: "John Wick: Chapter 4",
        year: 2023,
        rating: "7.6",
        runtime: "2h 49m",
        type: "Movie",
        genres: ["Action", "Crime", "Thriller"],
        categories: ["Trending Now", "Blockbuster Action", "Top Rated Thrillers"],
        description: "With the High Table closing in, John Wick fights his way through a global network of assassins, seeking a path to freedom in a final showdown with the Marquis de Gramont.",
        poster: "images/John Wick 4 pelicula 2023 hd.jpg",
        trailer: "https://googleapis.com"
    },
    {
        id: "dune-part-two",
        title: "Dune: Part Two",
        year: 2024,
        rating: "8.5",
        runtime: "2h 46m",
        type: "Movie",
        genres: ["Sci-Fi", "Adventure", "Drama"],
        categories: ["Trending Now", "Sci-Fi & Adventure"],
        description: "Paul Atreides joins Chani and the Fremen on Arrakis, seeking justice against the Harkonnens while confronting a destiny that could reshape the entire galaxy.",
        poster: "images/Dune_ Part Two.jpg",
        trailer: "https://googleapis.com"
    },
    {
        id: "the-dark-knight",
        title: "The Dark Knight",
        year: 2008,
        rating: "9.0",
        runtime: "2h 32m",
        type: "Movie",
        genres: ["Action", "Crime", "Thriller"],
        categories: ["Trending Now", "Blockbuster Action", "Top Rated Thrillers"],
        description: "Batman, Lieutenant Gordon, and Harvey Dent take on Gotham's criminal underworld—until the Joker unleashes a campaign of chaos that tests the city's courage and its heroes.",
        poster: "images/Batman The Dark Knight Posters.jpg",
        trailer: "https://googleapis.com"
    },
    {
        id: "inception",
        title: "Inception",
        year: 2010,
        rating: "8.8",
        runtime: "2h 28m",
        type: "Movie",
        genres: ["Sci-Fi", "Action", "Thriller"],
        categories: ["Trending Now", "Sci-Fi & Adventure", "Top Rated Thrillers"],
        description: "A skilled thief who steals secrets from people's dreams is offered a chance to return home—if he can lead a team into a target's subconscious and plant an idea instead.",
        poster: "images/Inception (2010).jpg",
        trailer: "https://googleapis.com"
    },
    {
        id: "interstellar",
        title: "Interstellar",
        year: 2014,
        rating: "8.7",
        runtime: "2h 49m",
        type: "Movie",
        genres: ["Sci-Fi", "Adventure", "Drama"],
        categories: ["Trending Now", "Sci-Fi & Adventure", "Top Rated Thrillers"],
        description: "As Earth becomes increasingly uninhabitable, pilot Cooper joins a mission through a distant wormhole to search for a new home for humanity—leaving his children behind.",
        poster: "images/Interstellar.jpg",
        trailer: "https://googleapis.com"
    },
    {
        id: "top-gun-maverick",
        title: "Top Gun: Maverick",
        year: 2022,
        rating: "8.2",
        runtime: "2h 10m",
        type: "Movie",
        genres: ["Action", "Drama"],
        categories: ["Trending Now", "Blockbuster Action"],
        description: "After decades as a daring naval aviator, Maverick returns to train an elite team of Top Gun graduates for a dangerous mission—and comes face-to-face with his past.",
        poster: "images/Top Gun _ Maverick.jpg",
        trailer: "https://googleapis.com"
    }
];

const rowDefinitions = [
    { id: "row-trending", category: "Trending Now" },
    { id: "row-blockbuster", category: "Blockbuster Action" },
    { id: "row-scifi", category: "Sci-Fi & Adventure" },
    { id: "row-thrillers", category: "Top Rated Thrillers" },
    { id: "row-list", filter: (movie, savedIds) => savedIds.has(movie.id) }
];

const savedMovieIds = new Set();
const movieDialog = document.getElementById("movie-dialog");
const searchInput = document.getElementById("movie-search");
const searchMessage = document.getElementById("search-message");
const noResults = document.getElementById("no-results");
const listCount = document.getElementById("list-count");
const emptyList = document.getElementById("empty-list");
let activeMovie = null;
let activeCard = null;

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function movieMatches(movie, query) {
    if (!query) return true;
    return [movie.title, movie.description, movie.type, ...movie.genres, ...movie.categories]
        .join(" ")
        .toLowerCase()
        .includes(query);
}

function createMovieCard(movie, index) {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${movie.title}, rated ${movie.rating} out of 10`);
    card.dataset.movieId = movie.id;
    card.innerHTML = `
        <div class="card-art">
            <img src="${escapeHTML(movie.poster)}" alt="${escapeHTML(movie.title)} scene" loading="lazy">
            ${index < 3 ? `<span class="card-rank">#${index + 1} IN ROW</span>` : ""}
            <span class="card-play" aria-hidden="true"><span>▶</span></span>
        </div>
        <div class="card-info">
            <h3 class="card-title">${escapeHTML(movie.title)}</h3>
            <div class="card-meta"><span class="rating">★ ${escapeHTML(movie.rating)}</span><span>${escapeHTML(String(movie.year))}</span><span>${escapeHTML(movie.type)}</span></div>
        </div>`;
    return card;
}

function renderCatalog() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    rowDefinitions.forEach((row) => {
        const container = document.getElementById(row.id);
        const section = container.closest(".movie-section");
        const rowMovies = movies.filter((movie) => {
            const belongs = row.filter
                ? row.filter(movie, savedMovieIds)
                : movie.categories.includes(row.category);
            return belongs && movieMatches(movie, query);
        });

        container.replaceChildren(...rowMovies.map((movie, index) => createMovieCard(movie, index)));
        section.hidden = row.id === "row-list"
            ? query.length > 0 && rowMovies.length === 0
            : rowMovies.length === 0;
    });

    visibleCount = movies.filter((movie) => movieMatches(movie, query)).length;
    listCount.textContent = `${savedMovieIds.size} ${savedMovieIds.size === 1 ? "title" : "titles"}`;
    emptyList.hidden = savedMovieIds.size > 0;
    noResults.hidden = visibleCount > 0 || query.length === 0;
    searchMessage.textContent = query
        ? `${visibleCount} ${visibleCount === 1 ? "title" : "titles"} match “${searchInput.value.trim()}”`
        : "";
}

function openMovie(movie, trigger) {
    activeMovie = movie;
    activeCard = trigger;
    document.getElementById("dialog-title").textContent = movie.title;
    document.getElementById("dialog-meta").innerHTML = `
        <span class="rating">★ ${escapeHTML(movie.rating)}</span>
        <span class="meta-divider"></span><span>${escapeHTML(String(movie.year))}</span>
        <span class="meta-divider"></span><span>${escapeHTML(movie.runtime)}</span>
        <span class="quality-badge">HD</span>`;
    document.getElementById("dialog-description").textContent = movie.description;
    document.getElementById("dialog-genres").innerHTML = `<strong>Genres:</strong> ${movie.genres.map(escapeHTML).join(" · ")}`;
    updateListButton();
    movieDialog.showModal();
    const player = document.getElementById("trailer-player");
    const playbackError = document.getElementById("trailer-error");
    playbackError.hidden = true;
    player.src = movie.trailer;
    player.setAttribute("aria-label", `Trailer for ${movie.title}`);
    player.play().catch(() => {
        if (!movieDialog.open) return;
        playbackError.textContent = "The trailer could not autoplay. Use the video controls to try playing it.";
        playbackError.hidden = false;
    });
}

function updateListButton() {
    const isSaved = activeMovie && savedMovieIds.has(activeMovie.id);
    document.getElementById("list-toggle").textContent = isSaved ? "✓ Added to My List" : "＋ Add to My List";
}

function showMovieFromCard(card) {
    const movie = movies.find((item) => item.id === card.dataset.movieId);
    if (movie) openMovie(movie, card);
}

function setHero(movie) {
    document.getElementById("hero-title").textContent = movie.title;
    document.getElementById("hero-meta").innerHTML = `
        <span class="rating">★ ${escapeHTML(movie.rating)}</span>
        <span class="meta-divider"></span><span>${escapeHTML(String(movie.year))}</span>
        <span class="meta-divider"></span><span>${escapeHTML(movie.runtime)}</span>
        <span class="quality-badge">4K</span>`;
    document.getElementById("hero-description").textContent = movie.description;
    document.querySelector(".hero").style.backgroundImage = `url("${movie.poster}")`;
    document.getElementById("hero-play").addEventListener("click", () => openMovie(movie, null));
    document.getElementById("hero-info").addEventListener("click", () => openMovie(movie, null));
}

searchInput.addEventListener("input", renderCatalog);

document.addEventListener("click", (event) => {
    const card = event.target.closest(".movie-card");
    if (card) showMovieFromCard(card);
});

document.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches(".movie-card")) {
        event.preventDefault();
        showMovieFromCard(event.target);
    }
});

document.querySelector(".dialog-close").addEventListener("click", () => movieDialog.close());
movieDialog.addEventListener("click", (event) => {
    if (event.target === movieDialog) movieDialog.close();
});
movieDialog.addEventListener("close", () => {
    const player = document.getElementById("trailer-player");
    player.pause();
    player.removeAttribute("src");
    player.load();
    document.getElementById("trailer-error").hidden = true;
    if (activeCard && activeCard.isConnected) activeCard.focus();
});

document.getElementById("list-toggle").addEventListener("click", () => {
    if (!activeMovie) return;
    if (savedMovieIds.has(activeMovie.id)) {
        savedMovieIds.delete(activeMovie.id);
    } else {
        savedMovieIds.add(activeMovie.id);
    }
    updateListButton();
    renderCatalog();
});

document.getElementById("trailer-player").addEventListener("error", () => {
    if (!movieDialog.open) return;
    const playbackError = document.getElementById("trailer-error");
    playbackError.textContent = "Trailer unavailable: the configured URL does not point to a playable video file.";
    playbackError.hidden = false;
});

const signInDialog = document.getElementById("sign-in-dialog");
document.getElementById("sign-in-open").addEventListener("click", () => signInDialog.showModal());
signInDialog.querySelector(".dialog-close").addEventListener("click", () => signInDialog.close());
signInDialog.addEventListener("click", (event) => {
    if (event.target === signInDialog) signInDialog.close();
});
document.getElementById("sign-in-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("sign-in-feedback").textContent = "Thanks! Sign-in is not connected in this demo.";
});

setHero(movies[0]);
renderCatalog();
