// ========================
// SAMPLE MOVIE DATA
// ========================
const moviesData = [
    {
        id: 1,
        title: "Inception",
        genre: "Sci-Fi",
        year: 2010,
        rating: 9.3,
        poster: "https://source.unsplash.com/400x600/?inception,movie",
        description: "A skilled thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        cast: "Leonardo DiCaprio, Marion Cotillard, Ellen Page",
        duration: "148 min",
        trailerUrl: "https://www.youtube.com/embed/YoHD_XwrzKc"
    },
    {
        id: 2,
        title: "Oppenheimer",
        genre: "Drama",
        year: 2023,
        rating: 8.8,
        poster: "https://source.unsplash.com/400x600/?oppenheimer,film",
        description: "The atomic bomb story from the perspective of J. Robert Oppenheimer, the scientist who oversaw the development of the nuclear bomb during World War II.",
        cast: "Cillian Murphy, Robert Downey Jr., Emily Blunt",
        duration: "180 min",
        trailerUrl: "https://www.youtube.com/embed/bK6ldnjE3Z0"
    },
    {
        id: 3,
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        rating: 8.6,
        poster: "https://source.unsplash.com/400x600/?interstellar,space",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        duration: "169 min",
        trailerUrl: "https://www.youtube.com/embed/zSp5-punLqw"
    },
    {
        id: 4,
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        poster: "https://source.unsplash.com/400x600/?dark-knight,batsuit",
        description: "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest tests to fight injustice.",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
        duration: "152 min",
        trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        id: 5,
        title: "Dune",
        genre: "Sci-Fi",
        year: 2021,
        rating: 8.0,
        poster: "https://source.unsplash.com/400x600/?dune,desert",
        description: "Paul Atreides travels to the dangerous planet Arrakis to ensure the future of his family and people.",
        cast: "Timothée Chalamet, Zendaya, Oscar Isaac",
        duration: "156 min",
        trailerUrl: "https://www.youtube.com/embed/n9xhJrCcA-E"
    },
    {
        id: 6,
        title: "The Matrix",
        genre: "Sci-Fi",
        year: 1999,
        rating: 8.7,
        poster: "https://source.unsplash.com/400x600/?matrix,code",
        description: "A computer programmer discovers that reality as he knows it is a simulation created by machines.",
        cast: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
        duration: "136 min",
        trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8"
    },
    {
        id: 7,
        title: "Parasite",
        genre: "Thriller",
        year: 2019,
        rating: 8.5,
        poster: "https://source.unsplash.com/400x600/?parasite,movie",
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
        duration: "132 min",
        trailerUrl: "https://www.youtube.com/embed/5xH0HfJHsaY"
    },
    {
        id: 8,
        title: "Avatar",
        genre: "Sci-Fi",
        year: 2009,
        rating: 7.8,
        poster: "https://source.unsplash.com/400x600/?avatar,alien",
        description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
        cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
        duration: "162 min",
        trailerUrl: "https://www.youtube.com/embed/5PSNL1qE6VE"
    },
    {
        id: 9,
        title: "Pulp Fiction",
        genre: "Drama",
        year: 1994,
        rating: 8.9,
        poster: "https://source.unsplash.com/400x600/?pulp-fiction,tarantino",
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        cast: "John Travolta, Uma Thurman, Samuel L. Jackson",
        duration: "154 min",
        trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqJDE"
    },
    {
        id: 10,
        title: "Forrest Gump",
        genre: "Drama",
        year: 1994,
        rating: 8.8,
        poster: "https://source.unsplash.com/400x600/?forrest-gump,bench",
        description: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.",
        cast: "Tom Hanks, Robin Wright, Gary Sinise",
        duration: "142 min",
        trailerUrl: "https://www.youtube.com/embed/bLvqoHBptjg"
    },
    {
        id: 11,
        title: "The Shawshank Redemption",
        genre: "Drama",
        year: 1994,
        rating: 9.3,
        poster: "https://source.unsplash.com/400x600/?shawshank,prison",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        cast: "Tim Robbins, Morgan Freeman, Bob Gunton",
        duration: "142 min",
        trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco"
    },
    {
        id: 12,
        title: "Gladiator",
        genre: "Action",
        year: 2000,
        rating: 8.5,
        poster: "https://source.unsplash.com/400x600/?gladiator,roman",
        description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
        cast: "Russell Crowe, Joaquin Phoenix, Lucilla",
        duration: "155 min",
        trailerUrl: "https://www.youtube.com/embed/owK1qxDselE"
    },
    // Bollywood Entries
    {
        id: 13,
        title: "3 Idiots",
        genre: "Bollywood",
        year: 2009,
        rating: 8.4,
        poster: "https://source.unsplash.com/400x600/?3-idiots,bollywood",
        description: "Two friends are searching for their long-lost companion. They revisit their college days and shake up the system in the process.",
        cast: "Aamir Khan, R. Madhavan, Sharman Joshi",
        duration: "170 min",
        trailerUrl: "https://www.youtube.com/embed/K0eDlFX9GMc"
    },
    {
        id: 14,
        title: "Dangal",
        genre: "Bollywood",
        year: 2016,
        rating: 8.4,
        poster: "https://source.unsplash.com/400x600/?dangal,wrestling",
        description: "Former wrestler Mahavir Singh Phogat trains his daughters to become world-class wrestlers.",
        cast: "Aamir Khan, Sakshi Tanwar, Fatima Sana Shaikh",
        duration: "161 min",
        trailerUrl: "https://www.youtube.com/embed/x_7YlGv9u1g"
    },
    // Tollywood Entries
    {
        id: 15,
        title: "Baahubali: The Beginning",
        genre: "Tollywood",
        year: 2015,
        rating: 8.0,
        poster: "https://source.unsplash.com/400x600/?baahubali,epic",
        description: "In ancient India, an adventurous and courageous young man becomes involved in a decades-long feud between two warring people.",
        cast: "Prabhas, Rana Daggubati, Anushka Shetty",
        duration: "159 min",
        trailerUrl: "https://www.youtube.com/embed/sOEg_YZQsTI"
    },
    {
        id: 16,
        title: "Arjun Reddy",
        genre: "Tollywood",
        year: 2017,
        rating: 8.2,
        poster: "https://source.unsplash.com/400x600/?arjun-reddy,stylish",
        description: "A surgeon with anger management issues goes on a self-destructive path after the love of his life is forced to marry someone else.",
        cast: "Vijay Deverakonda, Shalini Pandey, Adithya",
        duration: "187 min",
        trailerUrl: "https://www.youtube.com/embed/jbY0-e3DNNw"
    }
];

