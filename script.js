const API_KEY = 'f2436150';
const searchForm = document.querySelector('#serchForm');
const searchInput = document.querySelector('#serchInput');
const moviesGrid = document.querySelector('#moviesGrid');
const resultsInfo = document.querySelector('#resultsInfo');
const sortSelect = document.querySelector('#sortSelect');

let currentMovies = [];

//Event listener 
searchForm.addEventListener('submit',  (e) => {
    e.preventDefault();
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        fetchMovies(searchTerm);

    }
});