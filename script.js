// script.js - VERSION PALING SEDERHANA (PASTI JALAN)

// ======================== GLOBAL VARIABLES ========================
let mediaPlaying = false;
let currentAudio = null;
let scrollInterval = null;

// DOM Elements
const heartsContainer = document.getElementById('hearts-container');

// ======================== FLOATING HEARTS ========================
function startFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = ['❤️', '💖', '💗', '💓', '💕', '🌸', '🌹'][Math.floor(Math.random() * 7)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = 18 + Math.random() * 28 + 'px';
        heart.style.animationDuration = 5 + Math.random() * 4 + 's';
        heart.style.opacity = 0.5 + Math.random() * 0.4;
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            if (heart && heart.remove) heart.remove();
        }, 7000);
    }, 550);
}

// ======================== AUTO SCROLL SEDERHANA ========================
function startAutoScroll() {
    // Hentikan dulu yang lama
    if (scrollInterval) {
        clearInterval(scrollInterval);
        scrollInterval = null;
    }
    
    const lyricsBox = document.querySelector('.lyrics-box');
    if (!lyricsBox) {
        console.log("Error: .lyrics-box tidak ditemukan");
        return;
    }
    
    console.log("Auto scroll dimulai");
    
    // Reset ke atas
    lyricsBox.scrollTop = 0;
    
    // TEST: coba scroll dulu dengan nilai besar
    // Buat scroll bertahap setiap 1 detik
    let currentPosition = 0;
    const targetHeight = lyricsBox.scrollHeight - lyricsBox.clientHeight;
    
    scrollInterval = setInterval(() => {
    const box = document.querySelector('.lyrics-box');
    if (!box) return;
    
    currentPosition += 0.5; // 🔥 pelan & smooth
    
    if (currentPosition >= targetHeight) {
        currentPosition = 0;
    }
    
    box.scrollTop = currentPosition;

}, 100); // 🔥 smooth banget}

}

function stopAutoScroll() {
    if (scrollInterval) {
        clearInterval(scrollInterval);
        scrollInterval = null;
        console.log("Auto scroll dihentikan");
    }
}

// ======================== PAGE ROUTING ========================
function showPage(pageId) {
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active');
    });
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.remove('hidden');
        activePage.classList.add('active');
    }
    
    if (pageId !== 'page-music') {
        if (currentAudio && !currentAudio.paused) {
            currentAudio.pause();
            mediaPlaying = false;
        }
        stopAutoScroll();
    }
}

function goBack(targetPageId) {
    if (currentAudio && !currentAudio.paused) {
        currentAudio.pause();
        mediaPlaying = false;
    }
    stopAutoScroll();
    showPage(targetPageId);
}

// ======================== INTRO BUTTONS ========================
function sayYes() {
    if (!currentAudio) {
        const audioElem = document.getElementById('music-player');
        if (audioElem) {
            currentAudio = audioElem;
            currentAudio.volume = 0.7;
            currentAudio.load();
        }
    }
    showPage('page-menu');
    createBurstHearts(12);
}

function sayNo() {
    showPage('page-no');
}

// ======================== OPEN MENU ========================
function openMenu(pageId, icon) {
    if (pageId === 'page-music') {
        showPage(pageId);
        addMusicControls();
        
        // Mulai auto scroll setelah 1 detik (biar DOM siap)
        setTimeout(() => {
            startAutoScroll();
        }, 1000);
        
        if (currentAudio) {
            if (currentAudio.ended) {
                currentAudio.currentTime = 0;
            }
            
            currentAudio.play()
                .then(() => {
                    mediaPlaying = true;
                })
                .catch(error => {
                    console.log("Autoplay error:", error);
                    showPlayHint();
                });
        } else {
            alert("File lagu tidak ditemukan. Pastikan file 'lagu.mp3' ada!");
        }
    } 
    else if (pageId === 'page-letter' || pageId === 'page-photos') {
        if (currentAudio && !currentAudio.paused) {
            currentAudio.pause();
            mediaPlaying = false;
        }
        stopAutoScroll();
        showPage(pageId);
    }
    else {
        showPage(pageId);
    }
    createMiniSparkle();
}