// ========================
// STATE MANAGEMENT
// ========================
const state = {
    movies: [...moviesData],
    filteredMovies: [...moviesData],
    ratings: JSON.parse(localStorage.getItem('movieRatings')) || {},
    favorites: JSON.parse(localStorage.getItem('movieFavorites')) || [],
    reviews: JSON.parse(localStorage.getItem('movieReviews')) || {},
    currentMovie: null,
    currentRating: 0,
    filters: {
        genre: '',
        rating: '',
        year: ''
    }
};

// ========================
// DOM ELEMENTS
// ========================
const elements = {
    navBar: document.querySelector('.navbar'),
    moviesGrid: document.getElementById('moviesGrid'),
    searchInput: document.getElementById('searchInput'),
    genreFilter: document.getElementById('genreFilter'),
    ratingFilter: document.getElementById('ratingFilter'),
    yearFilter: document.getElementById('yearFilter'),
    clearFiltersBtn: document.getElementById('clearFilters'),
    
    movieModal: document.getElementById('movieModal'),
    closeModalBtn: document.getElementById('closeModal'),
    trailerModal: document.getElementById('trailerModal'),
    closeTrailerBtn: document.getElementById('closeTrailer'),
    ratingModal: document.getElementById('ratingModal'),
    closeRatingBtn: document.getElementById('closeRating'),
    submitRatingBtn: document.getElementById('submitRating'),
    
    trendingSlider: document.getElementById('trendingSlider'),
    prevTrendingBtn: document.getElementById('prevTrending'),
    nextTrendingBtn: document.getElementById('nextTrending'),
    
    trailerBtn: document.getElementById('trailerBtn'),
    rateBtnHero: document.getElementById('rateBtn'),
    
    toast: document.getElementById('toast'),
    newsletterForm: document.getElementById('newsletterForm'),
    loadingSpinner: document.getElementById('loadingSpinner')
};

// ========================
// INITIALIZATION
// ========================
document.addEventListener('DOMContentLoaded', () => {
    populateSearchSuggestions();
    renderMovies(state.filteredMovies);
    renderTrendingMovies();
    setupEventListeners();
    setupScrollEffects();
    loadRatings();
    loadFavorites();
});

