const API_KEY = 'YOUR_TMDB_API_KEY';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('search');
const movieContainer = document.getElementById('movieContainer');

searchBtn.addEventListener('click', () => {
  const query = searchInput.value;
  fetchMovies(query);
});

async function fetchMovies(query) {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
  const data = await res.json();
  displayMovies(data.results);
}

function displayMovies(movies) {
  movieContainer.innerHTML = '';
  movies.forEach(movie => {
    const movieEl = document.createElement('div');
    movieEl.classList.add('movie-card');
    movieEl.innerHTML = `
      <img src="${IMG_URL + movie.poster_path}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>Rating: ${movie.vote_average}</p>
      <p>Release: ${movie.release_date}</p>
    `;
    movieContainer.appendChild(movieEl);
  });
}
