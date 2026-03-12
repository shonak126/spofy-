// Sample data for search
const musicData = {
    songs: [
        { title: "Brown Munde", artist: "AP Dhillon", duration: "3:24", image: "https://i.scdn.co/image/ab67616d00001e02f8319s61d3b9d9e8e9e9e9e9" },
        { title: "Excuses", artist: "AP Dhillon", duration: "2:53", image: "https://i.scdn.co/image/ab67616d00001e02e5c5c5c5c5c5c5c5c5c5c5c5" },
        { title: "G.O.A.T.", artist: "Diljit Dosanjh", duration: "3:15", image: "https://i.scdn.co/image/ab67616d00001e02a0a0a0a0a0a0a0a0a0a0a0a0" },
        { title: "Kya Baat Ay", artist: "Harrdy Sandhu", duration: "3:01", image: "https://i.scdn.co/image/ab67616d00001e02a9a9a9a9a9a9a9a9a9a9a9a9" },
        { title: "295", artist: "Sidhu Moose Wala", duration: "3:35", image: "https://i.scdn.co/image/ab67616d00001e02h1h1h1h1h1h1h1h1h1h1h1h1" },
        { title: "Lehanga", artist: "Jass Manak", duration: "2:47", image: "https://i.scdn.co/image/ab67616d00001e02h2h2h2h2h2h2h2h2h2h2h2h2" },
        { title: "Tauba Tauba", artist: "Karan Aujla", duration: "3:21", image: "https://i.scdn.co/image/ab67616d00001e02k1k1k1k1k1k1k1k1k1k1k1k1" },
        { title: "Softly", artist: "Karan Aujla", duration: "2:58", image: "https://i.scdn.co/image/ab67616d00001e02k1k1k1k1k1k1k1k1k1k1k1k1" },
        { title: "So High", artist: "Sidhu Moose Wala", duration: "3:12", image: "https://i.scdn.co/image/ab67616d00001e02h1h1h1h1h1h1h1h1h1h1h1h1" },
        { title: "Teeje Week", artist: "Jordan Sandhu", duration: "3:05", image: "https://i.scdn.co/image/ab67616d00001e021e7c7b8c8c8c8c8c8c8c8c8c" },
        { title: "Bachke Rehna", artist: "Arjan Dhillon", duration: "2:52", image: "https://i.scdn.co/image/ab67616d00001e022e2e2e2e2e2e2e2e2e2e2e2e" },
        { title: "Munda", artist: "Navaan Sandhu", duration: "3:18", image: "https://i.scdn.co/image/ab67616d00001e023f3f3f3f3f3f3f3f3f3f3f3f" },
        { title: "Qismat", artist: "Ammy Virk", duration: "3:45", image: "https://i.scdn.co/image/ab67616d00001e02a1a1a1a1a1a1a1a1a1a1a1a1" },
        { title: "Sardara", artist: "Sukha", duration: "3:08", image: "https://i.scdn.co/image/ab67616d00001e021f1f1f1f1f1f1f1f1f1f1f1f" },
        { title: "Elevated", artist: "Shubh", duration: "2:43", image: "https://i.scdn.co/image/ab67616d00001e02s1s1s1s1s1s1s1s1s1s1s1s1" },
        { title: "No Love", artist: "Shubh", duration: "2:35", image: "https://i.scdn.co/image/ab67616d00001e02s1s1s1s1s1s1s1s1s1s1s1s1" },
        { title: "Three Peg", artist: "Sharry Mann", duration: "3:28", image: "https://i.scdn.co/image/ab67616d00001e02sh1sh1sh1sh1sh1sh1sh1sh1" },
        { title: "Kamli", artist: "Mankirt Aulakh", duration: "3:15", image: "https://i.scdn.co/image/ab67616d00001e02m1m1m1m1m1m1m1m1m1m1m1m1" }
    ],
    artists: [
        { name: "AP Dhillon", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02f8319s61d3b9d9e8e9e9e9e9" },
        { name: "Diljit Dosanjh", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02a0a0a0a0a0a0a0a0a0a0a0a0" },
        { name: "Sidhu Moose Wala", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02h1h1h1h1h1h1h1h1h1h1h1h1" },
        { name: "Harrdy Sandhu", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02a9a9a9a9a9a9a9a9a9a9a9a9" },
        { name: "Jass Manak", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02h2h2h2h2h2h2h2h2h2h2h2h2" },
        { name: "Karan Aujla", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02k1k1k1k1k1k1k1k1k1k1k1k1" },
        { name: "Ammy Virk", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02a1a1a1a1a1a1a1a1a1a1a1a1" },
        { name: "Jordan Sandhu", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e021e7c7b8c8c8c8c8c8c8c8c8c" },
        { name: "Arjan Dhillon", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e022e2e2e2e2e2e2e2e2e2e2e2e" },
        { name: "Navaan Sandhu", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e023f3f3f3f3f3f3f3f3f3f3f3f" },
        { name: "Sukha", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e021f1f1f1f1f1f1f1f1f1f1f1f" },
        { name: "Shubh", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02s1s1s1s1s1s1s1s1s1s1s1s1" },
        { name: "Sharry Mann", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02sh1sh1sh1sh1sh1sh1sh1sh1" },
        { name: "Mankirt Aulakh", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02m1m1m1m1m1m1m1m1m1m1m1m1" },
        { name: "Babbu Maan", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02b1b1b1b1b1b1b1b1b1b1b1b1" },
        { name: "Guru Randhawa", type: "Artist", genre: "Punjabi", image: "https://i.scdn.co/image/ab67616d00001e02g1g1g1g1g1g1g1g1g1g1g1g1" }
    ]
};

// DOM Elements
const searchInput = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearSearch');
const searchResults = document.getElementById('searchResults');
const browseSection = document.getElementById('browseSection');
const topResult = document.getElementById('topResult');
const songResults = document.getElementById('songResults');
const artistResults = document.getElementById('artistResults');

// Search functionality
let searchTimeout;
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    
    // Show/hide clear button
    clearBtn.style.display = query ? 'flex' : 'none';
    
    // Clear previous timeout
    clearTimeout(searchTimeout);
    
    if (query.length > 0) {
        // Debounce search
        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    } else {
        showBrowseSection();
    }
});

// Clear search
clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.style.display = 'none';
    showBrowseSection();
    searchInput.focus();
});

// Perform search
function performSearch(query) {
    const lowerQuery = query.toLowerCase();
    
    // Filter songs based on title or artist
    const filteredSongs = musicData.songs.filter(song => 
        song.title.toLowerCase().includes(lowerQuery) || 
        song.artist.toLowerCase().includes(lowerQuery)
    );
    
    // Filter artists based on name - only show Punjabi artists that match the search
    const filteredArtists = musicData.artists.filter(artist =>
        artist.genre === "Punjabi" && artist.name.toLowerCase().includes(lowerQuery)
    );
    
    if (filteredSongs.length === 0 && filteredArtists.length === 0) {
        showNoResults(query);
        return;
    }
    
    showSearchResults(filteredSongs, filteredArtists);
}

// Show search results
function showSearchResults(songs, artists) {
    browseSection.style.display = 'none';
    searchResults.style.display = 'block';
    
    // Show top result
    if (songs.length > 0) {
        const topSong = songs[0];
        topResult.innerHTML = `
            <img src="${topSong.image}" alt="${topSong.title}" class="top-result-image">
            <h3 class="top-result-title">${topSong.title}</h3>
            <p class="top-result-type">Song • ${topSong.artist}</p>
            <div class="top-result-play">
                <svg viewBox="0 0 24 24" fill="black">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </div>
        `;
    } else if (artists.length > 0) {
        const topArtist = artists[0];
        topResult.innerHTML = `
            <img src="${topArtist.image}" alt="${topArtist.name}" class="top-result-image" style="border-radius: 50%;">
            <h3 class="top-result-title">${topArtist.name}</h3>
            <p class="top-result-type">${topArtist.type}</p>
            <div class="top-result-play">
                <svg viewBox="0 0 24 24" fill="black">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </div>
        `;
    }
    
    // Show song results
    if (songs.length > 0) {
        songResults.innerHTML = songs.slice(0, 5).map(song => `
            <div class="song-item">
                <img src="${song.image}" alt="${song.title}" class="song-item-image">
                <div class="song-item-info">
                    <div class="song-item-title">${song.title}</div>
                    <div class="song-item-artist">${song.artist}</div>
                </div>
                <span class="song-item-duration">${song.duration}</span>
            </div>
        `).join('');
    } else {
        songResults.innerHTML = '<p style="color: #b3b3b3; padding: 20px 8px;">No songs found</p>';
    }
    
    // Show artist results
    if (artists.length > 0) {
        artistResults.innerHTML = artists.map(artist => `
            <div class="album-card">
                <div class="album-cover">
                    <img src="${artist.image}" alt="${artist.name}">
                    <div class="play-button">
                        <svg viewBox="0 0 24 24" fill="black">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </div>
                </div>
                <h3 class="album-title">${artist.name}</h3>
                <p class="album-artist">${artist.type}</p>
            </div>
        `).join('');
    } else {
        artistResults.innerHTML = '<p style="color: #b3b3b3; padding: 20px 8px;">No artists found</p>';
    }
}

// Show no results
function showNoResults(query) {
    browseSection.style.display = 'none';
    searchResults.style.display = 'block';
    
    topResult.innerHTML = `
        <div class="empty-state">
            <h3>No results found for "${query}"</h3>
            <p>Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
        </div>
    `;
    
    songResults.innerHTML = '';
    artistResults.innerHTML = '';
}

// Show browse section
function showBrowseSection() {
    searchResults.style.display = 'none';
    browseSection.style.display = 'block';
}

// Category card clicks
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('h3').textContent;
        console.log(`Opening category: ${category}`);
        
        // Add click animation
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 100);
    });
});

// Bottom navigation interaction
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
        // For actual navigation links (like index.html), let them work normally
    });
});

// Auto-focus search input
searchInput.focus();

// Song item clicks
document.addEventListener('click', (e) => {
    const songItem = e.target.closest('.song-item');
    if (songItem) {
        const title = songItem.querySelector('.song-item-title').textContent;
        const artist = songItem.querySelector('.song-item-artist').textContent;
        
        console.log(`Playing: ${title} by ${artist}`);
        
        // Add click feedback
        songItem.style.backgroundColor = '#3e3e3e';
        setTimeout(() => {
            songItem.style.backgroundColor = '';
        }, 200);
    }
    
    // Top result play button
    const playBtn = e.target.closest('.top-result-play');
    if (playBtn) {
        console.log('Playing top result');
        playBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            playBtn.style.transform = '';
        }, 150);
    }
});

// Prevent image drag
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('dragstart', (e) => {
        e.preventDefault();
    });
});

console.log('%c🔍 Search Page Ready', 'background: #1DB954; color: #000; font-size: 16px; font-weight: bold; padding: 8px;');