// ========================
// RENDER FUNCTIONS
// ========================
function renderMovies(movies) {
    elements.moviesGrid.innerHTML = '';
    
    if (movies.length === 0) {
        elements.moviesGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p style="font-size: 1.2rem;">No movies found. Try adjusting your filters.</p>
            </div>
        `;
        return;
    }
    
    movies.forEach((movie, index) => {
        const movieCard = createMovieCard(movie);
        movieCard.style.animationDelay = `${index * 0.1}s`;
        movieCard.style.animation = 'fadeInUp 0.6s ease-out forwards';
        movieCard.style.opacity = '0';
        elements.moviesGrid.appendChild(movieCard);
    });
}

// fallback image used when an individual poster fails to load
const FALLBACK_POSTER = 'https://via.placeholder.com/400x600?text=No+Image';

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
        <div class="movie-overlay">
            <div class="movie-overlay-content">
                <i class="fas fa-play"></i>
                <i class="fas fa-heart"></i>
                <i class="fas fa-share-alt"></i>
            </div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span class="movie-genre">${movie.genre}</span>
                <div>
                    <span class="movie-rating"><i class="fas fa-star"></i> ${movie.rating}</span>
                    <span class="movie-year">${movie.year}</span>
                </div>
            </div>
        </div>
    `;
    
    // ensure poster is always visible even if the source fails
    const img = card.querySelector('.movie-poster');
    img.addEventListener('error', () => {
        img.src = FALLBACK_POSTER;
        img.classList.remove('lazy'); // in case the poster had lazy logic applied
    });

    // add click handler for play icon to open trailer in same tab
    const playIcon = card.querySelector('.fa-play');
    playIcon.addEventListener('click', (e) => {
        e.stopPropagation(); // prevent the card click from triggering modal
        if (movie.trailerUrl) {
            window.open(movie.trailerUrl, '_blank');
        }
    });
    // add click handler for heart icon to toggle favorite
    const heartIcon = card.querySelector('.fa-heart');
    heartIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(movie.id);
        updateHeartIcon(heartIcon, movie.id);
    });
    updateHeartIcon(heartIcon, movie.id); // initial state
    card.addEventListener('click', () => openMovieModal(movie));
    return card;
}

