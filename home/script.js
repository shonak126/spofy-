// Loading Screen Animation
document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const mainApp = document.getElementById('main-app');
    
    // Simulate loading time (reduced to 1 second for testing)
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        
        // Wait for fade out animation to complete
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            mainApp.style.display = 'block';
            
            // Add fade-in animation to main app
            mainApp.style.opacity = '0';
            setTimeout(() => {
                mainApp.style.transition = 'opacity 0.5s ease-in';
                mainApp.style.opacity = '1';
            }, 10);
        }, 500);
    }, 500);
});

// Add scroll effect to top navigation
window.addEventListener('scroll', () => {
    const topNav = document.querySelector('.top-nav');
    if (window.scrollY > 50) {
        topNav.classList.add('scrolled');
    } else {
        topNav.classList.remove('scrolled');
    }
});

// Category Button Interaction
const categoryButtons = document.querySelectorAll('.category-btn');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
    });
});

// Bottom Navigation Interaction
const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        const href = item.getAttribute('href');
        
        // Only prevent default and handle active state for # links
        if (href === '#') {
            e.preventDefault();
            navItems.forEach(navItem => navItem.classList.remove('active'));
            item.classList.add('active');
        }
        // For actual navigation links (like search.html), let them work normally
    });
});

// Album Card Click Interaction
const albumCards = document.querySelectorAll('.album-card');

albumCards.forEach(card => {
    card.addEventListener('click', () => {
        const albumTitle = card.querySelector('.album-title').textContent;
        const albumArtist = card.querySelector('.album-artist').textContent;
        
        // Create a subtle feedback effect
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 100);
        
        console.log(`Playing: ${albumTitle} by ${albumArtist}`);
        // In a real app, this would navigate to the album page or start playing
    });
});

// Quick Access Card Click Interaction
const quickCards = document.querySelectorAll('.quick-card');

quickCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('.quick-title').textContent;
        
        // Create a subtle feedback effect
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 100);
        
        console.log(`Opening: ${title}`);
        // In a real app, this would navigate to the playlist/album
    });
});

// Play Button Click Interaction (prevent card click when clicking play button)
const playButtons = document.querySelectorAll('.play-button');
let currentlyPlaying = null;

playButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const card = button.closest('.album-card');
        const albumTitle = card.querySelector('.album-title').textContent;
        const albumArtist = card.querySelector('.album-artist').textContent;
        const albumImage = card.querySelector('.album-cover img').src;
        
        // Toggle play/pause
        if (currentlyPlaying === button) {
            // Pause
            button.innerHTML = `
                <svg viewBox="0 0 24 24" fill="black">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            `;
            currentlyPlaying = null;
            hideNowPlaying();
        } else {
            // Play
            if (currentlyPlaying) {
                currentlyPlaying.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="black">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                `;
            }
            button.innerHTML = `
                <svg viewBox="0 0 24 24" fill="black">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                </svg>
            `;
            currentlyPlaying = button;
            showNowPlaying(albumTitle, albumArtist, albumImage);
        }
        
        // Add ripple effect
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
        
        console.log(`Playing: ${albumTitle} by ${albumArtist}`);
    });
});

// Show Now Playing Bar
let progressInterval = null;
let currentTime = 0;
let totalDuration = 180; // 3 minutes default

function showNowPlaying(title, artist, image) {
    let nowPlayingBar = document.getElementById('now-playing-bar');
    if (!nowPlayingBar) {
        nowPlayingBar = document.createElement('div');
        nowPlayingBar.id = 'now-playing-bar';
        nowPlayingBar.className = 'now-playing-bar';
        nowPlayingBar.innerHTML = `
            <div class="now-playing-content">
                <img src="${image}" alt="${title}" class="now-playing-image">
                <div class="now-playing-info">
                    <div class="now-playing-title">${title}</div>
                    <div class="now-playing-artist">${artist}</div>
                </div>
                <div class="track-actions">
                    <button class="heart-btn" aria-label="Like">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="now-playing-center">
                <div class="now-playing-controls">
                    <button class="control-btn shuffle-btn" aria-label="Shuffle">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M13.151.922a.75.75 0 10-1.06 1.06L13.109 3H11.16a3.75 3.75 0 00-2.873 1.34l-6.173 7.356A2.25 2.25 0 01.39 12.5H0V14h.391a3.75 3.75 0 002.873-1.34l6.173-7.356a2.25 2.25 0 011.724-.804h1.947l-1.017 1.018a.75.75 0 00 1.06 1.06L15.98 3.75 13.15.922zM.391 3.5H0V2h.391c1.109 0 2.16.49 2.873 1.34L4.89 5.277l-.979 1.167-1.796-2.14A2.25 2.25 0 00.39 3.5z"/>
                            <path d="M7.5 10.723l.98-1.167.957 1.14a2.25 2.25 0 001.724.804h1.947l-1.017-1.018a.75.75 0 111.06-1.06l2.829 2.828-2.829 2.828a.75.75 0 11-1.06-1.06L13.109 13H11.16a3.75 3.75 0 01-2.873-1.34l-.787-.938z"/>
                        </svg>
                    </button>
                    <button class="control-btn skip-back" aria-label="Previous">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M3.3 1a.7.7 0 01.7.7v5.15l9.95-5.744a.7.7 0 011.05.606v12.575a.7.7 0 01-1.05.607L4 9.149V14.3a.7.7 0 01-.7.7H1.7a.7.7 0 01-.7-.7V1.7a.7.7 0 01.7-.7h1.6z"/>
                        </svg>
                    </button>
                    <button class="control-btn play-pause" aria-label="Play">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                        </svg>
                    </button>
                    <button class="control-btn skip-forward" aria-label="Next">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M12.7 1a.7.7 0 00-.7.7v5.15L2.05 1.107A.7.7 0 001 1.712v12.575a.7.7 0 001.05.607L12 9.149V14.3a.7.7 0 00.7.7h1.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7h-1.6z"/>
                        </svg>
                    </button>
                    <button class="control-btn repeat-btn" aria-label="Repeat">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M0 4.75A3.75 3.75 0 013.75 1h8.5A3.75 3.75 0 0116 4.75v5a3.75 3.75 0 01-3.75 3.75H9.81l1.018 1.018a.75.75 0 11-1.06 1.06L6.939 12.75l2.829-2.828a.75.75 0 111.06 1.06L9.811 12h2.439a2.25 2.25 0 002.25-2.25v-5a2.25 2.25 0 00-2.25-2.25h-8.5a2.25 2.25 0 00-2.25 2.25v5A2.25 2.25 0 003.75 12H5v1.5H3.75A3.75 3.75 0 010 9.75v-5z"/>
                        </svg>
                    </button>
                </div>
                <div class="progress-section">
                    <span class="time-display time-current">0:00</span>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill"></div>
                    </div>
                    <span class="time-display time-total">3:00</span>
                </div>
            </div>
            <div class="now-playing-right">
                <div class="volume-section">
                    <button class="volume-btn" aria-label="Mute">
                        <svg viewBox="0 0 16 16" fill="currentColor">
                            <path d="M9.741.85a.75.75 0 01.375.65v13a.75.75 0 01-1.125.65l-6.925-4a3.642 3.642 0 01-1.33-4.967 3.639 3.639 0 011.33-1.332l6.925-4a.75.75 0 01.75 0zm-6.924 5.3a2.139 2.139 0 000 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 010 4.88z"/>
                            <path d="M11.5 13.614a5.752 5.752 0 000-11.228v1.55a4.252 4.252 0 010 8.127v1.55z"/>
                        </svg>
                    </button>
                    <input type="range" class="volume-slider" min="0" max="100" value="70" aria-label="Volume">
                </div>
                <button class="queue-btn" aria-label="Queue">
                    <svg viewBox="0 0 16 16" fill="currentColor">
                        <path d="M15 15H1v-1.5h14V15zm0-4.5H1V9h14v1.5zm-14-7A2.5 2.5 0 013.5 1h9a2.5 2.5 0 010 5h-9A2.5 2.5 0 011 3.5zm2.5-1a1 1 0 000 2h9a1 1 0 100-2h-9z"/>
                    </svg>
                </button>
            </div>
        `;
        document.body.appendChild(nowPlayingBar);
        
        // Add event listeners
        setupNowPlayingListeners(nowPlayingBar);
    } else {
        nowPlayingBar.querySelector('.now-playing-image').src = image;
        nowPlayingBar.querySelector('.now-playing-title').textContent = title;
        nowPlayingBar.querySelector('.now-playing-artist').textContent = artist;
    }
    
    setTimeout(() => nowPlayingBar.classList.add('show'), 10);
    startProgressAnimation();
}

// Setup event listeners for now playing bar
function setupNowPlayingListeners(bar) {
    // Heart button
    const heartBtn = bar.querySelector('.heart-btn');
    heartBtn.addEventListener('click', () => {
        heartBtn.classList.toggle('liked');
    });
    
    // Shuffle button
    const shuffleBtn = bar.querySelector('.shuffle-btn');
    shuffleBtn.addEventListener('click', () => {
        shuffleBtn.classList.toggle('active');
    });
    
    // Repeat button
    const repeatBtn = bar.querySelector('.repeat-btn');
    repeatBtn.addEventListener('click', () => {
        repeatBtn.classList.toggle('active');
    });
    
    // Volume slider
    const volumeSlider = bar.querySelector('.volume-slider');
    const volumeBtn = bar.querySelector('.volume-btn');
    
    volumeSlider.addEventListener('input', (e) => {
        const value = e.target.value;
        volumeSlider.style.background = `linear-gradient(to right, #1DB954 0%, #1DB954 ${value}%, #4d4d4d ${value}%, #4d4d4d 100%)`;
    });
    
    // Initialize volume slider background
    volumeSlider.style.background = `linear-gradient(to right, #1DB954 0%, #1DB954 70%, #4d4d4d 70%, #4d4d4d 100%)`;
    
    // Volume mute toggle
    let lastVolume = 70;
    volumeBtn.addEventListener('click', () => {
        if (volumeSlider.value > 0) {
            lastVolume = volumeSlider.value;
            volumeSlider.value = 0;
        } else {
            volumeSlider.value = lastVolume;
        }
        volumeSlider.dispatchEvent(new Event('input'));
    });
    
    // Progress bar click
    const progressBar = bar.querySelector('.progress-bar-bg');
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        currentTime = percent * totalDuration;
        updateProgress();
    });
}

