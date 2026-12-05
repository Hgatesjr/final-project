const API_KEY = "f2436150";
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let currentMovies = [];

//Event listener submit
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const searchTerm = searchInput.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

//Fetch movies from API



//display movies in the grid
function displayMovies(movies) {
  const moviesResults = movies
    .map((movie) => {
      const poster = movie.Poster !== "N/A" ? movie.Poster : '';

      return `
      <div class="movie-card">
          ${poster ? `<img class="movie-card__img" src="${poster}" alt="${movie.Title}">` : ''}
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>
  `;
    })
    .join("");

  moviesGrid.innerHTML = moviesResults;
}
