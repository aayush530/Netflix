const API_URL = "https://api.tvmaze.com/shows"; 

async function fetchMovies() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data;
}