function renderTrendingMovies() {
    elements.trendingSlider.innerHTML = '';
    const trendingMovies = state.movies
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
    
    trendingMovies.forEach((movie) => {
        const card = document.createElement('div');
        card.className = 'trending-card';
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="trending-card-overlay">
                <div class="trending-card-title">${movie.title}</div>
                <div class="trending-card-meta">
                    <span>${movie.genre}</span>
                    <span><i class="fas fa-star"></i> ${movie.rating}</span>
                </div>
                <button class="watch-now-btn">
                    <i class="fas fa-play"></i> Watch Now
                </button>
            </div>
        `;
        // add click handler for watch now button to open trailer in new tab
        const watchBtn = card.querySelector('.watch-now-btn');
        watchBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent card click
            if (movie.trailerUrl) {
                window.open(movie.trailerUrl, '_blank');
            }
        });
        card.addEventListener('click', () => openMovieModal(movie));
        elements.trendingSlider.appendChild(card);
    });
}

// ========================
// FILTER AND SEARCH
// ========================
function setupEventListeners() {
    // Search
    elements.searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        applyFilters(searchTerm);
    });
    
    // Filters
    elements.genreFilter.addEventListener('change', (e) => {
        state.filters.genre = e.target.value;
        applyFilters();
    });
    
    elements.ratingFilter.addEventListener('change', (e) => {
        state.filters.rating = e.target.value;
        applyFilters();
    });
    
    elements.yearFilter.addEventListener('change', (e) => {
        state.filters.year = e.target.value;
        applyFilters();
    });
    
    elements.clearFiltersBtn.addEventListener('click', clearFilters);
    
    // Modal Events
    elements.closeModalBtn.addEventListener('click', closeMovieModal);
    elements.closeTrailerBtn.addEventListener('click', closeTrailerModal);
    elements.closeRatingBtn.addEventListener('click', closeRatingModal);
    elements.submitRatingBtn.addEventListener('click', submitRating);
    
    elements.movieModal.addEventListener('click', (e) => {
        if (e.target === elements.movieModal) closeMovieModal();
    });
    
    elements.trailerModal.addEventListener('click', (e) => {
        if (e.target === elements.trailerModal) closeTrailerModal();
    });
    
    elements.ratingModal.addEventListener('click', (e) => {
        if (e.target === elements.ratingModal) closeRatingModal();
    });
    
    // Hero Buttons
    elements.trailerBtn.addEventListener('click', () => {
        // navigate to trailer URL in new tab
        const movie = state.currentMovie || state.movies[0];
        if (movie && movie.trailerUrl) {
            window.open(movie.trailerUrl, '_blank');
        }
    });
    
    elements.rateBtnHero.addEventListener('click', () => {
        openRatingModal(state.currentMovie || state.movies[0]);
    });
    
    // Trending Slider
    elements.prevTrendingBtn.addEventListener('click', () => {
        elements.trendingSlider.scrollBy({ left: -300, behavior: 'smooth' });
    });
    
    elements.nextTrendingBtn.addEventListener('click', () => {
        elements.trendingSlider.scrollBy({ left: 300, behavior: 'smooth' });
    });
    
    // Newsletter
    elements.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = elements.newsletterForm.querySelector('input[type="email"]').value;
        showToast(`Thanks for subscribing, ${email}!`, 'success');
        elements.newsletterForm.reset();
    });
    
    // Theme Toggle
    document.querySelector('.theme-toggle').addEventListener('click', toggleTheme);
}

function applyFilters(searchTerm = '') {
    elements.loadingSpinner.classList.add('active');
    
    setTimeout(() => {
        state.filteredMovies = state.movies.filter(movie => {
            const matchesSearch = movie.title.toLowerCase().includes(searchTerm) ||
                                movie.description.toLowerCase().includes(searchTerm);
            const matchesGenre = !state.filters.genre || movie.genre === state.filters.genre;
            const matchesRating = !state.filters.rating || movie.rating >= parseFloat(state.filters.rating);
            const matchesYear = !state.filters.year || movie.year === parseInt(state.filters.year);
            
            return matchesSearch && matchesGenre && matchesRating && matchesYear;
        });
        
        renderMovies(state.filteredMovies);
        elements.loadingSpinner.classList.remove('active');
    }, 300);
}

function clearFilters() {
    state.filters = { genre: '', rating: '', year: '' };
    elements.genreFilter.value = '';
    elements.ratingFilter.value = '';
    elements.yearFilter.value = '';
    elements.searchInput.value = '';
    state.filteredMovies = [...state.movies];
    renderMovies(state.filteredMovies);
    showToast('Filters cleared!', 'success');
}

// ========================
// MODAL FUNCTIONS
// ========================
function openMovieModal(movie) {
    state.currentMovie = movie;
    
    document.getElementById('modalTitle').textContent = movie.title;
    const modalPoster = document.getElementById('modalPoster');
    modalPoster.src = movie.poster;
    // fallback in case the poster fails to load
    modalPoster.onerror = () => { modalPoster.src = FALLBACK_POSTER; };

    document.getElementById('modalGenre').textContent = movie.genre;
    document.getElementById('modalYear').textContent = movie.year;
    document.getElementById('modalDuration').textContent = `${movie.duration}`;
    document.getElementById('modalDescription').textContent = movie.description;
    document.getElementById('modalCast').textContent = movie.cast;
    
    // Render stars
    renderStarsDisplay(movie);
    renderStarsInput(movie);
    renderTrailer(movie);
    
    elements.movieModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMovieModal() {
    elements.movieModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openTrailerModal(movie) {
    const trailerHtml = `<iframe width="100%" height="100%" src="${movie.trailerUrl}?autoplay=1" frameborder="0" allowfullscreen allow="autoplay" style="border-radius: var(--border-radius-lg);"></iframe>`;
    document.getElementById('trailerPlayer').innerHTML = trailerHtml;
    elements.trailerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeTrailerModal() {
    elements.trailerModal.classList.remove('active');
    document.getElementById('trailerPlayer').innerHTML = '';
    document.body.style.overflow = 'auto';
}

function openRatingModal(movie) {
    state.currentMovie = movie;
    state.currentRating = 0;
    
    document.getElementById('ratingMovieTitle').textContent = movie.title;
    document.getElementById('ratingFeedback').textContent = '';
    document.getElementById('ratingMessage').innerHTML = '';
    
    renderLargeStarsInput();
    elements.ratingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRatingModal() {
    elements.ratingModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function renderStarsDisplay(movie) {
    const container = document.getElementById('starsDisplay');
    container.innerHTML = '';
    
    const avgRating = getAverageRating(movie.id);
    const displayRating = avgRating || movie.rating;
    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        star.className = i <= displayRating ? 'fas fa-star' : 'far fa-star';
        container.appendChild(star);
    }
    
    document.getElementById('ratingText').textContent = `${displayRating.toFixed(1)} / 10`;
}

function renderStarsInput(movie) {
    const container = document.getElementById('starsInput');
    container.innerHTML = '';
    
    const userRating = state.ratings[movie.id] || 0;
    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        star.className = i <= userRating ? 'fas fa-star' : 'far fa-star';
        star.style.cursor = 'pointer';
        
        star.addEventListener('click', () => rateMovie(movie.id, i));
        star.addEventListener('mouseenter', () => {
            for (let j = 1; j <= 5; j++) {
                const s = container.children[j - 1];
                s.className = j <= i ? 'fas fa-star' : 'far fa-star';
            }
        });
        
        container.appendChild(star);
    }
    
    container.addEventListener('mouseleave', () => {
        renderStarsInput(movie);
    });
}

function renderLargeStarsInput() {
    const container = document.getElementById('largeStarsInput');
    container.innerHTML = '';
    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        star.className = i <= state.currentRating ? 'fas fa-star active' : 'far fa-star';
        star.style.cursor = 'pointer';
        
        star.addEventListener('click', () => {
            state.currentRating = i;
            updateRatingFeedback(i);
            renderLargeStarsInput();
        });
        
        star.addEventListener('mouseenter', () => {
            for (let j = 1; j <= 5; j++) {
                const s = container.children[j - 1];
                s.className = j <= i ? 'fas fa-star' : 'far fa-star';
            }
        });
        
        container.appendChild(star);
    }
    
    container.addEventListener('mouseleave', () => {
        renderLargeStarsInput();
    });
}

function updateRatingFeedback(rating) {
    const feedback = {
        1: "I didn't like it",
        2: "It was okay",
        3: "Good movie",
        4: "Really good",
        5: "Masterpiece!"
    };
    
    document.getElementById('ratingFeedback').textContent = feedback[rating] || '';
}

function rateMovie(movieId, rating) {
    state.ratings[movieId] = rating;
    saveRatings();
    // showToast('Rating saved! ⭐', 'success');
    showReviewPrompt();
    
    // Re-render if modal is open
    const movie = state.movies.find(m => m.id === movieId);
    if (state.currentMovie && state.currentMovie.id === movieId) {
        renderStarsInput(movie);
    }
}

function submitRating() {
    if (state.currentRating === 0) {
        showToast('Please select a rating', 'error');
        return;
    }
    
    rateMovie(state.currentMovie.id, state.currentRating);
    closeRatingModal();
}

function renderTrailer(movie) {
    const container = document.getElementById('trailerContainer');
    container.innerHTML = `<iframe width="100%" height="100%" src="${movie.trailerUrl}" frameborder="0" allowfullscreen></iframe>`;
}

// ========================
// RATING MANAGEMENT
// ========================
function getAverageRating(movieId) {
    const userRating = state.ratings[movieId];
    return userRating || 0;
}

function toggleFavorite(movieId) {
    const index = state.favorites.indexOf(movieId);
    if (index > -1) {
        state.favorites.splice(index, 1);
    } else {
        state.favorites.push(movieId);
    }
    saveFavorites();
    showToast(state.favorites.includes(movieId) ? 'Added to favorites! ❤️' : 'Removed from favorites', 'success');
}

function updateHeartIcon(icon, movieId) {
    if (state.favorites.includes(movieId)) {
        icon.className = 'fas fa-heart';
        icon.style.color = 'var(--accent-secondary)';
    } else {
        icon.className = 'far fa-heart';
        icon.style.color = '';
    }
}

function saveFavorites() {
    localStorage.setItem('movieFavorites', JSON.stringify(state.favorites));
}

function saveRatings() {
    localStorage.setItem('movieRatings', JSON.stringify(state.ratings));
}

function saveReviews() {
    localStorage.setItem('movieReviews', JSON.stringify(state.reviews));
}

function showReviewPrompt() {
    const modal = document.getElementById('reviewModal');
    modal.style.display = 'flex';
}

function hideReviewPrompt() {
    const modal = document.getElementById('reviewModal');
    modal.style.display = 'none';
    // Close the movie modal to return to home page
    closeMovieModal();
}

function submitReview() {
    const reviewText = document.getElementById('reviewText').value.trim();
    if (!reviewText) {
        showToast('Please write a review before submitting', 'error');
        return;
    }
    
    // Save review to localStorage
    state.reviews[state.currentMovie.id] = reviewText;
    saveReviews();
    
    // Clear the textarea
    document.getElementById('reviewText').value = '';
    
    showToast('Review submitted successfully! 🎉', 'success');
    hideReviewPrompt();
}

function populateSearchSuggestions() {
    const datalist = document.getElementById('movieList');
    state.movies.forEach(movie => {
        const option = document.createElement('option');
        option.value = movie.title;
        datalist.appendChild(option);
    });
}

// ========================
// SCROLL EFFECTS
// ========================
function setupScrollEffects() {
    // Navbar scroll effect
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        
        // Add shadow to navbar when scrolling
        if (scrollTop > 50) {
            elements.navBar.classList.add('scrolled');
        } else {
            elements.navBar.classList.remove('scrolled');
        }
        
        // Parallax effect on hero
        const hero = document.querySelector('.hero');
        const heroBackground = document.getElementById('heroBackground');
        if (heroBackground && scrollTop < hero.offsetHeight) {
            heroBackground.style.transform = `translateY(${scrollTop * 0.5}px)`;
        }
        
        // Scroll reveal animations
        revealOnScroll();
        
        lastScrollTop = scrollTop;
    });
}

function revealOnScroll() {
    const elements = document.querySelectorAll('[data-animate]');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// ========================
// TOAST NOTIFICATIONS
// ========================
function showToast(message, type = 'info') {
    elements.toast.textContent = message;
    elements.toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// ========================
// THEME TOGGLE
// ========================
function toggleTheme() {
    const theme = 'dark';

    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // show sun icon for dark theme
    const icon = document.querySelector('.theme-toggle i');
    icon.className = 'fas fa-moon';
}

// Initialize theme
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', 'dark');
document.querySelector('.theme-toggle i').className = 'fas fa-moon';

// ========================
// SMOOTH SCROLL BEHAVIOR
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================
// KEYBOARD SHORTCUTS
// ========================
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        closeMovieModal();
        closeTrailerModal();
        closeRatingModal();
    }
    
    // CMD/CTRL + K or F to focus search
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'f')) {
        e.preventDefault();
        elements.searchInput.focus();
    }
});

// ========================
// LAZY LOADING SETUP
// ========================
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
    }
}

// ========================
// PERFORMANCE OPTIMIZATIONS
// ========================
// Debounce search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedSearch = debounce((searchTerm) => {
    applyFilters(searchTerm);
}, 300);

elements.searchInput.removeEventListener('input', (e) => applyFilters(e.target.value.toLowerCase()));
elements.searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value.toLowerCase());
});

// ========================
// MOBILE MENU TOGGLE
// ========================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
        hamburger?.classList.remove('active');
    });
});

// ========================
// REVIEW PROMPT MODAL
// ========================
document.getElementById('submitReviewBtn').addEventListener('click', submitReview);

// Close modal when clicking outside
document.getElementById('reviewModal').addEventListener('click', (e) => {
    if (e.target.id === 'reviewModal') {
        hideReviewPrompt();
    }
});
// SET HERO CONTENT DYNAMICALlY
// ========================
function updateHeroSection() {
    // pick a random movie from the full list rather than hard‑coding 3
    const featuredMovie = state.movies[Math.floor(Math.random() * state.movies.length)];
    
    document.getElementById('heroTitle').textContent = featuredMovie.title;
    document.getElementById('heroDescription').textContent = featuredMovie.description;
    const heroBg = document.getElementById('heroBackground');
    heroBg.style.backgroundImage = `url('${featuredMovie.poster}')`;
    // error handling not available for background-image; preload and fallback
    const img = new Image();
    img.src = featuredMovie.poster;
    img.onerror = () => {
        heroBg.style.backgroundImage = `url('${FALLBACK_POSTER}')`;
    };
    
    state.currentMovie = featuredMovie;
}

updateHeroSection();

// ========================
// DYNAMIC HERO ROTATION
// ========================
setInterval(updateHeroSection, 15000); // Change hero every 15 seconds

console.log('🎬 RohitFlix Movie Platform Loaded Successfully!');
console.log('📊 Total Movies:', state.movies.length);
console.log('✨ Happy browsing!');
