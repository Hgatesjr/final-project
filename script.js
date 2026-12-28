const API_KEY = "f2436150";
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let currentMovies = [];

//Event listener submit
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

//Fetch movies from API

async function fetchMovies(searchTerm) {
  // showSkeletons();

  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm || "avengers"}`,
  );
  const data = await response.json();

  if (data.Response === "True") {
    currentMovies = data.Search;
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    sortSelect.value = "default";
    displayMovies(currentMovies);
  } else {
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    moviesGrid.innerHTML = `<p>No movies found.</p>`;
    currentMovies = [];
  }
}

fetchMovies ()

//display movies in the grid
function displayMovies(movies) {
  const moviesResults = movies
    .map((movie) => {
      const poster = movie.Poster !== "N/A" ? movie.Poster : "";

      return `
      <div class="movie-card">
          ${poster ? `<img class="movie-card__img" src="${poster}" alt="${movie.Title}">` : ""}
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>
  `;
    })
    .join("");

  moviesGrid.innerHTML = moviesResults;
}

// Sort movies

sortSelect.addEventListener("change", (e) => {
  sortMovies(e.target.value);
});

function sortMovies(sortType) {
  let sortedMovies = [...currentMovies];

  if (sortType === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortType === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortType === "newest") {
    sortedMovies.sort((a, b) => number(b.Year) - number(a.Year));
  } else if (sortType === "oldest") {
    sortedMovies.sort((a, b) => number(a.Year) - number(b.Year));
  }

  displayMovies(sortedMovies);
}