// Start progress animation
function startProgressAnimation() {
    currentTime = 0;
    if (progressInterval) clearInterval(progressInterval);
    
    progressInterval = setInterval(() => {
        currentTime += 1;
        if (currentTime >= totalDuration) {
            currentTime = 0;
        }
        updateProgress();
    }, 1000);
}

// Update progress bar and time
function updateProgress() {
    const bar = document.getElementById('now-playing-bar');
    if (!bar) return;
    
    const progressFill = bar.querySelector('.progress-bar-fill');
    const timeCurrent = bar.querySelector('.time-current');
    
    const percent = (currentTime / totalDuration) * 100;
    progressFill.style.width = percent + '%';
    
    const minutes = Math.floor(currentTime / 60);
    const seconds = Math.floor(currentTime % 60);
    timeCurrent.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Hide Now Playing Bar
function hideNowPlaying() {
    const nowPlayingBar = document.getElementById('now-playing-bar');
    if (nowPlayingBar) {
        nowPlayingBar.classList.remove('show');
    }
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
}

// Horizontal Scroll Enhancement for Touch Devices
const scrollContainers = document.querySelectorAll('.scroll-container');

scrollContainers.forEach(container => {
    let isDown = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
        isDown = true;
        container.style.cursor = 'grabbing';
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    });

    container.addEventListener('mouseleave', () => {
        isDown = false;
        container.style.cursor = 'grab';
    });

    container.addEventListener('mouseup', () => {
        isDown = false;
        container.style.cursor = 'grab';
    });

    container.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    });
});

// Profile Icon Interaction
const profileIcon = document.querySelector('.profile-icon');