// ======================== TOMBOL KONTROL MUSIK ========================
function addMusicControls() {
    if (document.querySelector('.music-controls')) return;
    
    const musicPage = document.getElementById('page-music');
    const backBtn = musicPage.querySelector('.back-btn');
    
    const controlDiv = document.createElement('div');
    controlDiv.className = 'music-controls';
    controlDiv.style.margin = '15px 0';
    controlDiv.style.display = 'flex';
    controlDiv.style.gap = '15px';
    controlDiv.style.justifyContent = 'center';
    controlDiv.style.alignItems = 'center';
    controlDiv.style.flexWrap = 'wrap';
    
    const playBtn = document.createElement('button');
    playBtn.innerHTML = '▶️ Play';
    playBtn.className = 'cute-btn';
    playBtn.style.padding = '8px 20px';
    
    const pauseBtn = document.createElement('button');
    pauseBtn.innerHTML = '⏸️ Pause';
    pauseBtn.className = 'cute-btn';
    pauseBtn.style.padding = '8px 20px';
    pauseBtn.style.background = '#ffd6c0';
    
    const replayBtn = document.createElement('button');
    replayBtn.innerHTML = '🔄 Replay';
    replayBtn.className = 'cute-btn';
    replayBtn.style.padding = '8px 20px';
    replayBtn.style.background = '#a8e6cf';
    
    const stopScrollBtn = document.createElement('button');
    stopScrollBtn.innerHTML = '⏹️ Stop Scroll';
    stopScrollBtn.className = 'cute-btn';
    stopScrollBtn.style.padding = '8px 20px';
    stopScrollBtn.style.background = '#ffb7b2';
    
    playBtn.onclick = (e) => {
        e.stopPropagation();
        if (currentAudio) {
            if (currentAudio.ended) currentAudio.currentTime = 0;
            currentAudio.play().catch(err => console.log(err));
        }
    };
    
    pauseBtn.onclick = (e) => {
        e.stopPropagation();
        if (currentAudio && !currentAudio.paused) {
            currentAudio.pause();
        }
    };
    
    replayBtn.onclick = (e) => {
        e.stopPropagation();
        if (currentAudio) {
            currentAudio.currentTime = 0;
            currentAudio.play().catch(err => console.log(err));
            // Reset scroll
            startAutoScroll();
        }
    };
    
    stopScrollBtn.onclick = (e) => {
        e.stopPropagation();
        stopAutoScroll();
    };
    
    controlDiv.appendChild(playBtn);
    controlDiv.appendChild(pauseBtn);
    controlDiv.appendChild(replayBtn);
    controlDiv.appendChild(stopScrollBtn);
    musicPage.insertBefore(controlDiv, backBtn);
}

function showPlayHint() {
    if (document.querySelector('.play-hint')) return;
    
    const musicPage = document.getElementById('page-music');
    const lyricsBox = musicPage.querySelector('.lyrics-box');
    
    const hintDiv = document.createElement('div');
    hintDiv.className = 'play-hint';
    hintDiv.innerHTML = '🎵 <strong>Klik tombol Play di atas</strong> untuk memutar musik 🎵';
    hintDiv.style.backgroundColor = '#ffb7b2';
    hintDiv.style.padding = '12px';
    hintDiv.style.borderRadius = '60px';
    hintDiv.style.margin = '15px auto';
    hintDiv.style.fontSize = '14px';
    hintDiv.style.fontWeight = 'bold';
    hintDiv.style.color = '#5e2a3e';
    hintDiv.style.textAlign = 'center';
    
    lyricsBox.parentNode.insertBefore(hintDiv, lyricsBox.nextSibling);
}

// ======================== EFFECTS ========================
function createBurstHearts(count) {
    for(let i = 0; i < count; i++) {
        let h = document.createElement('div');
        h.classList.add('heart');
        h.innerHTML = '❤️';
        h.style.position = 'fixed';
        h.style.left = Math.random() * 100 + '%';
        h.style.bottom = '0px';
        h.style.fontSize = '30px';
        h.style.pointerEvents = 'none';
        h.style.animation = 'floatUp 2s ease-out forwards';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 2000);
    }
}

function createMiniSparkle() {
    const spark = document.createElement('div');
    spark.innerHTML = '✨';
    spark.style.position = 'fixed';
    spark.style.left = '60%';
    spark.style.top = '70%';
    spark.style.fontSize = '28px';
    spark.style.pointerEvents = 'none';
    spark.style.zIndex = '999';
    spark.style.animation = 'float 1s ease-out forwards';
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
}

// ======================== INITIALIZATION ========================
document.addEventListener('DOMContentLoaded', () => {
    startFloatingHearts();
    
    const audioElem = document.getElementById('music-player');
    if (audioElem) {
        currentAudio = audioElem;
        currentAudio.volume = 0.7;
        currentAudio.load();
        
        currentAudio.addEventListener('ended', () => {
            console.log("Lagu selesai");
        });
        
        currentAudio.addEventListener('error', (e) => {
            console.error("Error audio:", e);
        });
    }
});

// Export ke global
window.sayYes = sayYes;
window.sayNo = sayNo;
window.goBack = goBack;
window.openMenu = openMenu;