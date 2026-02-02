// Login
function login() {
  const username = document.getElementById("username").value;
  if (username === "") {
    alert("Enter username");
    return;
  }
  localStorage.setItem("user", username);
  window.location.href = "home.html";
}

// Logout
function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// Add Review
function addReview(movie, genre, rateId, reviewId) {
  const rating = document.getElementById(rateId).value;
  const review = document.getElementById(reviewId).value;

  if (!rating || !review) {
    alert("Please give rating and review");
    return;
  }

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.push({ movie, genre, rating: Number(rating), review });

  localStorage.setItem("reviews", JSON.stringify(reviews));
  showRecommendation();
  alert("Review submitted!");
}

// Recommendation Logic
function showRecommendation() {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  if (reviews.length === 0) return;

  let genreScore = {};

  reviews.forEach(r => {
    genreScore[r.genre] = (genreScore[r.genre] || 0) + r.rating;
  });

  let favGenre = Object.keys(genreScore)
    .reduce((a, b) => genreScore[a] > genreScore[b] ? a : b);

  document.getElementById("recommendation").innerText =
    `You seem to like ${favGenre} movies. We recommend more ${favGenre} films 🎬`;
}

// Auto run on home page
if (window.location.pathname.includes("home.html")) {
  showRecommendation();
}