profileIcon.addEventListener('click', () => {
    console.log('Profile clicked');
    // In a real app, this would open the profile menu
    
    // Add a subtle animation
    profileIcon.style.transform = 'rotate(360deg) scale(1.1)';
    setTimeout(() => {
        profileIcon.style.transform = '';
    }, 300);
});

// Lazy Loading Images (Performance Optimization)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// Prevent Image Drag
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.addEventListener('dragstart', (e) => {
        e.preventDefault();
    });
});

// Add smooth appearance animation on scroll
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(section);
    });
};

// Initialize animations after main app loads
setTimeout(observeElements, 3000);

// Console welcome message
console.log('%c🎵 Spotify Clone ', 'background: #1DB954; color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%cWelcome to your music streaming experience!', 'color: #1DB954; font-size: 14px;');

// Now Playing Bar Controls
const playBtn = document.querySelector('.play-btn');
const heartBtn = document.querySelector('.heart-btn');
const shuffleBtn = document.querySelector('.shuffle-btn');
const repeatBtn = document.querySelector('.repeat-btn');
const progressBar = document.querySelector('.progress-bar');
const progressFill = document.querySelector('.progress-fill');
const currentTimeEl = document.querySelector('.current-time');
const totalTimeEl = document.querySelector('.total-time');

let isPlaying = true;
let currentTime = 23; // 23 seconds
let totalTime = 195; // 3:15 in seconds
let isShuffled = false;
let repeatMode = 0; // 0: off, 1: repeat all, 2: repeat one

// Format time in MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Update progress bar
function updateProgress() {
    const percentage = (currentTime / totalTime) * 100;
    progressFill.style.width = percentage + '%';
    currentTimeEl.textContent = formatTime(currentTime);
}

// Play/Pause button
playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playBtn.classList.toggle('playing');
    
    if (isPlaying) {
        console.log('Playing: Excuses by AP Dhillon, Gurinder Gill');
    } else {
        console.log('Paused');
    }
});

// Heart/Like button
heartBtn.addEventListener('click', () => {
    heartBtn.classList.toggle('liked');
    const isLiked = heartBtn.classList.contains('liked');
    console.log(isLiked ? 'Added to Liked Songs' : 'Removed from Liked Songs');
    
    // Add animation
    heartBtn.style.transform = 'scale(1.3)';
    setTimeout(() => {
        heartBtn.style.transform = '';
    }, 200);
});

// Shuffle button
shuffleBtn.addEventListener('click', () => {
    isShuffled = !isShuffled;
    shuffleBtn.classList.toggle('active');
    console.log('Shuffle: ' + (isShuffled ? 'On' : 'Off'));
});

// Repeat button
repeatBtn.addEventListener('click', () => {
    repeatMode = (repeatMode + 1) % 3;
    
    if (repeatMode === 0) {
        repeatBtn.classList.remove('active');
        console.log('Repeat: Off');
    } else if (repeatMode === 1) {
        repeatBtn.classList.add('active');
        console.log('Repeat: All');
    } else {
        repeatBtn.classList.add('active');
        console.log('Repeat: One');
    }
});

// Progress bar click
progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    currentTime = Math.floor(percentage * totalTime);
    updateProgress();
    console.log('Seeked to: ' + formatTime(currentTime));
});

// Previous track
document.querySelector('.prev-btn').addEventListener('click', () => {
    console.log('Previous track');
    currentTime = 0;
    updateProgress();
});

// Next track
document.querySelector('.next-btn').addEventListener('click', () => {
    console.log('Next track');
    currentTime = 0;
    updateProgress();
});

// Simulate playback progress
setInterval(() => {
    if (isPlaying && currentTime < totalTime) {
        currentTime++;
        updateProgress();
    } else if (currentTime >= totalTime) {
        // Song ended
        if (repeatMode === 2) {
            // Repeat one
            currentTime = 0;
        } else if (repeatMode === 1) {
            // Repeat all - go to next song
            console.log('Next track (repeat all)');
            currentTime = 0;
        } else {
            // Stop playing
            isPlaying = false;
            playBtn.classList.remove('playing');
        }
        updateProgress();
    }
}, 1000);

// Initialize display
updateProgress();
