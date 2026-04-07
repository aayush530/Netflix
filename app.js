let movies = [];
let filtered = [];
let page = 0;
let limit = 20;

let movieContainer = document.getElementById("movies");
let searchInput = document.getElementById("search");
let statusDiv = document.getElementById("status");

let player = document.getElementById("player");
let video = document.getElementById("video");
let closeBtn = document.getElementById("close");

// sample videos
let videoList = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
];


// internet status
function updateStatus() {
  statusDiv.innerText = navigator.onLine ? "Online" : "Offline";
}

window.addEventListener("online", updateStatus);
window.addEventListener("offline", updateStatus);
updateStatus();


// render movies
function renderMovies() {
  let start = page * limit;
  let end = start + limit;

  let data = filtered.slice(start, end);

  for (let i = 0; i < data.length; i++) {
    let m = data[i];

    let div = document.createElement("div");
    div.className = "movie";

    let img = document.createElement("img");
    if (m.image) {
      img.src = m.image.medium;
    }

    let name = document.createElement("p");
    name.innerText = m.name;

    div.appendChild(img);
    div.appendChild(name);

    // play different video on click
    div.addEventListener("click", function () {
      let index = m.id % videoList.length;
      video.src = videoList[index];
      player.style.display = "flex";
    });

    movieContainer.appendChild(div);
  }
}


// search
searchInput.addEventListener("input", function () {
  let value = searchInput.value.toLowerCase();

  let result = movies.filter(function (m) {
    return m.name.toLowerCase().includes(value);
  });

  // remove duplicates
  let unique = [];
  let ids = {};

  for (let i = 0; i < result.length; i++) {
    if (!ids[result[i].id]) {
      unique.push(result[i]);
      ids[result[i].id] = true;
    }
  }

  filtered = unique;

  movieContainer.innerHTML = "";
  page = 0;
  renderMovies();
});


// scroll load
window.addEventListener("scroll", function () {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
    page++;
    renderMovies();
  }
});


// close video
closeBtn.addEventListener("click", function () {
  player.style.display = "none";
  video.pause();
});


// start app
async function init() {
  let data = await fetchMovies();

  // make data large
  let temp = [];
  for (let i = 0; i < 50; i++) {
    temp = temp.concat(data);
  }

  movies = temp;
  filtered = movies;

  let top = movies[0];
  if (top.image) {
    document.getElementById("top-show").style.backgroundImage =
      "url(" + top.image.original + ")";
  }

  renderMovies();
}

init();